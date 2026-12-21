/**
 * Modelos oficiales para pedir que se borren los datos (art. 17 RGPD), por país. Donde no hay,
 * la ficha enlaza la web de la autoridad. Comprobados uno a uno el 21-12-2026.
 */
export const modelosSupresion: Record<string, string> = {
  ES: 'https://www.aepd.es/documento/formulario-derecho-de-supresion.pdf',
  FR: 'https://www.cnil.fr/fr/modele/courrier/supprimer-des-donnees-personnelles',
  LU: 'https://cnpd.public.lu/fr/particuliers/vos-droits/droit-oubli.html',
}
