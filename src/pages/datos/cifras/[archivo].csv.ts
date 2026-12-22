import { archivos } from '../../../lib/estadisticas'
import { csv } from '../../../lib/informe'

export const getStaticPaths = archivos
export const GET =  ({ props }: { props: { lang: string; pais: string }; site: URL }) => {
  const cuerpo = csv(props.lang, props.pais)
  return new Response(cuerpo, { headers: { 'Content-Type': 'text/csv; charset=utf-8' } })
}
