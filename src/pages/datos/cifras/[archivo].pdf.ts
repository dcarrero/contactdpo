import { archivos } from '../../../lib/estadisticas'
import { pdf } from '../../../lib/informe'

export const getStaticPaths = archivos
export const GET = async ({ props, site }: { props: { lang: string; pais: string }; site: URL }) => {
  const cuerpo = await pdf(props.lang, props.pais, site)
  return new Response(new Uint8Array(cuerpo), { headers: { 'Content-Type': 'application/pdf' } })
}
