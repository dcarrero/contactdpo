# Deployment on RunCloud (OpenLiteSpeed) with Cloudflare in front

**English** · [Español](DEPLOYMENT-es.md)

The site is static: the server only delivers files from `dist/`. With 24 languages that is about 37,000 files (around
1 GB), so it is hosted on our own server rather than on Cloudflare Pages/Workers, whose free plan allows 20,000 files.

```
GitHub (main branch) ──webhook──▶ RunCloud: atomic deployment
                                   1. clones the version into releases/<n>
                                   2. scripts/runcloud-desplegar.sh → pnpm install + pnpm build
                                   3. if all goes well, activates the version (symbolic link)
Cloudflare (proxy, CDN) ──▶ OpenLiteSpeed ──▶ <active version>/dist
```

If the import or the build fails, RunCloud does not activate the new version and the site stays as it was.

## 1. Server

1. **Node 22.13 or later** for the system user of the site, with [nvm](https://github.com/nvm-sh/nvm): log in over SSH
   as that user, install nvm following its README and run `nvm install 22 && nvm alias default 22`. pnpm is not
   needed: the script installs the version pinned in `package.json`.
2. **Memory:** the build generates tens of thousands of pages. At least 2 GB of free RAM is advisable.
3. **Disk:** each version takes about 1.3 GB between `node_modules` and `dist`. In RunCloud, keep only a few old
   versions (2 or 3).
4. **Database (Cloudflare D1).** The server only uses it when building; visits never touch it. It does not connect with
   a Cloudflare token, which would be valid for every database in the account, but with a key to a Worker
   (`bd/worker/`) bound only to this one. On the server, as the user of the site:

   ```bash
   mkdir -p -m 700 ~/.contactdpo
   nano ~/.contactdpo/env      # BD_URL=<Worker address> and BD_CLAVE=<server key>
   chmod 600 ~/.contactdpo/env
   ```

   After each import a copy is saved in `~/.contactdpo/ultima-copia.json`; if the database does not respond, the build
   uses it.

   **Credentials are never written in the repository**, nor in a project `.env`, nor in an issue. If one leaks, change
   it in the Worker: deleting it from the history is not enough.

   The Worker configuration (`wrangler.json`) is not in the repository either. For another installation:
   `wrangler d1 create <name> --jurisdiction eu`, a `wrangler.json` with `main` pointing to `bd/worker/index.js` and the
   database bound as `BD`, and the secrets `CLAVE_EQUIPO` and `CLAVE_SERVIDOR` (32 characters or more). The tables are
   created automatically and the data are loaded with `pnpm bd cargar <dump.json>`.

## 2. Web application in RunCloud

1. Create the web application (any PHP version; the site does not use it).
2. **Git:** connect the GitHub repository, `main` branch, **Atomic Deployment** method.
3. **Public path:** `/dist`.
4. **Deployment Script**, in the slot before *Activating the latest release*:

   ```bash
   bash {RELEASEPATH}/scripts/runcloud-desplegar.sh {RELEASEPATH}
   ```

5. **Composer:** disable it; there are no PHP dependencies.
6. **404 page:** in the OpenLiteSpeed settings of the site (*Customized Error Pages*), 404 → `/404.html`.
7. **Access log: disable it before publishing.** The privacy page states that we keep no visitor log on our server, and
   that log stores the IP address of every visit. The error log can stay.
8. Copy the webhook URL and add it in GitHub (*Settings → Webhooks*).

`pnpm build` does all the work: it imports brechas.es and Have I Been Pwned (`scripts/importar.mjs`) and the ICO
(`scripts/importar-ico.mjs`), saves them in the database, checks the data (`scripts/comprobar-publicacion.mjs`) and
builds. The check stops the deployment if there are data from a source that has not given permission yet (see
`scripts/fuentes.mjs`; they are turned on with `FUENTES_EXTRA` in `~/.contactdpo/env`), if the
DPO directory is missing, if a source brings far fewer entries than usual or if the brechas.es entries arrive without
text. If a source really shrinks, adjust the minimums in `scripts/comprobar-publicacion.mjs`.

## 3. Cloudflare

1. **DNS:** domain record pointing to the server, with the proxy on (orange cloud).
2. **SSL/TLS:** *Full (strict)* mode, with the RunCloud certificate on the server.
3. **Security headers.** OpenLiteSpeed does not read `Header set` from `.htaccess`, and `public/_headers` only works on
   Cloudflare Pages. They are set in *Rules → Transform Rules → Modify Response Header*, one rule for the whole domain:

   | Header | Value |
   | --- | --- |
   | `Content-Security-Policy` | `default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'` |
   | `Referrer-Policy` | `no-referrer` |
   | `Permissions-Policy` | `camera=(), microphone=(), geolocation=(), payment=()` |
   | `X-Content-Type-Options` | `nosniff` |
   | `X-Frame-Options` | `DENY` |

   HSTS is enabled in *SSL/TLS → Edge Certificates*.
   If the CSP changes, change it in `public/_headers` too, which is the reference.
4. **Cache** (*Rules → Cache Rules*):
   - `/_astro/*`: file names carry a hash, so 1 year of browser and Cloudflare cache.
   - Everything else (HTML and `indice.json`): cacheable with a short life on Cloudflare, for example 2 hours, so that a
     deployment shows up soon.
   - **After each deployment, *Purge Everything*.** Cached pages point to the `/_astro/` files of the previous version,
     which no longer exist: without purging, some could appear without styles or form.
5. **Turn off anything that adds scripts or cookies or changes the HTML.** Some options may be on by default:
   *Email Address Obfuscation* (rewrites the emails on the pages), *Web Analytics / RUM*, *Rocket Loader* and
   *Bot Fight Mode*.
6. **Redirects** (*Rules → Redirect Rules*), 301 and keeping the path: `contactdpo.eu`, `www.contactdpo.eu` and
   `www.contactdpo.com` → `https://contactdpo.com`.
7. **Email** (*Email → Email Routing*): create `hello@contactdpo.com` (contact, contributions and security) and
   `privacy@contactdpo.com` (data protection rights), forwarded to your mailbox, and send a test to each one before
   publishing. Email Routing only receives: to reply from those addresses you need a sending service.

## Checks after deploying

```bash
curl -sI https://<domain>/es/ | grep -iE "content-security|x-frame|referrer|cf-cache"
curl -s -o /dev/null -w "%{http_code}\n" https://<domain>/es/does-not-exist/   # 404
```
