const LADO_MAXIMO = 900
const MARGEN = 6
/** Cuánto más oscuro que el papel debe ser un píxel para empezar a verse y para verse del todo. */
const DIFERENCIA_INVISIBLE = 18
const DIFERENCIA_OPACA = 75

function luminancia(r: number, g: number, b: number): number {
  return 0.299 * r + 0.587 * g + 0.114 * b
}

function alfaPorFondo(lum: number, papel: number): number {
  const diferencia = papel - lum
  if (diferencia <= DIFERENCIA_INVISIBLE) return 0
  if (diferencia >= DIFERENCIA_OPACA) return 255
  return Math.round((255 * (diferencia - DIFERENCIA_INVISIBLE)) / (DIFERENCIA_OPACA - DIFERENCIA_INVISIBLE))
}

/** Tono del papel: el percentil 80 de luminancia (la mayoría de la foto es fondo, no trazo). */
function tonoDelPapel(px: Uint8ClampedArray): number {
  const histograma = new Array<number>(256).fill(0)
  let total = 0
  let transparentes = 0
  for (let i = 0; i < px.length; i += 4) {
    if ((px[i + 3] ?? 255) < 128) {
      transparentes++
      continue
    }
    const lum = Math.round(luminancia(px[i] ?? 0, px[i + 1] ?? 0, px[i + 2] ?? 0))
    histograma[lum] = (histograma[lum] ?? 0) + 1
    total++
  }
  // Un PNG que ya viene con fondo transparente solo tiene tinta opaca: se trata como papel blanco.
  if (transparentes > (total + transparentes) * 0.3) return 255
  let acumulado = 0
  for (let lum = 0; lum < 256; lum++) {
    acumulado += histograma[lum] ?? 0
    if (acumulado >= total * 0.8) return Math.max(lum, 120)
  }
  return 255
}

/**
 * Convierte una foto o escaneo (firma o huella en tinta) en un PNG con fondo transparente
 * y recortado al trazo, listo para estamparse en el PDF. Se adapta al tono del papel.
 */
export async function limpiarFondoFirma(archivo: File): Promise<Blob> {
  const mapa = await createImageBitmap(archivo)
  const escala = Math.min(1, LADO_MAXIMO / Math.max(mapa.width, mapa.height))
  const ancho = Math.round(mapa.width * escala)
  const alto = Math.round(mapa.height * escala)

  const lienzo = document.createElement('canvas')
  lienzo.width = ancho
  lienzo.height = alto
  const contexto = lienzo.getContext('2d')
  if (!contexto) throw new Error('Tu navegador no permite procesar imágenes.')
  contexto.drawImage(mapa, 0, 0, ancho, alto)
  mapa.close()

  const imagen = contexto.getImageData(0, 0, ancho, alto)
  const px = imagen.data
  const papel = tonoDelPapel(px)
  let minX = ancho
  let minY = alto
  let maxX = -1
  let maxY = -1

  for (let y = 0; y < alto; y++) {
    for (let x = 0; x < ancho; x++) {
      const i = (y * ancho + x) * 4
      const alfa = Math.min(px[i + 3] ?? 255, alfaPorFondo(luminancia(px[i] ?? 0, px[i + 1] ?? 0, px[i + 2] ?? 0), papel))
      px[i + 3] = alfa
      if (alfa > 40) {
        if (x < minX) minX = x
        if (x > maxX) maxX = x
        if (y < minY) minY = y
        if (y > maxY) maxY = y
      }
    }
  }
  if (maxX < 0) throw new Error('No se encontró ningún trazo en la imagen. Usa una foto con buena luz, con la tinta oscura sobre papel claro.')

  contexto.putImageData(imagen, 0, 0)
  const x0 = Math.max(0, minX - MARGEN)
  const y0 = Math.max(0, minY - MARGEN)
  const recorte = document.createElement('canvas')
  recorte.width = Math.min(ancho, maxX + MARGEN + 1) - x0
  recorte.height = Math.min(alto, maxY + MARGEN + 1) - y0
  recorte.getContext('2d')?.drawImage(lienzo, x0, y0, recorte.width, recorte.height, 0, 0, recorte.width, recorte.height)

  return new Promise((resolver, rechazar) => {
    recorte.toBlob((blob) => (blob ? resolver(blob) : rechazar(new Error('No se pudo generar la imagen.'))), 'image/png')
  })
}
