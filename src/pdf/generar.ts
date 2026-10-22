import { PDFDocument, StandardFonts, rgb } from 'pdf-lib'
import type { PDFFont, PDFPage } from 'pdf-lib'
import { CAMPOS_PAGINA_1 } from './campos'
import type { CampoMarca, CampoTexto, DatosSolicitud } from './tipos'

const RUTA_PLANTILLA = `${import.meta.env.BASE_URL}plantillas/sin-seguro.pdf`
const TINTA = rgb(0.05, 0.08, 0.25)
const TAMANO_LETRA = 8

/** Convierte una "y" medida desde arriba a una "y" desde abajo (la que usa pdf-lib). */
function desdeAbajo(pagina: PDFPage, yDesdeArriba: number): number {
  return pagina.getHeight() - yDesdeArriba
}

async function cargarPlantilla(): Promise<ArrayBuffer> {
  const respuesta = await fetch(RUTA_PLANTILLA)
  if (!respuesta.ok) {
    throw new Error(`No se encontró la plantilla (HTTP ${respuesta.status}). ¿Está en public/plantillas/sin-seguro.pdf?`)
  }
  return respuesta.arrayBuffer()
}

/** Escribe un texto centrado verticalmente dentro de su casilla. */
function dibujarTexto(pagina: PDFPage, campo: CampoTexto, texto: string, fuente: PDFFont): void {
  const lineaBase = campo.y + campo.alto / 2 + 2.6
  pagina.drawText(texto.toUpperCase(), {
    x: campo.x + 3,
    y: desdeAbajo(pagina, lineaBase),
    size: TAMANO_LETRA,
    font: fuente,
    color: TINTA,
  })
}

/** Dibuja una "X" centrada (horizontal y verticalmente) en el cuadradito. */
function dibujarMarca(pagina: PDFPage, campo: CampoMarca, fuente: PDFFont): void {
  const tamano = campo.lado * 0.9
  const anchoX = fuente.widthOfTextAtSize('X', tamano)

  const centroX = campo.x + campo.lado / 2
  const centroY = campo.y + campo.lado / 2 // desde arriba

  pagina.drawText('X', {
    x: centroX - anchoX / 2,
    y: desdeAbajo(pagina, centroY + tamano * 0.36),
    size: tamano,
    font: fuente,
    color: TINTA,
  })
}

/** Genera el PDF llenado con los datos de la solicitud. */
export async function generarPdf(datos: DatosSolicitud): Promise<Uint8Array> {
  const pdf = await PDFDocument.load(await cargarPlantilla())
  const fuente = await pdf.embedFont(StandardFonts.Helvetica)
  const fuenteNegrita = await pdf.embedFont(StandardFonts.HelveticaBold)
  const paginas = pdf.getPages()

  for (const campo of CAMPOS_PAGINA_1) {
    const pagina = paginas[campo.pagina - 1]
    if (!pagina) continue 

    const valor = datos[campo.clave].trim()
    if (!valor) continue

    switch (campo.tipo) {
      case 'texto':
        dibujarTexto(pagina, campo, valor, fuente)
        break
      case 'marca':
        if (valor === campo.valor) dibujarMarca(pagina, campo, fuenteNegrita)
        break
    }
  }

  return pdf.save()
}