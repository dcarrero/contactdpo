import { idiomas, ruta } from '../i18n'
import { brechas } from '../lib/datos'
import { empresas, paisesConPagina, rutaCifras } from '../lib/estadisticas'
import { proveedores } from '../lib/proveedores'

// Un mapa por idioma. Las alternativas de idioma ya van en el <head> de cada página (hreflang).
export const getStaticPaths = () => idiomas.map((idioma) => ({ params: { idioma } }))

const paginas = ['inicio', 'escribir', 'como', 'privacidad', 'manifiesto', 'criterios', 'colaborar', 'proveedores', 'queHacer', 'avisar', 'estadisticas', 'empresas'] as const

export const GET = ({ params, site }: { params: { idioma: string }; site: URL }) => {
  const rutas = [...paginas.map((p) => ruta(params.idioma, p)), ...brechas.map((b) => ruta(params.idioma, 'brecha', b.id)), ...proveedores.map((p) => ruta(params.idioma, 'proveedores', p.id)), ...paisesConPagina.map((p) => rutaCifras(params.idioma, p)), ...empresas.map((e) => ruta(params.idioma, 'empresas', e.id))]
  const urls = rutas.map((r) => `<url><loc>${new URL(r, site).href.replaceAll('&', '&amp;')}</loc></url>`).join('\n')
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  })
}
