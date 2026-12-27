/**
 * Cifras de las páginas de estadísticas, del PDF, del CSV y de la imagen mensual. Se calculan al compilar a partir de los
 * datos importados de la base: en el repositorio solo está el código.
 * Todo se refiere a los últimos doce meses naturales, incluido el que está en curso, salvo `total`.
 */
import { idiomas, ruta, type Idioma } from '../i18n'
import { brechas, estadoDe, generado, type Brecha } from './datos'
import { claveEntidad, paisDe, paisesDeFicha } from './listado'
import { RIESGOS } from './riesgo'

export const actualizado = generado.slice(0, 10)
/** Con menos fichas, una página por país diría muy poco. */
const MINIMO_PAIS = 5
/** El informe en PDF, el CSV y la imagen necesitan bastantes más. */
const MINIMO_INFORME = 100
/** Un apartado solo se enseña si se conoce ese dato en buena parte de los casos. */
const COBERTURA = 0.5

const mesAnterior = (mes: string, n = 1) => {
  const [a, m] = mes.split('-').map(Number)
  return new Date(Date.UTC(a, m - 1 - n, 1)).toISOString().slice(0, 7)
}
export const mesActual = actualizado.slice(0, 7)
/** El resumen mensual es del último mes completo: a principios de mes, el que está en curso no diría nada. */
export const mesResumen = mesAnterior(mesActual)
const MESES = Array.from({ length: 12 }, (_, i) => mesAnterior(mesActual, 11 - i))

/** Las fuentes nombran los sectores en castellano o en francés, y con más o menos detalle. */
const SECTORES = {
  administracion: ['Administración', 'Administration'],
  comercio: ['Comercio', 'Commerce', 'Moda'],
  salud: ['Salud', 'Sanidad', 'Santé'],
  educacion: ['Educación', 'Éducation'],
  tecnologia: ['Tecnología'],
  telecos: ['Telecomunicaciones', 'Télécoms'],
  transporte: ['Transporte', 'Paquetería', 'Livraison de colis'],
  turismo: ['Turismo'],
  banca: ['Banca', 'Finanzas', 'Pagos'],
  seguros: ['Seguros'],
  energia: ['Energía'],
  servicios: ['Servicios', 'Services'],
  deporte: ['Deporte', 'Sport'],
  ocio: ['Ocio', 'Juego'],
} as const
export type Sector = keyof typeof SECTORES
const sectorPorNombre = new Map(Object.entries(SECTORES).flatMap(([k, l]) => l.map((n) => [n as string, k as Sector])))
export const sectorDe = (b: Brecha) => sectorPorNombre.get(b.sector ?? '')
export const sectores = (Object.keys(SECTORES) as Sector[]).filter((s) => brechas.some((b) => sectorDe(b) === s))

