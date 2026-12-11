import type { DatosAsesora } from '../utilidades/asesora'
import { supabase } from './supabase'

const COLUMNAS = {
  asesorNombre: 'nombre',
  codigoJefe: 'codigo_jefe',
  jefeNombre: 'jefe_nombre',
  localidad: 'localidad',
  evalOficina: 'oficina',
  evalTerritorio: 'territorio',
  evalRegistro: 'registro',
} as const satisfies Record<keyof DatosAsesora, string>

type ClaveAsesora = keyof typeof COLUMNAS

const CLAVES = Object.keys(COLUMNAS) as ClaveAsesora[]

export async function cargarPerfil(usuarioId: string): Promise<Partial<DatosAsesora>> {
  if (!supabase) return {}
  const { data, error } = await supabase
    .from('asesoras')
    .select(Object.values(COLUMNAS).join(','))
    .eq('id', usuarioId)
    .maybeSingle()
  if (error) throw new Error('No se pudo cargar tu perfil de asesora.')
  if (!data) return {}

  const fila = data as unknown as Record<string, unknown>
  const perfil: Partial<DatosAsesora> = {}
  for (const clave of CLAVES) {
    const valor = fila[COLUMNAS[clave]]
    if (typeof valor === 'string' && valor !== '') perfil[clave] = valor
  }
  return perfil
}

export async function guardarPerfil(usuarioId: string, asesora: DatosAsesora): Promise<void> {
  if (!supabase) return
  const fila = Object.fromEntries(CLAVES.map((clave) => [COLUMNAS[clave], asesora[clave]]))
  const { error } = await supabase.from('asesoras').update(fila).eq('id', usuarioId)
  if (error) throw new Error('No se pudo guardar tu perfil de asesora.')
}
