# ContactDPO — [contactdpo.com](https://contactdpo.com)

Web gratuita para pedir explicaciones al Delegado de Protección de Datos (DPD) de una entidad que ha sufrido una brecha. Eliges la entidad, rellenas tus datos y la web prepara el correo con la ley citada. Lo envías tú desde tu correo.

## Principios

- **No guarda nada.** Sitio estático: sin servidor que reciba datos, sin cookies, sin analítica, sin almacenamiento en el navegador. El texto solo sale del equipo cuando la persona lo envía desde su correo.
- **Fuentes abiertas y citadas.** Cada ficha enlaza a la fuente de la brecha.
- **Toda Europa.** El RGPD es común; cambian el idioma y la autoridad de control de cada país.

## Idiomas

Las 24 lenguas oficiales de la UE, cada una con sus rutas (el inglés en la raíz; el resto en `/es/`, `/pt/`…). Cada idioma es una carpeta en `src/i18n/idiomas/<código>/` que se registra sola; en el navegador solo se descarga el idioma que se usa. Los textos de las brechas se muestran en el idioma de la fuente, sin traducir, indicando cuál es. La portada `/` deja elegir idioma.

Salvo el castellano, los idiomas están traducidos con IA y muestran un aviso hasta que los revise una persona nativa. Cómo traducir, revisar o añadir un idioma: [TRADUCIR.md](TRADUCIR.md). `pnpm idiomas` comprueba que cada idioma está completo y que sus reglas legales encajan con sus plantillas.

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
- **¿Dónde vives?** decide la autoridad ante la que reclamar (art. 77: la de la residencia habitual) y la ley que cita esa reclamación. Las autoridades comprobadas están en `src/data/autoridades.ts`; si falta la de un país, se enlaza la lista del CEPD. Si la entidad es británica y la persona vive fuera del Reino Unido, se ofrece también el ICO.

Los artículos citados conservan su número en el UK GDPR. Pendiente de revisión jurídica.


## Fuentes de brechas

`pnpm importar` descarga las fuentes y genera `src/data/brechas.json` (no se versiona):

- [brechas.es](https://brechas.es/): registro de brechas en España. El índice sale de `/datos/registro.json` y la ficha completa (qué pasó, datos, respuesta, consejo y fuentes), de su MCP público (`search_breaches`), con pausas para respetar su límite de 30 consultas por minuto. Se guarda en `src/data/brechas-es-detalle.json`; `pnpm importar --rapido` reutiliza esa copia. Sus datos no tienen licencia publicada: **pedir permiso antes de publicar la web**.
- [Have I Been Pwned](https://haveibeenpwned.com/): lista pública de brechas, licencia CC BY 4.0 con atribución. Se omiten las brechas sensibles, de spam, inventadas o retiradas.
- [Bonjour la fuite](https://bonjourlafuite.eu.org/) (Francia): brechas que afectan a personas en Francia, en `leaks/*.yml` de su [repositorio](https://framagit.org/aeris/bonjour-la-fuite). **Sus datos no tienen licencia**: se ha pedido permiso a su autor. Solo se importan a mano, para verlas en local: `node scripts/importar.mjs --rapido --con-bonjourlafuite`. `pnpm build` no las incluye. No se usan las fichas `untrusted` ni sus imágenes.
- [ICO](https://ico.org.uk/action-weve-taken/complaints-and-concerns-data-sets/self-reported-personal-data-breach-cases/) (Reino Unido): casos de brechas notificados a la autoridad británica, CSV trimestral con licencia Open Government Licence v3.0. Se leen de cy.ico.org.uk (ico.org.uk rechaza a los clientes automáticos). Solo los incidentes de ciberseguridad, agrupados por entidad, en `src/data/ico.json` (`scripts/importar-ico.mjs`). No tienen ficha propia: se sirven en trozos en `/datos/ico/<letra>.json` y se muestran en la página de escribir.

## Directorio de DPD

`src/data/dpd.json`. Cada entrada debe citar la página de la entidad donde se ha comprobado el correo (`fuente`) y la fecha (`revisado`). Se enlaza con las brechas por `brechas_es`, `hibp` o `dominio`.

```json
{ "entidad": "Ejemplo, S.A.", "pais": "ES", "correo": "dpd@ejemplo.es", "fuente": "https://ejemplo.es/privacidad", "revisado": "2026-12-20", "brechas_es": "ejemplo", "dominio": "ejemplo.es" }
```

## Autoridades de control

`src/data/autoridades.ts`. Solo se añade una autoridad cuando se ha comprobado su web de reclamaciones.

## Desarrollo

Con Node 22.12 o posterior y pnpm:

```bash
pnpm install
pnpm importar   # descarga las brechas
pnpm dev
pnpm build      # importa y compila en dist/
```

Se publica como archivos estáticos en un servidor propio (RunCloud con OpenLiteSpeed y despliegue atómico), con Cloudflare delante como CDN: los pasos están en [DESPLIEGUE.md](DESPLIEGUE.md). `public/_headers` es la referencia de las cabeceras de seguridad (una CSP sin scripts de terceros y `form-action 'none'`), que en producción pone Cloudflare.

## Licencia

Código bajo [licencia MIT](LICENSE). Los datos de cada fuente conservan su licencia.
