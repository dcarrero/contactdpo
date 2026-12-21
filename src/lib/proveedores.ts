/**
 * Proveedores por los que se han visto afectadas varias entidades. Bonjour la fuite ya da el proveedor de sus casos;
 * en src/data/proveedores.json van los que hemos comprobado nosotros en las fuentes, otros nombres y la ficha propia.
 * Se agrupa por proveedor, no por ataque: uno mismo puede haber sufrido varios.
 */
import propios from '../data/proveedores.json'
import { brechas, type Brecha } from './datos'
import { claveEntidad } from './listado'

interface Anotado {
  nombre: string
  alias?: string[]
  ids?: string[]
  ficha?: string
}
export interface Proveedor {
  id: string
  nombre: string
  ficha?: string
  casos: Brecha[]
}

const anotados = propios as Anotado[]
/** Con menos entidades, la página no diría más que la propia ficha. */
const MINIMO = 2
const nombreDe = (b: Brecha) => {
  const anotado = anotados.find((p) => p.ids?.includes(b.id) || p.nombre === b.subcontratista || p.alias?.includes(b.subcontratista ?? ''))
  return anotado?.nombre ?? b.subcontratista
}

const porNombre = new Map<string, Brecha[]>()
for (const b of brechas) {
  const nombre = nombreDe(b)
  if (!nombre) continue
  const casos = porNombre.get(nombre) ?? []
  // La misma entidad puede venir de dos registros: se deja la primera, que es la más reciente.
  if (!casos.some((c) => claveEntidad(c.entidad) === claveEntidad(b.entidad))) porNombre.set(nombre, [...casos, b])
}

export const proveedores: Proveedor[] = [...porNombre]
  .filter(([, casos]) => casos.length >= MINIMO)
  .map(([nombre, casos]) => ({
    id: claveEntidad(nombre).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
    nombre,
    ficha: anotados.find((p) => p.nombre === nombre)?.ficha,
    casos,
  }))
  .sort((a, b) => b.casos.length - a.casos.length || a.nombre.localeCompare(b.nombre))

/** Proveedor con página propia por el que se vio afectada esta brecha. */
export const proveedorDe = (b: Brecha) => proveedores.find((p) => p.nombre === nombreDe(b))
/** Si la ficha trata del propio proveedor atacado. */
export const proveedorAtacado = (b: Brecha) => proveedores.find((p) => p.ficha === b.id)
