import type { DatosSolicitud } from '../pdf/tipos'

export function descargarPdf(bytes: Uint8Array, nombreArchivo: string): void {
  const blob = new Blob([new Uint8Array(bytes)], { type: 'application/pdf' })
  const url = URL.createObjectURL(blob)

  const enlace = document.createElement('a')
  enlace.href = url
  enlace.download = nombreArchivo
  enlace.click()

  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export function nombreArchivoSolicitud(datos: DatosSolicitud): string {
  const partes = [datos.apPaterno || 'CLIENTE', datos.numDoc]
    .map((parte) =>
      parte
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-zA-Z0-9]+/g, '_')
        .replace(/^_+|_+$/g, '')
        .toUpperCase(),
    )
    .filter(Boolean)

  const formato = datos.formato === 'CON_SEGURO' ? 'ConSeguro' : 'SinSeguro'
  return `Solicitud_${formato}_${partes.join('_')}.pdf`
}
