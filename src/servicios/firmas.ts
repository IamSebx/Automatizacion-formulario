import type { ImagenesFirma } from '../pdf/tipos'
import { supabase } from './supabase'

type Bucket = 'firmas' | 'sellos' | 'clientes'

export type ImagenCliente = 'firma' | 'huella'

const imagenesEnMemoria = new Map<string, Promise<Uint8Array | null>>()

function descargarImagen(bucket: Bucket, ruta: string): Promise<Uint8Array | null> {
  const clave = `${bucket}/${ruta}`
  const guardada = imagenesEnMemoria.get(clave)
  if (guardada) return guardada

  const descarga = (async () => {
    if (!supabase) return null
    const { data, error } = await supabase.storage.from(bucket).download(ruta)
    if (error || !data) {
      imagenesEnMemoria.delete(clave)
      return null
    }
    return new Uint8Array(await data.arrayBuffer())
  })()
  imagenesEnMemoria.set(clave, descarga)
  return descarga
}

export function descargarFirma(ruta: string): Promise<Uint8Array | null> {
  return descargarImagen('firmas', ruta)
}

export function descargarSello(ruta: string): Promise<Uint8Array | null> {
  return descargarImagen('sellos', ruta)
}

export function descargarImagenCliente(ruta: string): Promise<Uint8Array | null> {
  return descargarImagen('clientes', ruta)
}

interface RutasImagenes {
  firmaAsesor: string | null
  selloSupervisora: string | null
  firmaCliente: string | null
  huellaCliente: string | null
}

export async function descargarImagenesPdf(rutas: RutasImagenes): Promise<ImagenesFirma> {
  const [firmaAsesor, selloSupervisora, firmaCliente, huellaCliente] = await Promise.all([
    rutas.firmaAsesor ? descargarFirma(rutas.firmaAsesor) : null,
    rutas.selloSupervisora ? descargarSello(rutas.selloSupervisora) : null,
    rutas.firmaCliente ? descargarImagenCliente(rutas.firmaCliente) : null,
    rutas.huellaCliente ? descargarImagenCliente(rutas.huellaCliente) : null,
  ])
  return {
    firmaAsesor: firmaAsesor ?? undefined,
    selloSupervisora: selloSupervisora ?? undefined,
    firmaCliente: firmaCliente ?? undefined,
    huellaCliente: huellaCliente ?? undefined,
  }
}

/** Sube la firma o la huella de un cliente a la carpeta de la asesora y devuelve su ruta. */
export async function subirImagenCliente(usuarioId: string, tipo: ImagenCliente, imagen: Blob): Promise<string> {
  if (!supabase) throw new Error('La conexión con el servidor no está configurada.')
  const ruta = `${usuarioId}/${crypto.randomUUID()}-${tipo}.png`
  const { error } = await supabase.storage.from('clientes').upload(ruta, imagen, { contentType: 'image/png' })
  if (error) throw new Error(`No se pudo subir la ${tipo} del cliente. Inténtalo de nuevo.`)
  return ruta
}

export async function borrarImagenesCliente(rutas: string[]): Promise<void> {
  const validas = rutas.filter(Boolean)
  if (!supabase || validas.length === 0) return
  await supabase.storage.from('clientes').remove(validas)
  for (const ruta of validas) imagenesEnMemoria.delete(`clientes/${ruta}`)
}

export async function subirFirma(usuarioId: string, imagen: Blob): Promise<string> {
  if (!supabase) throw new Error('La conexión con el servidor no está configurada.')
  const ruta = `${usuarioId}/firma.png`

  const subida = await supabase.storage.from('firmas').upload(ruta, imagen, { upsert: true, contentType: 'image/png' })
  if (subida.error) throw new Error('No se pudo subir la firma. Inténtalo de nuevo.')

  const { error } = await supabase.from('asesoras').update({ firma_path: ruta }).eq('id', usuarioId)
  if (error) throw new Error('La firma se subió, pero no se pudo guardar en tu perfil.')

  imagenesEnMemoria.delete(`firmas/${ruta}`)
  return ruta
}
