# ContactDPO — [contactdpo.com](https://contactdpo.com)

[English](README.md) · **Español**

Web gratuita para pedir explicaciones al Delegado de Protección de Datos (DPD) de una entidad que ha sufrido una brecha. Eliges la entidad, rellenas tus datos y la web prepara el correo con la ley citada. Lo envías tú desde tu correo.

## Principios

- **No guarda nada.** Sitio estático: sin servidor que reciba datos, sin cookies, sin analítica, sin almacenamiento en el navegador. El texto solo sale del equipo cuando la persona lo envía desde su correo.
- **Fuentes abiertas y citadas.** Cada ficha enlaza a la fuente de la brecha.
- **Toda Europa.** El RGPD es común; cambian el idioma y la autoridad de control de cada país.

## Idiomas

Las 24 lenguas oficiales de la UE y el japonés, cada una con sus rutas (el inglés en la raíz; el resto en `/es/`, `/pt/`…; la lista está en `/languages/`). Cada idioma es una carpeta en `src/i18n/idiomas/<código>/` que se registra sola; en el navegador solo se descarga el idioma que se usa. Los textos de las brechas se muestran en el idioma de la fuente, sin traducir, indicando cuál es.

Salvo el castellano, los idiomas están traducidos con IA y muestran un aviso hasta que los revise una persona nativa. Cómo traducir, revisar o añadir un idioma: [TRANSLATING-es.md](TRANSLATING-es.md). `pnpm idiomas` comprueba que cada idioma está completo y que sus reglas legales encajan con sus plantillas.

## Plantillas

En `src/i18n/idiomas/<idioma>/plantillas.ts`:

- Reclamación por una brecha (arts. 15, 33, 34 y 82 RGPD)
- Derecho de acceso (art. 15)
- Derecho de supresión (art. 17)
- Recordatorio si no responden en un mes (art. 12.3)
- Reclamación ante la autoridad de control (art. 77), para pegar en su sede electrónica

Son orientativas y no sustituyen el asesoramiento legal. Una traducción debe revisarla una persona nativa con conocimientos de protección de datos antes de publicarse.

Qué ley cita cada escrito (`src/lib/marcos.ts`), separando dos preguntas que no deben mezclarse:

- **¿Dónde está la entidad?** decide la ley de la carta al DPD. Por defecto solo el RGPD; la LOPDGDD solo si la entidad está en España; el UK GDPR y la Data Protection Act 2018 si está en el Reino Unido (y, si la persona vive en el EEE, una frase sobre el art. 3.2 RGPD y su representante); si está fuera de Europa, una frase sobre el art. 3.2 y el art. 27.
- **¿Dónde vives?** decide la autoridad ante la que reclamar (art. 77: la de la residencia habitual) y la ley que cita esa reclamación. Las autoridades comprobadas están en `src/data/autoridades.json`; si falta la de un país, se enlaza la lista del CEPD. Si la entidad es británica y la persona vive fuera del Reino Unido, se ofrece también el ICO.

Los artículos citados conservan su número en el UK GDPR. Pendiente de revisión jurídica.

## Fuentes de brechas

`pnpm importar` descarga las fuentes y genera `src/data/brechas.json` (no se versiona). Have I Been Pwned, el ICO y Bonjour la fuite tienen licencia abierta y están siempre activas. brechas.es no publica una licencia para sus datos, así que es opcional: se activa con `FUENTES_EXTRA=brechas.es` en `~/.contactdpo/env`.

De brechas.es y Bonjour la fuite solo se usan hechos y enlaces. Sus títulos, resúmenes, explicaciones y consejos no se copian ni se guardan: `scripts/redactar.mjs` genera un texto propio (en castellano y en francés), que se guarda en la base, y `pnpm build` no deja publicar si alguna ficha conserva el texto de su fuente.