/** Tipos de datos: Have I Been Pwned los da en inglés y Bonjour la fuite en francés. */
const DATOS = {
  correo: /^e-?mails?( address(es)?)?$|adresses? (e-?mail|mail|électronique)/,
  nombre: /^(full |display )?names?$|\b(pré)?noms?\b(?! (de|du|d['’]))/,
  telefono: /phone|téléphone/,
  direccion: /physical address|adresses? postale|^adresse$|adresse de livraison|domicile/,
  clave: /passwords?$|mots? de passe/,
  nacimiento: /dates? of birth|dates? (et lieu )?de naissance/,
  documento: /government issued|passport|social security|sécurité sociale|d['’]identité\b|passeport/,
  banco: /\biban\b|\brib\b|bank account|coordonnées bancaires|comptes? bancaires?/,
} as const
export type Dato = keyof typeof DATOS

export interface Fila<T extends string> { clave: T; n: number }
const contar = <T extends string>(claves: readonly T[], lista: Brecha[], es: (b: Brecha, c: T) => boolean): Fila<T>[] =>
  claves.map((clave) => ({ clave, n: lista.filter((b) => es(b, clave)).length })).filter((x) => x.n > 0)
const deMayorAMenor = <T extends string>(l: Fila<T>[]) => l.sort((a, b) => b.n - a.n)

const medir = (pais: string) => {
  const todas = pais ? brechas.filter((b) => paisesDeFicha(b).includes(pais)) : brechas
  const doce = todas.filter((b) => b.fecha.slice(0, 7) >= MESES[0])
  const conDatos = doce.filter((b) => b.datos.length)
  const conSector = doce.filter((b) => sectorDe(b))
  const conRiesgo = doce.filter((b) => b.riesgo)
  const basta = (l: Brecha[]) => l.length >= doce.length * COBERTURA
  const delMes = todas.filter((b) => b.fecha.startsWith(mesResumen))
  const altos = (l: Brecha[]) => l.filter((b) => b.riesgo === 'alto' || b.riesgo === 'muy-alto').length
  const conCorreo = (l: Brecha[]) => l.filter((b) => b.dpd?.tipo === 'dpd').length
  return {
    pais,
    total: todas.length,
    desde: todas.reduce((m, b) => (b.fecha < m ? b.fecha : m), actualizado).slice(0, 4),
    doce: doce.length,
    altos: altos(doce),
    dpd: conCorreo(doce),
    pendientes: doce.filter((b) => ['pendiente', 'anunciada'].includes(estadoDe(b) ?? '')).length,
    meses: MESES.map((mes) => ({ mes, n: doce.filter((b) => b.fecha.startsWith(mes)).length })),
    datos: basta(conDatos)
      ? {
          base: conDatos.length,
          filas: deMayorAMenor(contar(Object.keys(DATOS) as Dato[], conDatos, (b, c) => b.datos.some((d) => DATOS[c].test(d.toLowerCase().trim())))),
        }
      : null,
    sectores: basta(conSector) ? { base: conSector.length, filas: deMayorAMenor(contar(sectores, conSector, (b, s) => sectorDe(b) === s)) } : null,
    riesgos: basta(conRiesgo) ? { base: conRiesgo.length, filas: contar(RIESGOS, conRiesgo, (b, r) => b.riesgo === r) } : null,
    resumen: { n: delMes.length, altos: altos(delMes), dpd: conCorreo(delMes) },
  }
}
export type Medida = ReturnType<typeof medir>

const cuentas = new Map<string, number>()
// Una ficha con varios países cuenta en cada uno; '' son las que no tienen ninguno.
const paisesO = (b: Brecha) => (paisesDeFicha(b).length ? paisesDeFicha(b) : [''])
for (const p of brechas.flatMap(paisesO)) cuentas.set(p, (cuentas.get(p) ?? 0) + 1)
/** Países con página propia. */
export const paisesConPagina = [...cuentas].filter(([p, n]) => p && n >= MINIMO_PAIS).sort((a, b) => b[1] - a[1]).map(([p]) => p)
/** Países con PDF, CSV e imagen propios. */
export const paisesConInforme = paisesConPagina.filter((p) => cuentas.get(p)! >= MINIMO_INFORME)
/** '' son las cifras de todos los países. */
export const medidas = new Map(['', ...paisesConPagina].map((p) => [p, medir(p)]))

/** Tabla de países: los que tienen pocas fichas van juntos. */
const enDoce = (p: string) => brechas.filter((b) => paisesO(b).includes(p) && b.fecha.slice(0, 7) >= MESES[0]).length
const filasPais = [...cuentas].filter(([p]) => p).map(([pais, total]) => ({ pais, total, doce: enDoce(pais) })).sort((a, b) => b.total - a.total)
const suma = (l: typeof filasPais) => ({ total: l.reduce((s, x) => s + x.total, 0), doce: l.reduce((s, x) => s + x.doce, 0) })
export const tablaPaises = {
  filas: filasPais.slice(0, 8),
  /** En la web caben todos los que tienen página. */
  conPagina: filasPais.filter((x) => x.total >= MINIMO_PAIS),
  resto: suma(filasPais.filter((x) => x.total < MINIMO_PAIS)),
  otros: { paises: filasPais.slice(8).length, total: filasPais.slice(8).reduce((s, x) => s + x.total, 0), doce: filasPais.slice(8).reduce((s, x) => s + x.doce, 0) },
  sinPais: { total: cuentas.get('') ?? 0, doce: enDoce('') },
}

/** Rutas y nombres que no dependen de los textos. */
export const nombrePais = (lang: Idioma, pais: string) => new Intl.DisplayNames([lang], { type: 'region' }).of(pais) ?? pais
export const rutaCifras = (lang: Idioma, pais: string) => ruta(lang, 'estadisticas', pais.toLowerCase() || undefined)
const archivo = (lang: Idioma, pais: string) => `${lang}${pais && '-' + pais.toLowerCase()}`
export const rutaArchivo = (tipo: 'pdf' | 'csv' | 'png', lang: Idioma, pais: string) => `/datos/cifras/contactdpo-${archivo(lang, pais)}.${tipo}`
export const archivos = () =>
  idiomas.flatMap((lang) => ['', ...paisesConInforme].map((pais) => ({ params: { archivo: `contactdpo-${archivo(lang, pais)}` }, props: { lang, pais } })))

/**
 * Entidades con fichas en más de una fecha. Dos fichas a menos de 45 días pueden ser el mismo caso contado por dos
 * registros: se enseñan juntas y no se dice cuántas filtraciones ha tenido la entidad, solo cuántas fichas hay.
 */
const MISMO_CASO = 45 * 864e5
export interface Empresa { id: string; nombre: string; pais: string; fichas: Brecha[]; grupos: Brecha[][] }
/** «Vodafone España» y «Vodafone», en el mismo país, son la misma. */
const claveEmpresa = (b: Brecha) => claveEntidad(b.entidad).replace(/ (espana|france)$/, '')
const porEmpresa = new Map<string, Brecha[]>()
for (const b of brechas) {
  // Sin país no se puede saber si dos nombres iguales son la misma entidad.
  if (!paisDe(b)) continue
  const k = `${claveEmpresa(b)}|${paisDe(b)}`
  porEmpresa.set(k, [...(porEmpresa.get(k) ?? []), b])
}
export const empresas: Empresa[] = [...porEmpresa]
  .map(([k, fichas]) => {
    const grupos: Brecha[][] = []
    // Vienen de la más reciente a la más antigua.
    for (const b of fichas) {
      const ultima = grupos.at(-1)?.at(-1)
      if (ultima && Date.parse(ultima.fecha) - Date.parse(b.fecha) <= MISMO_CASO) grupos.at(-1)!.push(b)
      else grupos.push([b])
    }
    return { id: k.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase(), nombre: fichas[0].entidad, pais: paisDe(fichas[0]), fichas, grupos }
  })
  .filter((e) => e.grupos.length > 1)
  .sort((a, b) => b.fichas[0].fecha.localeCompare(a.fichas[0].fecha) || a.id.localeCompare(b.id))
const empresaPorFicha = new Map(empresas.flatMap((e) => e.fichas.map((b) => [b.id, e])))
export const empresaDe = (b: Brecha) => empresaPorFicha.get(b.id)
