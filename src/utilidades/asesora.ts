import type { DatosSolicitud } from '../pdf/tipos'

const CLAVE_ALMACENAMIENTO = 'formulario-convenios:asesora'

export const CLAVES_ASESORA = [
  'codigoJefe',
  'jefeNombre',
  'asesorNombre',
  'asesorDni',
  'asesorCodigo',
  'localidad',
  'evalOficina',
  'evalTerritorio',
  'evalRegistro',
] as const satisfies readonly (keyof DatosSolicitud)[]

export type DatosAsesora = Pick<DatosSolicitud, (typeof CLAVES_ASESORA)[number]>

export function extraerAsesora(datos: DatosSolicitud): DatosAsesora {
  const asesora = {} as DatosAsesora
  for (const clave of CLAVES_ASESORA) asesora[clave] = datos[clave]
  return asesora
}

export function guardarAsesora(asesora: DatosAsesora): boolean {
  try {
    localStorage.setItem(CLAVE_ALMACENAMIENTO, JSON.stringify(asesora))
    return true
  } catch {
    return false
  }
}

export function cargarAsesora(): Partial<DatosAsesora> {
  try {
    const guardado: unknown = JSON.parse(localStorage.getItem(CLAVE_ALMACENAMIENTO) ?? 'null')
    if (typeof guardado !== 'object' || guardado === null) return {}

    const resultado: Partial<DatosAsesora> = {}
    for (const clave of CLAVES_ASESORA) {
      const valor = (guardado as Record<string, unknown>)[clave]
      if (typeof valor === 'string') resultado[clave] = valor
    }
    return resultado
  } catch {
    return {}
  }
}
