import { PDFDocument, PDFName, StandardFonts, rgb } from 'pdf-lib'
import type { PDFFont, PDFPage } from 'pdf-lib'
import { supabase } from '../servicios/supabase'
import { FORMATOS } from './formatos'
import { campoOculto, formatearFecha, prepararDatos } from './reglas'
import type { CampoCeldas, CampoMarca, CampoTexto, DatosSolicitud } from './tipos'

const TINTA = rgb(0.05, 0.08, 0.25)
const TAMANO_LETRA = 8
const TAMANO_MINIMO = 5
const MARGEN = 3

function desdeAbajo(pagina: PDFPage, yDesdeArriba: number): number {
  return pagina.getHeight() - yDesdeArriba
}

const plantillasEnMemoria = new Map<string, Promise<ArrayBuffer>>()

async function descargarDeSupabase(archivo: string, nombre: string): Promise<ArrayBuffer> {
  const { data, error } = await supabase!.storage.from('plantillas').download(archivo)
  if (error || !data) {
    throw new Error(`No se pudo descargar la plantilla del formato ${nombre} (${archivo}). ¿Está subida al bucket "plantillas"?`)
  }
  return data.arrayBuffer()
}

function cargarPlantilla(archivo: string, nombre: string): Promise<ArrayBuffer> {
  const guardada = plantillasEnMemoria.get(archivo)
  if (guardada) return guardada
  const descarga = (
    supabase
      ? descargarDeSupabase(archivo, nombre)
      : Promise.reject(new Error('Falta configurar Supabase en .env.local para descargar las plantillas.'))
  ).catch(
    (error: unknown) => {
      plantillasEnMemoria.delete(archivo)
      throw error
    },
  )
  plantillasEnMemoria.set(archivo, descarga)
  return descarga
}

function fechaEnDigitos(iso: string): string {
  return formatearFecha(iso).replaceAll('/', '')
}

function aplicarFormato(texto: string, formato: CampoTexto['formato']): string {
  switch (formato) {
    case 'fecha':
      return formatearFecha(texto)
    case 'minusculas':
      return texto.toLowerCase()
    default:
      return texto.toUpperCase()
  }
}

function tamanoQueEntra(texto: string, fuente: PDFFont, anchoDisponible: number, tamanoBase = TAMANO_LETRA): number {
  const ancho = fuente.widthOfTextAtSize(texto, tamanoBase)
  if (ancho <= anchoDisponible) return tamanoBase
  return Math.max(TAMANO_MINIMO, tamanoBase * (anchoDisponible / ancho))
}

function dibujarTexto(pagina: PDFPage, campo: CampoTexto, valor: string, fuente: PDFFont): void {
  const texto = aplicarFormato(valor, campo.formato)
  const tamano = tamanoQueEntra(texto, fuente, campo.ancho - MARGEN * 2, campo.tamano)
  const anchoTexto = fuente.widthOfTextAtSize(texto, tamano)

  const x = campo.centrar ? campo.x + (campo.ancho - anchoTexto) / 2 : campo.x + MARGEN
  const lineaBase = campo.y + campo.alto / 2 + tamano * 0.33

  pagina.drawText(texto, { x, y: desdeAbajo(pagina, lineaBase), size: tamano, font: fuente, color: TINTA })
}

function piezasPorCelda(valor: string, formato: CampoCeldas['formato']): string[] {
  switch (formato) {
    case 'fechaDigitos':
      return [...fechaEnDigitos(valor)]
    case 'fechaPartes':
      return formatearFecha(valor).split('/')
    default:
      return [...valor.toUpperCase()]
  }
}

function quitarAnotaciones(pdf: PDFDocument): void {
  for (const pagina of pdf.getPages()) {
    pagina.node.delete(PDFName.of('Annots'))
  }
}

function dibujarCeldas(pagina: PDFPage, campo: CampoCeldas, valor: string, fuente: PDFFont): void {
  const piezas = piezasPorCelda(valor, campo.formato)
  const tamano = campo.tamano ?? TAMANO_LETRA
  const lineaBase = campo.y + campo.alto / 2 + tamano * 0.33
  const cantidadCeldas = campo.bordes.length - 1

  piezas.slice(0, cantidadCeldas).forEach((pieza, i) => {
    const izquierda = campo.bordes[i]
    const derecha = campo.bordes[i + 1]
    if (izquierda === undefined || derecha === undefined) return
    const ancho = fuente.widthOfTextAtSize(pieza, tamano)
    pagina.drawText(pieza, {
      x: (izquierda + derecha) / 2 - ancho / 2,
      y: desdeAbajo(pagina, lineaBase),
      size: tamano,
      font: fuente,
      color: TINTA,
    })
  })
}

function dibujarX(pagina: PDFPage, x: number, y: number, lado: number, fuente: PDFFont): void {
  const tamano = lado * 0.9
  const anchoX = fuente.widthOfTextAtSize('X', tamano)
  const centroX = x + lado / 2
  const centroY = y + lado / 2

  pagina.drawText('X', {
    x: centroX - anchoX / 2,
    y: desdeAbajo(pagina, centroY + tamano * 0.36),
    size: tamano,
    font: fuente,
    color: TINTA,
  })
}

function debeMarcarse(campo: CampoMarca, valor: string): boolean {
  return campo.valor === undefined ? valor !== '' : valor === campo.valor
}

export async function generarPdf(datosOriginales: DatosSolicitud): Promise<Uint8Array> {
  const datos = prepararDatos(datosOriginales)
  const formato = FORMATOS[datos.formato] ?? FORMATOS.SIN_SEGURO
  const pdf = await PDFDocument.load((await cargarPlantilla(formato.archivo, formato.nombre)).slice(0))
  quitarAnotaciones(pdf)
  const fuente = await pdf.embedFont(StandardFonts.Helvetica)
  const fuenteNegrita = await pdf.embedFont(StandardFonts.HelveticaBold)
  const paginas = pdf.getPages()

  for (const campo of formato.campos) {
    const pagina = paginas[campo.pagina - 1]
    if (!pagina) continue

    if (campoOculto(campo, datos)) continue

    if (campo.tipo === 'fijo') {
      dibujarX(pagina, campo.x, campo.y, campo.lado, fuenteNegrita)
      continue
    }

    const valor = datos[campo.clave].trim()
    if (!valor) continue

    switch (campo.tipo) {
      case 'texto':
        dibujarTexto(pagina, campo, valor, fuente)
        break
      case 'celdas':
        dibujarCeldas(pagina, campo, valor, fuente)
        break
      case 'marca':
        if (debeMarcarse(campo, valor)) dibujarX(pagina, campo.x, campo.y, campo.lado, fuenteNegrita)
        break
    }
  }

  return pdf.save()
}
