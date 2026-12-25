# Translating and reviewing languages

**English** · [Español](TRANSLATING-es.md)

The site is in the 24 official languages of the EU and in Japanese. Except for Spanish, they were all translated with AI and are
waiting for review by native speakers. Until a language has been reviewed, its pages show a notice saying so.

**What matters most are the letter templates** (`plantillas.ts`): they are legal texts that people send to
organisations and authorities. If you only have time for one thing, review those.

## Where everything is

Each language is a folder, `src/i18n/idiomas/<ISO 639-1 code>/`, with five files:

| File | Contents |
| --- | --- |
| `index.ts` | Translation status, country suggested as residence and page paths. |
| `plantillas.ts` | The five letters: breach, access, erasure, reminder and complaint to the authority. |
| `interfaz.ts` | Menus, home page, breach pages and form. |
| `casos.ts` | What to do for each type of data, status of each case, attacked suppliers and the “Does it make sense to write now?” questions. Keep `{x}`: it is the supplier’s name. |
| `paginas.ts` | Long texts: “How it works”, privacy, manifesto, criteria, contribute and footer. |
| `legal.ts` | Changes for organisations in the United Kingdom and legal sentences added to the letters. |

The brand, **ContactDPO**, is the same in every language and is not translated. What is translated is `descriptor`
(in `interfaz.ts`): a short phrase saying what the site does, with the official term for the DPO in that language
(DPD, DSB, RPD, IOD…).

Spanish (`es/`) is the reference: the other languages must have exactly the same keys. If one is missing or left
over, `pnpm check` and `pnpm idiomas` say so.

Breach texts (what happened, which data…) are **not translated** in general: they are shown as the source publishes them. Our own pages can carry translations in the database (`traducciones`, by language code); so far only the Japanese cases have one, in Japanese.

Japanese also has its own letters under Japanese law (`ja/japon.ts`). They are used when the organisation is in Japan.

## Reviewing a language

1. Open the files of your language on GitHub and edit them there (pencil button), or on your computer.
2. Fix whatever does not sound natural or is not accurate. Leave anything between `${…}` untouched: it is data
   that is filled in automatically.
3. When the whole language has been reviewed, change `estado: 'ia'` to `estado: 'revisado'` in `index.ts`. The notice
   will disappear from its pages.
4. Send the change (pull request) saying who reviewed it and, if it is a letter, whether you have data protection
   training.

If you do not use GitHub to edit, open an issue with the “Review a translation” template and paste the corrections
there.

## Criteria for the letters

- **Official terminology.** Use that of the official version of the GDPR in your language (EUR-Lex,
  [Regulation (EU) 2016/679](https://eur-lex.europa.eu/eli/reg/2016/679/oj)): the name of the data protection
  officer, “controller”, “supervisory authority”, “personal data breach”, etc.
- **Same articles.** Do not change article numbers or the legal content: only the language.
- **No national laws.** The letters cite only the GDPR. Do not add your country's law: the site is used to write to
  organisations in any country (the only exception is the Spanish LOPDGDD, cited only when the organisation is in
  Spain).
- **Formal, clear register**, as in a letter to a legal department.
- **Blanks** in square brackets and in your language: `[full name]`, `[nombre y apellidos]`…
- **Dates and numbers** in the format of your language: `locale` in `plantillas.ts` takes care of it. If dates change
  form within a sentence in your language, adjust `fecha` in that same file.

## If you change a letter, check `legal.ts`

`legal.ts` adapts the letters when the organisation is in the United Kingdom: it replaces the GDPR with the UK GDPR and
“the supervisory authority” with the ICO, looking for the exact text of the templates. If you change those
expressions in `plantillas.ts`, change the rules too. `pnpm idiomas <code>` warns you if a rule no longer matches.

## Adding a language

1. Copy `src/i18n/idiomas/en/` to `src/i18n/idiomas/<code>/`. The language registers itself.
2. In `index.ts`, set the code, `estado: 'ia'` or `'revisado'`, the default country of residence (empty if the
   language is spoken in many) and the paths in your language, without accents and with hyphens.
3. Translate the other files and check:

```sh
pnpm install
pnpm idiomas <code>     # keys, paths and legal rules
pnpm check              # types
pnpm dev                # then open http://localhost:4321/<code>/
```

## Status

`pnpm idiomas` shows the status of each language (`original`, `revisado` for reviewed, or `ia` for AI) and whether it
passes the checks.

## Social media image

Each language has its own in `public/redes/<code>.png`, with the headline of the home page. When you add a language or
change `portada.lema` or `descriptor`, regenerate it with `pnpm imagenes <code>` (needs Chrome).
