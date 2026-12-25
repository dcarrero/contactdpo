# ContactDPO — [contactdpo.com](https://contactdpo.com)

**English** · [Español](README-es.md)

A free website for asking the Data Protection Officer (DPO) of an organisation that has suffered a data breach for an explanation. You pick the organisation, fill in your details and the site prepares the email, with the law cited. You send it yourself, from your own email.

## Principles

- **It stores nothing you type.** Static site: no server receiving data, no cookies, no browser storage. Visits are counted with Cloudflare Web Analytics, without cookies or profiles. The text only leaves the device when the person sends it from their email.
- **Open, cited sources.** Every breach page links to its source.
- **All of Europe.** The GDPR is common; the language and the supervisory authority change with each country.

## Languages

The 24 official languages of the EU and Japanese, each with its own paths (English at the root; the rest under `/es/`, `/pt/`…, all listed at `/languages/`). Each language is a folder in `src/i18n/idiomas/<code>/` that registers itself; the browser only downloads the language in use. Breach texts are shown in the language of their source, untranslated, and the page says which one it is.

Except for Spanish, the languages were translated with AI and show a notice until a native speaker reviews them. How to translate, review or add a language: [TRANSLATING.md](TRANSLATING.md). `pnpm idiomas` checks that every language is complete and that its legal rules match its letter templates.

The code, its comments and the command names are in Spanish.

## Letters

In `src/i18n/idiomas/<code>/plantillas.ts`:

- Request about a breach (Arts. 15, 33, 34 and 82 GDPR)
- Right of access (Art. 15)
- Right to erasure (Art. 17)
- Reminder if they do not reply within a month (Art. 12(3))
- Complaint to the supervisory authority (Art. 77), to paste into its online form

They are for guidance and do not replace legal advice. A translation should be reviewed by a native speaker with data protection knowledge before it is published.

Which law each letter cites (`src/lib/marcos.ts`) depends on two questions that must be kept apart:

- **Where is the organisation?** decides the law cited in the letter to the DPO. By default, only the GDPR; the Spanish LOPDGDD only if the organisation is in Spain; the UK GDPR and the Data Protection Act 2018 if it is in the United Kingdom (and, if the person lives in the EEA, a sentence on Art. 3(2) GDPR and its representative); if it is outside Europe, a sentence on Art. 3(2) and Art. 27.
- **Where do you live?** decides the authority to complain to (Art. 77: that of the habitual residence) and the law cited in that complaint. The authorities we have checked are in `src/data/autoridades.json`; if a country is missing, the EDPB list is linked. If the organisation is British and the person lives outside the United Kingdom, the ICO is offered as well.

The articles cited keep their numbers in the UK GDPR. Legal review pending.

## Breach sources

`pnpm importar` downloads the sources and generates `src/data/brechas.json` (not versioned). Have I Been Pwned, the ICO and Bonjour la fuite have an open licence and are always on. brechas.es does not publish a licence for its data, so it is optional: it is turned on with `FUENTES_EXTRA=brechas.es` in `~/.contactdpo/env`.

From brechas.es and Bonjour la fuite only facts and links are used. Their titles, summaries, explanations and advice are neither copied nor stored: `scripts/redactar.mjs` generates our own text (in Spanish and French), which is saved in the database, and `pnpm build` refuses to publish if any entry still carries text from its source.

