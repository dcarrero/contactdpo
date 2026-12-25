# Traducir y revisar idiomas

[English](TRANSLATING.md) · **Español**

La web está en las 24 lenguas oficiales de la UE y en japonés. Salvo el castellano, todas se tradujeron con IA y esperan la
revisión de personas nativas. Mientras un idioma no esté revisado, sus páginas muestran un aviso que lo dice.

**Lo más importante son las plantillas de las cartas** (`plantillas.ts`): son textos jurídicos que la gente envía
a empresas y a autoridades. Si solo tienes tiempo para una cosa, revisa esas.

## Dónde está cada cosa

Cada idioma es una carpeta, `src/i18n/idiomas/<código ISO 639-1>/`, con cinco archivos:

| Archivo | Qué contiene |
| --- | --- |
| `index.ts` | Estado de la traducción, país que se propone como residencia y rutas de las páginas. |
| `plantillas.ts` | Las cinco cartas: brecha, acceso, supresión, recordatorio y reclamación ante la autoridad. |
| `interfaz.ts` | Menús, portada, fichas de brechas y formulario. |
| `paginas.ts` | Textos largos: «Cómo funciona», privacidad, manifiesto, criterios, colaborar y pie. |
| `legal.ts` | Cambios para entidades del Reino Unido y frases legales que se añaden a las cartas. |

La marca, **ContactDPO**, es la misma en todos los idiomas y no se traduce. Lo que sí se traduce es `descriptor`
(en `interfaz.ts`): una frase corta que dice qué hace la web, con el término oficial del idioma para el DPO
(DPD, DSB, RPD, IOD…).

El castellano (`es/`) es la referencia: los demás idiomas deben tener exactamente las mismas claves. Si falta o
sobra alguna, `pnpm check` y `pnpm idiomas` lo dicen.

Los textos de las brechas (qué pasó, qué datos…) **no se traducen**: se muestran como los publica la fuente. Las fichas propias pueden llevar traducciones en la base (`traducciones`, por código de idioma); de momento, solo los casos japoneses, en japonés.

El japonés tiene además cartas según la ley japonesa (`ja/japon.ts`), para cuando la entidad es de Japón.

## Revisar un idioma

1. Abre los archivos de tu idioma en GitHub y edítalos ahí mismo (botón del lápiz), o en tu equipo.
2. Corrige lo que no suene natural o no sea exacto. Mantén intacto lo que va entre `${…}`: son datos que se
   rellenan solos.
3. Cuando el idioma esté revisado entero, cambia en `index.ts` `estado: 'ia'` por `estado: 'revisado'`. El aviso
   desaparecerá de sus páginas.
4. Envía el cambio (pull request) contando quién lo ha revisado y, si es una plantilla, si tienes formación en
   protección de datos.

Si no usas GitHub para editar, abre una incidencia con la plantilla «Revisar una traducción» y pega ahí las
correcciones.

## Criterios para las cartas

- **Terminología oficial.** Usa la que emplea la versión oficial del RGPD en tu idioma (EUR-Lex,
  [Reglamento (UE) 2016/679](https://eur-lex.europa.eu/eli/reg/2016/679/oj)): el nombre del delegado de
  protección de datos, «responsable del tratamiento», «autoridad de control», «violación de la seguridad de los
  datos personales», etc.
- **Mismos artículos.** No cambies los números de artículo ni el contenido jurídico: solo el idioma.
- **Sin leyes nacionales.** Las cartas citan solo el RGPD. No añadas la ley de tu país: la web sirve para
  escribir a entidades de cualquier país (la única excepción es la LOPDGDD española, que solo se cita cuando la
  entidad está en España).
- **Registro formal** y claro, como el de una carta a un departamento jurídico.
- **Huecos sin rellenar** entre corchetes y en tu idioma: `[nombre y apellidos]`, `[full name]`…
- **Fechas y números** con el formato de tu idioma: lo hace `locale` en `plantillas.ts`. Si en tu idioma la fecha cambia
  de forma dentro de la frase, ajusta `fecha` en ese mismo archivo.

## Si cambias una plantilla, revisa `legal.ts`

`legal.ts` adapta las cartas cuando la entidad está en el Reino Unido: cambia el RGPD por el UK GDPR y «la
autoridad de control» por el ICO, buscando el texto exacto de las plantillas. Si cambias esas expresiones en
`plantillas.ts`, cambia también las reglas. `pnpm idiomas <código>` avisa si una regla ha dejado de encajar.

## Añadir un idioma

1. Copia `src/i18n/idiomas/en/` a `src/i18n/idiomas/<código>/`. El idioma se registra solo.
2. En `index.ts` pon el código, `estado: 'ia'` o `'revisado'`, el país de residencia por defecto (vacío si el
   idioma se habla en muchos) y las rutas en tu idioma, sin acentos y con guiones.
3. Traduce los demás archivos y comprueba:

```sh
pnpm install
pnpm idiomas <código>   # claves, rutas y reglas legales
pnpm check              # tipos
pnpm dev                # y abre http://localhost:4321/<código>/
```

## Estado

`pnpm idiomas` muestra el estado de cada idioma (`original`, `revisado` o `ia`) y si pasa las comprobaciones.

## Imagen para redes sociales

Cada idioma tiene la suya en `public/redes/<código>.png`, con el lema de la portada. Al añadir un idioma o cambiar
`portada.lema` o `descriptor`, hay que regenerarla con `pnpm imagenes <código>` (necesita Chrome).
