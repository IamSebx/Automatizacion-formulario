import { enPagina, soloSi } from './ayudantesCampos'
import type { Campo } from './tipos'

// Posiciones medidas sobre los formatos firmados originales.
// · Sello de la supervisora: en todas las hojas que lo llevaban.
// · Firma del asesor + nombre, DNI, "ASESOR" y código: solo en "Firma del Funcionario" (página 3).
// · Sobre el sello de la supervisora en la página 3: su DNI y código (el nombre ya viene en el sello).

function bloqueFuncionario(pagina: number, x: number, yNombre: number, yDni: number): Campo[] {
  const p = enPagina(pagina)
  const yEtiqueta = yDni + 9
  return [
    p.caja('asesorNombre', x, yNombre, 160, 8, { tamano: 7 }),
    p.caja('asesorDni', x + 1, yDni, 80, 8, { tamano: 7 }),
    p.caja('asesorEtiqueta', x + 1, yEtiqueta, 60, 7, { tamano: 5.5 }),
    p.caja('asesorCodigoTexto', x + 1, yEtiqueta + 7, 90, 7, { tamano: 5.5 }),
  ]
}

function bloqueSupervisora(pagina: number, x: number, yDni: number): Campo[] {
  const p = enPagina(pagina)
  return [
    p.caja('supervisoraDni', x, yDni, 80, 8, { tamano: 7 }),
    p.caja('supervisoraCodigoTexto', x, yDni + 9, 90, 7, { tamano: 5.5 }),
  ]
}

export const FIRMAS_SIN_SEGURO: Campo[] = soloSi('incluirFirmas', [
  enPagina(1).imagen('selloSupervisora', 306.3, 33.9, 402.3, 75.5),
  enPagina(2).imagen('selloSupervisora', 374.6, 794.1, 464.6, 833.1),
  ...bloqueFuncionario(3, 29.2, 648.2, 658.2),
  enPagina(3).imagen('firmaAsesor', 33.9, 657.8, 121.9, 742.6),
  enPagina(3).imagen('selloSupervisora', 456.1, 679.7, 556.1, 723.0),
  ...bloqueSupervisora(3, 467, 658.2),
  enPagina(4).imagen('selloSupervisora', 344.4, 638.5, 442.4, 680.9),
  enPagina(5).imagen('selloSupervisora', 242.2, 555.9, 340.2, 598.3),
  enPagina(9).imagen('selloSupervisora', 243.1, 37.4, 341.1, 79.8),
  enPagina(10).imagen('selloSupervisora', 340.7, 768.2, 438.7, 810.6),
  enPagina(11).imagen('selloSupervisora', 354.6, 592.7, 452.6, 635.1),
])

export const FIRMAS_CON_SEGURO: Campo[] = soloSi('incluirFirmas', [
  enPagina(1).imagen('selloSupervisora', 267.8, 34.6, 369.8, 78.7),
  enPagina(2).imagen('selloSupervisora', 410.6, 785.1, 512.6, 829.2),
  ...bloqueFuncionario(3, 32.5, 666.8, 676.4),
  enPagina(3).imagen('firmaAsesor', 51.5, 676.3, 118.5, 740.9),
  enPagina(3).imagen('selloSupervisora', 458.5, 682.3, 560.5, 726.5),
  ...bloqueSupervisora(3, 469, 668.5),
  enPagina(4).imagen('selloSupervisora', 317.1, 658.0, 419.1, 702.2),
  enPagina(5).imagen('selloSupervisora', 234.7, 588.6, 336.7, 632.8),
  enPagina(6).imagen('selloSupervisora', 246.3, 522.4, 348.3, 566.5),
  enPagina(7).imagen('selloSupervisora', 250.8, 698.6, 352.8, 742.7),
  enPagina(8).imagen('selloSupervisora', 243.7, 22.4, 345.7, 66.6),
  enPagina(9).imagen('selloSupervisora', 277.0, 762.6, 379.0, 806.8),
  enPagina(11).imagen('selloSupervisora', 317.3, 674.8, 419.3, 718.9),
  enPagina(13).imagen('selloSupervisora', 319.8, 774.4, 421.8, 818.6),
  enPagina(14).imagen('selloSupervisora', 257.9, 586.0, 359.9, 630.2),
])
