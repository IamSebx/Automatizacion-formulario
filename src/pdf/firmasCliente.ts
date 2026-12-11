import { enPagina } from './ayudantesCampos'
import type { Campo } from './tipos'

// Líneas de firma del cliente medidas sobre las plantillas (x inicial, x final, y de la línea).
// La firma se apoya sobre la línea y la huella va a su derecha, casi pegada.

const ANCHO_FIRMA = 100
const ALTO_FIRMA = 36
const ANCHO_HUELLA = 26
const ALTO_HUELLA = 32
const SEPARACION = 3

/** `escala` < 1 achica firma y huella donde hay poco espacio sobre la línea. */
function firmaYHuella(pagina: number, x1: number, x2: number, yLinea: number, escala = 1): Campo[] {
  const p = enPagina(pagina)
  const anchoFirma = ANCHO_FIRMA * escala
  const anchoHuella = ANCHO_HUELLA * escala
  const inicio = (x1 + x2) / 2 - (anchoFirma + SEPARACION + anchoHuella) / 2
  const xHuella = inicio + anchoFirma + SEPARACION
  return [
    p.imagen('firmaCliente', inicio, yLinea - ALTO_FIRMA * escala + 3, inicio + anchoFirma, yLinea + 3),
    p.imagen('huellaCliente', xHuella, yLinea - ALTO_HUELLA * escala - 1, xHuella + anchoHuella, yLinea - 1),
  ]
}

function soloFirma(pagina: number, x1: number, x2: number, yLinea: number): Campo {
  const inicio = (x1 + x2) / 2 - ANCHO_FIRMA / 2
  return enPagina(pagina).imagen('firmaCliente', inicio, yLinea - ALTO_FIRMA + 3, inicio + ANCHO_FIRMA, yLinea + 3)
}

export const FIRMAS_CLIENTE_SIN_SEGURO: Campo[] = [
  ...firmaYHuella(3, 107.6, 234.2, 177.4), // Registro de firmas · Titular 1
  ...firmaYHuella(4, 28.4, 283.4, 238.4), // Contrato · Firma del Cliente
  ...firmaYHuella(5, 28.3, 191.8, 431.1), // Hoja resumen · Firma(s) del cliente
  ...firmaYHuella(6, 46.0, 166.3, 473.0), // Sin seguro de desgravamen · Firma del Cliente
  ...firmaYHuella(7, 53.2, 186.0, 714.8), // Anexo C · Firma cliente
  ...firmaYHuella(8, 53.2, 186.0, 714.8), // Anexo C (copia) · Firma cliente
  ...firmaYHuella(9, 45.0, 292.0, 390.7), // Pagaré · Firma(s) del cliente
  ...firmaYHuella(11, 258.0, 359.7, 342.7), // Subrogación · Firma del cliente
]

export const FIRMAS_CLIENTE_CON_SEGURO: Campo[] = [
  ...firmaYHuella(3, 108.0, 235.8, 243.9), // Registro de firmas · Titular 1
  ...firmaYHuella(4, 28.4, 283.4, 238.4), // Contrato · Firma del Cliente
  ...firmaYHuella(5, 28.3, 191.8, 431.1), // Hoja resumen · Firma(s) del cliente
  ...firmaYHuella(6, 47.3, 184.0, 420.7), // Endoso del seguro · Firma
  ...firmaYHuella(7, 358.1, 541.4, 554.0), // Certificado · Asegurado / Titular 1
  ...firmaYHuella(8, 44.8, 292.0, 390.9), // Pagaré · Firma(s) del cliente
  ...firmaYHuella(9, 128.0, 326.3, 722.3, 0.5), // DPS Rimac · Firma del afiliado (poco espacio)
  ...firmaYHuella(10, 59.3, 186.7, 726.3), // Anexo C · Firma cliente
  ...firmaYHuella(11, 90.0, 208.0, 467.5), // Declaraciones · Asegurado 1
  soloFirma(12, 50.0, 190.0, 640.0), // Carta poder · firma sobre la línea punteada
  enPagina(12).imagen('huellaCliente', 458.0, 595.0, 515.0, 665.0), // Carta poder · recuadro de huella
  ...firmaYHuella(14, 264.3, 368.3, 314.3), // Subrogación · Firma del cliente
  ...firmaYHuella(15, 60.0, 260.0, 743.0, 0.75), // Anexo C · Firma del titular del préstamo
]
