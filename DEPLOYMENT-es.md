# Despliegue en RunCloud (OpenLiteSpeed) con Cloudflare delante

[English](DEPLOYMENT.md) · **Español**

La web es estática: el servidor solo entrega archivos de `dist/`. Con 24 idiomas son unos 37.000 archivos
(alrededor de 1 GB), así que se aloja en un servidor propio, no en Cloudflare Pages/Workers, que en el plan
gratuito admite 20.000 archivos.

```
GitHub (rama main) ──webhook──▶ RunCloud: despliegue atómico
                                 1. clona la versión en releases/<n>
                                 2. scripts/runcloud-desplegar.sh → pnpm install + pnpm build
                                 3. si todo va bien, activa la versión (enlace simbólico)
Cloudflare (proxy, CDN) ──▶ OpenLiteSpeed ──▶ <versión activa>/dist
```

Si la importación o la compilación fallan, RunCloud no activa la versión nueva y la web sigue como estaba.

## 1. Servidor

1. **Node 22.13 o posterior** para el usuario de sistema de la web, con [nvm](https://github.com/nvm-sh/nvm):
   entra por SSH como ese usuario, instala nvm siguiendo su README y ejecuta
   `nvm install 22 && nvm alias default 22`. pnpm no hace falta: el script instala la versión que fija `package.json`.
2. **Memoria:** la compilación genera decenas de miles de páginas. Mejor 2 GB de RAM libres como mínimo.
3. **Disco:** cada versión ocupa unos 1,3 GB entre `node_modules` y `dist`. En RunCloud, deja que guarde
   pocas versiones antiguas (2 o 3).
4. **Base de datos (Cloudflare D1).** El servidor solo la usa al compilar; las visitas no la tocan. No se conecta con
   un token de Cloudflare, que valdría para todas las bases de la cuenta, sino con una clave de un Worker
   (`bd/worker/`) unido solo a esta. En el servidor, como el usuario de la web:

   ```bash
   mkdir -p -m 700 ~/.contactdpo
   nano ~/.contactdpo/env      # BD_URL=<dirección del Worker> y BD_CLAVE=<clave del servidor>
   chmod 600 ~/.contactdpo/env
   ```

   Tras cada importación se guarda una copia en `~/.contactdpo/ultima-copia.json`; si la base no responde, se compila
   con ella.

   **Las credenciales no se escriben nunca en el repositorio**, ni en un `.env` del proyecto, ni en una incidencia.
   Si una se filtra, se cambia en el Worker: borrarla del historial no basta.

   La configuración del Worker (`wrangler.json`) tampoco está en el repositorio. Para otra instalación:
   `wrangler d1 create <nombre> --jurisdiction eu`, un `wrangler.json` con `main` apuntando a `bd/worker/index.js` y la base
   unida como `BD`, y los secretos `CLAVE_EQUIPO` y `CLAVE_SERVIDOR` (32 caracteres o más). Las tablas se crean solas y
   los datos se cargan con `pnpm bd cargar <volcado.json>`.

## 2. Aplicación web en RunCloud

1. Crea la aplicación web (cualquier versión de PHP; la web no lo usa).
2. **Git:** conecta el repositorio de GitHub, rama `main`, método **Atomic Deployment**.
3. **Public path:** `/dist`.
4. **Deployment Script**, en el hueco anterior a *Activating the latest release*:

   ```bash
   bash {RELEASEPATH}/scripts/runcloud-desplegar.sh {RELEASEPATH}
   ```

5. **Composer:** desactívalo; no hay dependencias PHP.
6. **Página 404:** en la configuración de OpenLiteSpeed de la web (*Customized Error Pages*), 404 → `/404.html`.
7. **Registro de accesos: desactívalo antes de publicar.** La página de privacidad afirma que en nuestro servidor
   no guardamos un registro de visitas, y ese registro guarda la IP de cada una. El registro de errores puede quedarse.
8. Copia la URL del webhook y añádela en GitHub (*Settings → Webhooks*).

`pnpm build` hace todo el trabajo: importa brechas.es y Have I Been Pwned (`scripts/importar.mjs`), el ICO
(`scripts/importar-ico.mjs`), los guarda en la base, comprueba los datos (`scripts/comprobar-publicacion.mjs`) y compila.
La comprobación frena el despliegue si hay datos de una fuente que aún no ha dado permiso (ver `scripts/fuentes.mjs`;
se activan con `FUENTES_EXTRA` en `~/.contactdpo/env`), si falta el directorio de DPD, si alguna
fuente trae muchas menos entradas de lo normal o si las fichas de brechas.es llegan sin texto. Si una fuente baja
de verdad, se ajustan los mínimos en `scripts/comprobar-publicacion.mjs`.

## 3. Cloudflare

1. **DNS:** registro del dominio apuntando al servidor, con el proxy activado (nube naranja).
2. **SSL/TLS:** modo *Full (strict)*, con el certificado de RunCloud en el servidor.
3. **Cabeceras de seguridad.** OpenLiteSpeed no lee `Header set` de `.htaccess`, y `public/_headers` solo
   sirve en Cloudflare Pages. Se ponen en *Rules → Transform Rules → Modify Response Header*, una regla
   para todo el dominio que fije:

   | Cabecera | Valor |
   | --- | --- |
   | `Content-Security-Policy` | `default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'` |
   | `Referrer-Policy` | `no-referrer` |
   | `Permissions-Policy` | `camera=(), microphone=(), geolocation=(), payment=()` |
   | `X-Content-Type-Options` | `nosniff` |
   | `X-Frame-Options` | `DENY` |

   HSTS se activa en *SSL/TLS → Edge Certificates*.
   Si se cambia la CSP, hay que cambiarla también en `public/_headers`, que es la referencia.
4. **Caché** (*Rules → Cache Rules*):
   - `/_astro/*`: los nombres llevan un hash, así que caché de navegador y de Cloudflare de 1 año.
   - El resto (HTML y `indice.json`): apto para caché con una vida corta en Cloudflare, por ejemplo 2 horas,
     para que un despliegue se vea pronto.
   - **Después de cada despliegue, *Purge Everything*.** Las páginas en caché apuntan a los `/_astro/` de la versión
     anterior, que ya no existen: sin purgar, alguna podría salir sin estilos ni formulario.
5. **Desactiva lo que añade scripts, cookies o cambia el HTML.** Algunas opciones pueden venir activadas:
   *Email Address Obfuscation* (reescribe los correos de las fichas), *Web Analytics / RUM*, *Rocket Loader* y
   *Bot Fight Mode*.
6. **Redirecciones** (*Rules → Redirect Rules*), 301 y conservando la ruta: `contactdpo.eu`, `www.contactdpo.eu` y
   `www.contactdpo.com` → `https://contactdpo.com`.
7. **Correo** (*Email → Email Routing*): crea `hello@contactdpo.com` (contacto, colaboración y seguridad) y
   `privacy@contactdpo.com` (derechos sobre datos), reenviados a tu buzón, y manda una prueba a cada una antes de
   publicar. Email Routing solo recibe: para contestar desde esas direcciones hace falta un servicio de envío.

## Comprobar después de desplegar

```bash
curl -sI https://<dominio>/es/ | grep -iE "content-security|x-frame|referrer|cf-cache"
curl -s -o /dev/null -w "%{http_code}\n" https://<dominio>/es/no-existe/   # 404
```
