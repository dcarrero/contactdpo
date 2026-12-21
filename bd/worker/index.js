// Puerta de la base privada: un Worker unido solo a esta base de D1. Un token de la API de Cloudflare
// valdría para todas las bases de la cuenta; estas claves, solo para esta.
// Se despliega con una configuración que no está en el repositorio (ver DEPLOYMENT.md).
const huella = (t) => crypto.subtle.digest('SHA-256', new TextEncoder().encode(t))

async function autorizado(request, env) {
  const clave = /^Bearer (\S+)$/.exec(request.headers.get('Authorization') ?? '')?.[1]
  if (!clave) return false
  const dada = await huella(clave)
  let vale = false
  for (const c of [env.CLAVE_EQUIPO, env.CLAVE_SERVIDOR])
    if (c?.length >= 32 && crypto.subtle.timingSafeEqual(dada, await huella(c))) vale = true
  return vale
}

export default {
  async fetch(request, env) {
    if (request.method !== 'POST' || !(await autorizado(request, env))) return new Response('Not found', { status: 404 })
    try {
      const { sql, params = [], lote } = await request.json()
      if (lote) {
        // Una migración entera o nada: batch() es una transacción.
        await env.BD.batch(lote.map((s) => env.BD.prepare(s)))
        return Response.json({ filas: [] })
      }
      const { results } = await env.BD.prepare(sql).bind(...params).all()
      return Response.json({ filas: results })
    } catch (e) {
      return Response.json({ error: String(e.message ?? e) }, { status: 400 })
    }
  },
}
