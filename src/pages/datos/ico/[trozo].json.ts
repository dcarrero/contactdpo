import { entidadesIco, trozoIco } from '../../../lib/ico'

export const getStaticPaths = () =>
  [...new Set(entidadesIco.map((e) => trozoIco(e.id)))].map((trozo) => ({ params: { trozo } }))

export const GET = ({ params }: { params: { trozo: string } }) =>
  new Response(
    JSON.stringify(Object.fromEntries(entidadesIco.filter((e) => trozoIco(e.id) === params.trozo).map(({ id, ...e }) => [id, e]))),
    { headers: { 'Content-Type': 'application/json; charset=utf-8' } },
  )