- **Our own notices** on cases in Spain: written by us from an official statement or at least two media outlets, and stored in the private database (`pnpm bd fichas <file.json>` checks and saves them). They always appear as “ContactDPO”, with links to the outlets they rely on; `repite` lists the notices from other sources about the same case, which are then hidden. `src/data/medios.json` adds articles from opensecurity.es, revistacloud.com and cloudnews.tech to any notice; they come first and survive every import.
- [brechas.es](https://brechas.es/): register of breaches in Spain. Organisation, date, sector and types of data come from `/datos/registro.json`; the links to news and the data protection email, from its public MCP (`search_breaches`), with pauses to respect its limit of 30 queries per minute. They are saved in `src/data/brechas-es-detalle.json`; `pnpm importar --rapido` reuses that copy.
- [Have I Been Pwned](https://haveibeenpwned.com/): public list of breaches, CC BY 4.0 licence with attribution. Sensitive, spam, fabricated and retired breaches are left out.
- [Bonjour la fuite](https://bonjourlafuite.eu.org/) (France): breaches affecting people in France, in `leaks/*.yml` of its [repository](https://framagit.org/aeris/bonjour-la-fuite), under the MIT licence (notice in `public/licencias.txt`). Entries marked `untrusted`, its images and its notes are not used.
- **Never used:** Ransomware.live and any other list of victims announced by criminal groups. They are unverified accusations.
- [ICO](https://ico.org.uk/action-weve-taken/complaints-and-concerns-data-sets/self-reported-personal-data-breach-cases/) (United Kingdom): breach cases reported to the British authority, quarterly CSV under the Open Government Licence v3.0. They are read from cy.ico.org.uk (ico.org.uk rejects automated clients). Only cyber security incidents, grouped by organisation, in `src/data/ico.json` (`scripts/importar-ico.mjs`). They have no page of their own: they are served in chunks at `/datos/ico/<letter>.json` and shown on the writing page.

## Statistics, report and RSS

`src/lib/estadisticas.ts` works out the figures when the site is built, from the JSON files generated from the database, and `src/lib/informe.ts` writes the PDF, the CSV and the monthly image (`/datos/cifras/`). **Only the code is in the repository:** neither the breaches nor the generated files are versioned. The CSV carries totals, not entries, because the permission of some sources covers this site only.

## Private database

The imported breaches, our corrections, the directory of DPO emails, the authorities and the message types are in a private database: the central one, on Cloudflare D1, reached through a Worker (`bd/worker/`), and a local one in SQLite, in `.datos/` (not versioned). With `BD=local` in front, commands use the local one. The tables are in `bd/migraciones/`. **Nothing about visitors is ever stored.**

The site is still static: `pnpm importar` updates the database and generates the JSON files in `src/data/` that Astro builds from.

```bash
pnpm bd estado                 # rows in each table
pnpm bd sql "SELECT …"         # query or edit
pnpm bd exportar               # write the changes to src/data
pnpm bd volcar [file]          # full copy as JSON
pnpm bd cargar <file>          # load it into another database
```

- **`dpd`**: each email cites the page of the organisation itself where it was checked (`fuente`) and the date (`revisado`). Only those with status `comprobado` are published; `notas` is internal. It is linked to breaches through `brechas_es`, `hibp` or `dominio`.
  `tipo` is `dpd`, or `derechos` when the organisation gives that mailbox for rights requests without saying it is its DPO's.
- **`dpd_postal`**: organisations that only give a postal address for their DPO. The site shows it and offers to print the letter.
- **`correcciones`**: our changes to an entry (`campo`, `valor` as JSON and `motivo`), which imports do not overwrite. `oculta` set to `true` removes it from the site.
- **`autoridades`** and **`tipos_mensaje`**: exported to `autoridades.json` and `tipos.json`, which are versioned. An authority is only added once its complaints page has been checked.

**Database credentials never go in the repository**: only in `~/.contactdpo/env`. A check before every commit (`.githooks/pre-commit`, enabled by `pnpm install`) rejects secrets, `.env` files and copies of the database.

**You can also build without access to the database**: `pnpm importar` uses the public sources and leaves the DPO directory empty. Letters and translations are in `src/i18n`, not in the database.

## Development

With Node 22.13 or later and pnpm:

```bash
pnpm install
pnpm importar      # download the breaches
pnpm dev
pnpm build:local   # build into dist/
pnpm build         # import, check and build for publication (needs the database)
```

It is published as static files on our own server (RunCloud with OpenLiteSpeed and atomic deployment), with Cloudflare in front as CDN: see [DEPLOYMENT.md](DEPLOYMENT.md). `public/_headers` is the reference for the security headers (a CSP with no third-party scripts and `form-action 'none'`), which Cloudflare sets in production.

## Contributing and security

The repository is private for now. We give access to qualified people who want to help with translations, legal texts or code, once we have checked that the contact is genuine: write to hello@contactdpo.com. To report a vulnerability, see [SECURITY.md](SECURITY.md).

Changes are listed in [CHANGELOG.md](CHANGELOG.md).

## Licence

Code under the [MIT licence](LICENSE). The MIT licence does not cover the data: those from each source keep their own licence. Those of Bonjour la fuite are under the MIT licence. brechas.es does not publish one for its data, and [its author points](https://github.com/midudev/brechas.es/issues/35) other tools to its public MCP: if you run your own copy, decide whether to use it and ask its author.
