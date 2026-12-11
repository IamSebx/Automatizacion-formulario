import type { DatosAsesora } from '../utilidades/asesora'
import { supabase } from './supabase'

const COLUMNAS = {
  asesorNombre: 'nombre',
  asesorDni: 'dni',
  asesorCodigo: 'codigo_asesor',
  codigoJefe: 'codigo_jefe',
  jefeNombre: 'jefe_nombre',
  localidad: 'localidad',
  evalOficina: 'oficina',
  evalTerritorio: 'territorio',
  evalRegistro: 'registro',
} as const satisfies Record<keyof DatosAsesora, string>

type ClaveAsesora = keyof typeof COLUMNAS

const CLAVES = Object.keys(COLUMNAS) as ClaveAsesora[]

export interface Supervisora {
  nombre: string
  dni: string
  codigo: string
  selloPath: string | null
}

export interface PerfilAsesora {
  datos: Partial<DatosAsesora>
  firmaPath: string | null
  supervisora: Supervisora | null
}

function texto(valor: unknown): string | null {
  return typeof valor === 'string' && valor !== '' ? valor : null
}

function leerSupervisora(valor: unknown): Supervisora | null {
  const fila = Array.isArray(valor) ? valor[0] : valor
  if (typeof fila !== 'object' || fila === null) return null
  const registro = fila as Record<string, unknown>
  return {
    nombre: texto(registro.nombre) ?? '',
    dni: texto(registro.dni) ?? '',
    codigo: texto(registro.codigo) ?? '',
    selloPath: texto(registro.sello_path),
  }
}

export async function cargarPerfil(usuarioId: string): Promise<PerfilAsesora> {
  const vacio: PerfilAsesora = { datos: {}, firmaPath: null, supervisora: null }
  if (!supabase) return vacio
  const columnas = [...Object.values(COLUMNAS), 'firma_path', 'supervisoras(nombre, dni, codigo, sello_path)'].join(',')
  const { data, error } = await supabase.from('asesoras').select(columnas).eq('id', usuarioId).maybeSingle()
  if (error) throw new Error('No se pudo cargar tu perfil de asesora.')
  if (!data) return vacio

  const fila = data as unknown as Record<string, unknown>
  const datos: Partial<DatosAsesora> = {}
  for (const clave of CLAVES) {
    const valor = texto(fila[COLUMNAS[clave]])
    if (valor) datos[clave] = valor
  }
  return { datos, firmaPath: texto(fila.firma_path), supervisora: leerSupervisora(fila.supervisoras) }
}

export async function guardarPerfil(usuarioId: string, asesora: DatosAsesora): Promise<void> {
  if (!supabase) return
  const fila = Object.fromEntries(CLAVES.map((clave) => [COLUMNAS[clave], asesora[clave]]))
  const { error } = await supabase.from('asesoras').update(fila).eq('id', usuarioId)
  if (error) throw new Error('No se pudo guardar tu perfil de asesora.')
}
