import { idiomas, paramIdioma } from '../../../i18n'
import { canales, rss, type Canal } from '../../../lib/canales'

export const getStaticPaths = () => idiomas.flatMap((lang) => canales.map((c) => ({ params: { lang: paramIdioma(lang), canal: c.id }, props: { c, lang } })))
export const GET = ({ props, site }: { props: { c: Canal; lang: string }; site: URL }) =>
  new Response(rss(props.c, props.lang, site), { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } })
