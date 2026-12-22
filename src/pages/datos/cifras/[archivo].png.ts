import { archivos } from '../../../lib/estadisticas'
import { png } from '../../../lib/informe'

export const getStaticPaths = archivos
export const GET = async ({ props, site }: { props: { lang: string; pais: string }; site: URL }) => {
  const cuerpo = await png(props.lang, props.pais, site)
  return new Response(new Uint8Array(cuerpo), { headers: { 'Content-Type': 'image/png' } })
}