- **Fichas propias** de casos en España: las escribimos a partir de un comunicado oficial o de al menos dos medios, y se guardan en la base privada (`pnpm bd fichas <archivo.json>` las comprueba y las guarda). Aparecen siempre como «ContactDPO», con enlace a los medios en que se apoyan; `repite` indica las fichas de otras fuentes sobre el mismo caso, que dejan de mostrarse. `src/data/medios.json` añade a cualquier ficha artículos de opensecurity.es, revistacloud.com y cloudnews.tech; van los primeros y sobreviven a cada importación.
- [brechas.es](https://brechas.es/): registro de brechas en España. La entidad, la fecha, el sector y los tipos de datos salen de `/datos/registro.json`; los enlaces a las noticias y el correo de protección de datos, de su MCP público (`search_breaches`), con pausas para respetar su límite de 30 consultas por minuto. Se guardan en `src/data/brechas-es-detalle.json`; `pnpm importar --rapido` reutiliza esa copia.
- [Have I Been Pwned](https://haveibeenpwned.com/): lista pública de brechas, licencia CC BY 4.0 con atribución. Se omiten las brechas sensibles, de spam, inventadas o retiradas.
- [Bonjour la fuite](https://bonjourlafuite.eu.org/) (Francia): brechas que afectan a personas en Francia, en `leaks/*.yml` de su [repositorio](https://framagit.org/aeris/bonjour-la-fuite), con licencia MIT (aviso en `public/licencias.txt`). No se usan las fichas `untrusted`, sus imágenes ni sus notas.
- **No se usan nunca:** Ransomware.live ni otras listas de víctimas anunciadas por grupos criminales. Son acusaciones sin verificar.
- [ICO](https://ico.org.uk/action-weve-taken/complaints-and-concerns-data-sets/self-reported-personal-data-breach-cases/) (Reino Unido): casos de brechas notificados a la autoridad británica, CSV trimestral con licencia Open Government Licence v3.0. Se leen de cy.ico.org.uk (ico.org.uk rechaza a los clientes automáticos). Solo los incidentes de ciberseguridad, agrupados por entidad, en `src/data/ico.json` (`scripts/importar-ico.mjs`). No tienen ficha propia: se sirven en trozos en `/datos/ico/<letra>.json` y se muestran en la página de escribir.

## Estadísticas, informe y RSS

`src/lib/estadisticas.ts` calcula las cifras al compilar, a partir de los JSON que se generan desde la base, y `src/lib/informe.ts` escribe el PDF, el CSV y la imagen del mes (`/datos/cifras/`). **En el repositorio solo está el código:** ni las brechas ni los archivos generados se versionan. El CSV lleva totales, no fichas, porque el permiso de alguna fuente vale solo para esta web.

## Base de datos privada

Las brechas importadas, nuestras correcciones, el directorio de correos de DPD, las autoridades y los tipos de mensaje están en una base privada: la central, en Cloudflare D1, a la que se llega por un Worker (`bd/worker/`), y una local en SQLite, en `.datos/` (sin versionar). Con `BD=local` delante, las órdenes usan la local. Las tablas están en `bd/migraciones/`. **Nunca se guarda nada de quien visita la web.**

La web sigue siendo estática: `pnpm importar` actualiza la base y genera los JSON de `src/data/` con los que compila Astro.

```bash
pnpm bd estado                 # filas de cada tabla
pnpm bd sql "SELECT …"         # consultar o editar
pnpm bd exportar               # pasar los cambios a src/data
pnpm bd volcar [archivo]       # copia completa en JSON
pnpm bd cargar <archivo>       # cargarla en otra base
```

- **`dpd`**: cada correo cita la página de la propia entidad donde se ha comprobado (`fuente`) y la fecha (`revisado`). Solo se publican los de estado `comprobado`; `notas` es interno. Se enlaza con las brechas por `brechas_es`, `hibp` o `dominio`. `tipo` es `dpd`, o `derechos` si la entidad da ese buzón para ejercer derechos sin decir que sea el de su DPD.
- **`dpd_postal`**: entidades que solo dan la dirección postal de su DPD. La web la muestra y propone imprimir la carta.
- **`correcciones`**: cambios nuestros sobre una ficha (`campo`, `valor` en JSON y `motivo`), que la importación no pisa. `oculta` con valor `true` la quita de la web.
- **`autoridades`** y **`tipos_mensaje`**: se exportan a `autoridades.json` y `tipos.json`, que sí se versionan. Solo se añade una autoridad cuando se ha comprobado su web de reclamaciones.

**Las credenciales de la base nunca van en el repositorio**: solo en `~/.contactdpo/env`. Un control previo a cada commit (`.githooks/pre-commit`, que activa `pnpm install`) rechaza secretos, archivos `.env` y copias de la base.

**Sin acceso a la base** también se puede compilar: `pnpm importar` usa las fuentes públicas y deja vacío el directorio de DPD. Las cartas y traducciones están en `src/i18n`, no en la base.

## Desarrollo

Con Node 22.13 o posterior y pnpm:

```bash
pnpm install
pnpm importar   # descarga las brechas
pnpm dev
pnpm build:local   # compila en dist/
pnpm build         # importa, comprueba y compila para publicar (necesita la base)
```

Se publica como archivos estáticos en un servidor propio (RunCloud con OpenLiteSpeed y despliegue atómico), con Cloudflare delante como CDN: los pasos están en [DEPLOYMENT-es.md](DEPLOYMENT-es.md). `public/_headers` es la referencia de las cabeceras de seguridad (una CSP sin scripts de terceros y `form-action 'none'`), que en producción pone Cloudflare.

## Colaborar y seguridad

El repositorio es privado por ahora. Damos acceso a personas cualificadas que quieran colaborar en traducciones, textos legales o código, después de comprobar que el contacto es real: escribe a hello@contactdpo.com. Para avisar de una vulnerabilidad, mira [SECURITY-es.md](SECURITY-es.md).

Los cambios están en [CHANGELOG.md](CHANGELOG.md), solo en inglés.

## Licencia

Código bajo [licencia MIT](LICENSE). La licencia MIT no cubre los datos: los de cada fuente conservan la suya. Los de Bonjour la fuite tienen licencia MIT. brechas.es no publica una para los suyos y [su autor remite](https://github.com/midudev/brechas.es/issues/35) a su MCP público para usarlos desde otras herramientas: si montas tu copia, decide si usarlo y consulta a su autor.
