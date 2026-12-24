import type { Guias } from '../i18n/idiomas/es/guias'

export type Guia = keyof Guias['guias']['lista']
export const guias: Guia[] = ['documento', 'banco', 'clave', 'mensajes', 'preguntar', 'dinero']

const RGPD = { titulo: 'Reglamento (UE) 2016/679, de protección de datos', url: 'https://www.boe.es/buscar/doc.php?id=DOUE-L-2016-80807', idioma: 'es' }
const IBAN = { titulo: 'CNIL : se protéger après le vol de son IBAN', url: 'https://www.cnil.fr/fr/fuite-de-donnees-sur-internet-et-vol-de-votre-iban-comment-vous-proteger-si-vous-etes-concerne', idioma: 'fr' }
/** Páginas oficiales en las que se apoya cada guía (consultadas en diciembre de 2026). */
export const fuentesGuia: Record<Guia, { titulo: string; url: string; idioma: string }[]> = {
  documento: [{ titulo: 'AEPD: qué hacer ante una suplantación de identidad', url: 'https://www.aepd.es/preguntas-frecuentes/17-internet-y-redes-sociales/FAQ-1702-ante-la-suplantacion-de-mi-identidad-que-puedo-hacer', idioma: 'es' }, RGPD],
  banco: [{ titulo: 'Directiva (UE) 2015/2366, de servicios de pago (artículos 71, 73, 76 y 77)', url: 'https://www.boe.es/buscar/doc.php?id=DOUE-L-2015-82575', idioma: 'es' }, IBAN],
  clave: [
    { titulo: 'NCSC: recovering a hacked account', url: 'https://www.ncsc.gov.uk/guidance/recovering-a-hacked-account', idioma: 'en' },
    { titulo: 'Cybermalveillance.gouv.fr : bien gérer ses mots de passe', url: 'https://www.cybermalveillance.gouv.fr/tous-nos-contenus/bonnes-pratiques/mots-de-passe', idioma: 'fr' },
  ],
  mensajes: [
    { titulo: 'NCSC: data breaches, guidance for individuals', url: 'https://www.ncsc.gov.uk/guidance/data-breaches', idioma: 'en' },
    { titulo: 'Cybermalveillance.gouv.fr : que faire en cas d’hameçonnage', url: 'https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/hameconnage-phishing', idioma: 'fr' },
  ],
  preguntar: [{ titulo: 'AEPD: ejerce tus derechos', url: 'https://www.aepd.es/derechos-y-deberes/conoce-tus-derechos', idioma: 'es' }, RGPD],
  dinero: [RGPD, { titulo: 'CNIL : violations de données, dans quels cas peut-on être indemnisé ?', url: 'https://www.cnil.fr/fr/violations-de-donnees-personnelles-cas-indemnite', idioma: 'fr' }],
}
/** Página de la web con la que seguir después de leer cada guía. */
export const seguirCon = { documento: 'escribir', banco: 'queHacer', clave: 'queHacer', mensajes: 'avisar', preguntar: 'escribir', dinero: 'avisar' } as const satisfies Record<Guia, string>
