import { idiomas } from '../i18n'

// Índice: enlaza el mapa de cada idioma.
export const GET = ({ site }: { site: URL }) =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${idiomas
      .map((l) => `<sitemap><loc>${new URL(`/sitemap-${l}.xml`, site).href}</loc></sitemap>`)
      .join('\n')}\n</sitemapindex>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  )
