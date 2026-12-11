import type { ClaveDato, DatosSolicitud } from '../pdf/tipos'
import { DATOS_VACIOS } from './datosIniciales'

export function completarDatos(entrada: unknown): DatosSolicitud {
  const resultado: DatosSolicitud = { ...DATOS_VACIOS }
  if (typeof entrada !== 'object' || entrada === null) return resultado

  const origen = entrada as Record<string, unknown>
  for (const clave of Object.keys(DATOS_VACIOS) as ClaveDato[]) {
    const valor = origen[clave]
    if (typeof valor === typeof DATOS_VACIOS[clave]) {
      Object.assign(resultado, { [clave]: valor })
    }
  }
  return resultado
}
