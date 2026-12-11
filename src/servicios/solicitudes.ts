import { DATOS_VACIOS } from '../datos/datosIniciales'
import type { DatosSolicitud, Formato } from '../pdf/tipos'
import { CLAVES_ASESORA } from '../utilidades/asesora'
import { borrarImagenesCliente } from './firmas'
import { supabase } from './supabase'

const LIMITE_LISTA = 100

const CLAVES_NO_GUARDADAS: readonly (keyof DatosSolicitud)[] = [...CLAVES_ASESORA, 'supervisoraDni', 'supervisoraCodigo']

export type DatosCliente = Omit<DatosSolicitud, (typeof CLAVES_ASESORA)[number] | 'supervisoraDni' | 'supervisoraCodigo'>

export interface ResumenSolicitud {
  id: string
  formato: Formato
  clienteDoc: string
  clienteNombre: string
  actualizadoEn: string
}

function cliente(): NonNullable<typeof supabase> {
  if (!supabase) throw new Error('La conexión con el servidor no está configurada.')
  return supabase
}

export function extraerDatosCliente(datos: DatosSolicitud): DatosCliente {
  const copia: Record<string, unknown> = { ...datos }
  for (const clave of CLAVES_NO_GUARDADAS) delete copia[clave]
  return copia as DatosCliente
}

function nombreCliente(datos: DatosSolicitud): string {
  return [datos.apPaterno, datos.apMaterno, datos.nombre1, datos.nombre2]
    .map((parte) => parte.trim())
    .filter(Boolean)
    .join(' ')
    .toUpperCase()
}

export function puedeGuardarse(datos: DatosSolicitud): boolean {
  return datos.numDoc.trim() !== '' || nombreCliente(datos) !== ''
}

export async function guardarSolicitud(id: string | null, datos: DatosSolicitud): Promise<string> {
  const fila = {
    formato: datos.formato,
    cliente_doc: datos.numDoc.trim(),
    cliente_nombre: nombreCliente(datos),
    datos: extraerDatosCliente(datos),
  }

  if (id) {
    const { error } = await cliente().from('solicitudes').update(fila).eq('id', id)
    if (error) throw new Error('No se pudo guardar el cliente. Revisa tu conexión e inténtalo de nuevo.')
    return id
  }

  const { data, error } = await cliente().from('solicitudes').insert(fila).select('id').single()
  if (error || !data) throw new Error('No se pudo guardar el cliente. Revisa tu conexión e inténtalo de nuevo.')
  return (data as { id: string }).id
}

function limpiarBusqueda(texto: string): string {
  return texto.replace(/[%,()*\\]/g, ' ').trim()
}

export async function listarSolicitudes(busqueda: string): Promise<ResumenSolicitud[]> {
  let consulta = cliente()
    .from('solicitudes')
    .select('id, formato, cliente_doc, cliente_nombre, actualizado_en')
    .order('actualizado_en', { ascending: false })
    .limit(LIMITE_LISTA)

  const termino = limpiarBusqueda(busqueda)
  if (termino) consulta = consulta.or(`cliente_doc.ilike.%${termino}%,cliente_nombre.ilike.%${termino}%`)

  const { data, error } = await consulta
  if (error) throw new Error('No se pudo cargar el historial de clientes.')

  return (data ?? []).map((fila) => ({
    id: fila.id as string,
    formato: fila.formato as Formato,
    clienteDoc: fila.cliente_doc as string,
    clienteNombre: fila.cliente_nombre as string,
    actualizadoEn: fila.actualizado_en as string,
  }))
}

export async function cargarSolicitud(id: string): Promise<DatosCliente> {
  const { data, error } = await cliente().from('solicitudes').select('datos').eq('id', id).single()
  if (error || !data) throw new Error('No se pudo abrir el cliente.')
  const guardados = (data as { datos: Partial<DatosSolicitud> }).datos
  return extraerDatosCliente({ ...DATOS_VACIOS, ...guardados })
}

export async function eliminarSolicitud(id: string): Promise<void> {
  const { data } = await cliente().from('solicitudes').select('datos').eq('id', id).maybeSingle()
  const guardados = (data as { datos?: Partial<DatosSolicitud> } | null)?.datos
  const { error } = await cliente().from('solicitudes').delete().eq('id', id)
  if (error) throw new Error('No se pudo eliminar el cliente.')
  await borrarImagenesCliente([guardados?.clienteFirmaPath ?? '', guardados?.clienteHuellaPath ?? ''])
}
