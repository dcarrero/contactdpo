# Plan: sección de guías

**Estado: solo planificado (21-12-2026). No hay nada hecho todavía.**

## Para qué

Explicar con calma lo que no cabe en una ficha ni en la carta: qué hacer cuando te avisan de una brecha, qué puedes
exigir y cómo reclamar. Son textos que duran, no noticias. La actualidad ya la cubren opensecurity.es,
revistacloud.com y cloudnews.tech: desde las guías se enlazan sus artículos, diciendo que son del mismo responsable.

Por eso se propone llamarla «Guías» y no «Blog»: un blog sin novedades frecuentes parece abandonado.

## Primeras guías

| # | Guía | Fuentes de partida |
|---|---|---|
| 1 | Me han avisado de una brecha: qué hacer hoy, esta semana y este mes | AEPD, INCIBE (017) |
| 2 | ¿Está completo el aviso? Qué debe decir y qué pedir si falta algo | Art. 34 RGPD, AEPD: comunicación a los afectados |
| 3 | Qué hacer según el dato filtrado: DNI, cuenta bancaria, tarjeta, contraseña o datos de salud | AEPD, INCIBE, Banco de España |
| 4 | El DPD no contesta: recordatorio, plazos y reclamación | Arts. 12.3 y 77 RGPD, autoridad de cada país |
| 5 | Qué obligaciones tiene la empresa: 72 horas, autoridad y afectados | Arts. 33 y 34 RGPD, directrices 9/2022 del CEPD |
| 6 | La brecha fue de un proveedor: a quién reclamar | Arts. 28 y 33.2 RGPD, directrices 9/2022 del CEPD |
| 7 | ¿Puedo pedir una indemnización? Qué dice el art. 82 y qué no promete | Art. 82 RGPD y sentencias del TJUE. **Necesita revisión jurídica** |
| 8 | Cuántas brechas se notifican: las cifras de la AEPD | Informes mensuales de la AEPD, con su fecha |

Las guías 1 y 2 primero: la 2 amplía la lista que ya está en «Cómo funciona».

## Fuentes revisadas

- [AEPD: notificar una brecha a la autoridad](https://www.aepd.es/derechos-y-deberes/cumple-tus-deberes/medidas-de-cumplimiento/brechas-de-datos-personales-notificacion).
  Escrita para empresas. Lo útil para afectados: el plazo es de 72 horas desde que la entidad tiene constancia;
  notificar no supone que se abra un procedimiento; si no notifica, debe documentarlo igualmente; y en Andalucía,
  Cataluña y País Vasco el sector público notifica a su propia autoridad.
- [AEPD: comunicar una brecha a los afectados](https://www.aepd.es/derechos-y-deberes/cumple-tus-deberes/medidas-de-cumplimiento/comunicacion-de-brechas-de-datos).
  Contenido mínimo del aviso, cómo debe enviarse y cuándo basta un aviso público.
- [AEPD: cifras de notificaciones](https://www.aepd.es/derechos-y-deberes/cumple-tus-deberes/medidas-de-cumplimiento/brechas-de-datos-personales-notificacion/notificaciones-de-brechas-de-datos-personales).
  Informe mensual en PDF, sin nombres de entidades. Noviembre de 2026: 1.771 notificaciones; 9.129 en doce meses.
- [INCIBE-CERT: etiqueta «brecha de seguridad»](https://www.incibe.es/incibe-cert/tags/brecha%20de%20seguridad).
  Sus entradas de incidentes salen todas en la bitácora, ya recorrida entera el 21-12-2026.
- Por leer: guía de brechas de la AEPD (2021), directrices 9/2022 y 01/2021 del CEPD. Los artículos del blog de la AEPD
  que enlaza su página son casi todos de 2017 a 2022: comprobar que siguen vigentes antes de citarlos.

## Cómo se haría

- Un archivo Markdown por guía e idioma (colecciones de contenido de Astro): páginas estáticas, sin gestor.
- Dirección: `/guides/<guía>/` en inglés y `/es/guias/<guía>/` en castellano, con la ruta traducida en cada idioma.
- **Un idioma solo enseña las guías que tiene.** Sin traducción no hay enlace, ni página vacía, ni `hreflang`.
- Cada guía lleva autor, fecha de revisión, fuentes enlazadas y el aviso de que no es asesoramiento jurídico.
- Las traducciones hechas con IA lo indican, como el resto de la web.
- Lo que cambia por país (autoridad, teléfonos, leyes propias) sale de los datos que ya hay en `src/data/autoridades`,
  no se escribe a mano en cada texto.
- Enlaces cruzados: de cada ficha a la guía de su tipo de dato, y de cada guía al generador de cartas.
- Portada: como mucho tres guías, debajo del listado.

## Orden propuesto

1. Guías 1 a 4 en castellano e inglés.
2. Revisión de una persona, y jurídica en la 4, la 6 y la 7.
3. Traducción al resto de idiomas, adaptando lo que cambia en cada país.
4. Guías 5 a 8.

## Por decidir

- Nombre: «Guías» (propuesta) o «Blog».
- Quién firma y quién revisa.
- Si sale con la versión 1.0.0 o después. Propuesta: después, para no retrasar el lanzamiento.
