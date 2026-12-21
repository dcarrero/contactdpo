// Qué fuentes de brechas se usan. Have I Been Pwned y el ICO tienen licencia abierta y van siempre.
// Las de abajo no la tienen: hace falta permiso de su autor, y el que reciba contactdpo.com no vale para otras webs.
// Por eso están apagadas. Se activan con FUENTES_EXTRA=brechas.es,bonjourlafuite en ~/.contactdpo/env.

/** ¿Tiene contactdpo.com permiso para publicarla? Mientras sea false, `pnpm build` no deja compilar para publicar con ella. */
export const PERMISO = { 'brechas.es': false, bonjourlafuite: false }

/** Fuentes en uso. Se lee al llamarla: antes hay que haber importado bd.mjs, que carga ~/.contactdpo/env. */
export function fuentesActivas() {
  const extra = (process.env.FUENTES_EXTRA ?? '').split(',').map((f) => f.trim()).filter(Boolean)
  const mal = extra.filter((f) => !(f in PERMISO))
  if (mal.length) throw new Error(`FUENTES_EXTRA: no conozco «${mal.join(', ')}». Valen: ${Object.keys(PERMISO).join(', ')}.`)
  return ['hibp', ...extra]
}
