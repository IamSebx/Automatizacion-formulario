import { enOtraPagina, enPagina, soloSi } from '../ayudantesCampos'
import { CAMPOS_PAGINA_4 } from '../paginas/pagina4'
import { CAMPOS_PAGINA_5 } from '../paginas/pagina5'
import { CAMPOS_PAGINA_9 } from '../paginas/pagina9'
import { CAMPOS_PAGINA_10 } from '../paginas/subrogacion'
import type { Campo } from '../tipos'

const p6 = enPagina(6)
const p14 = enPagina(14)
const p15 = enPagina(15)

export const FIRMAS_CONTRATO: Campo[] = CAMPOS_PAGINA_4

export const HOJA_RESUMEN: Campo[] = CAMPOS_PAGINA_5

export const ENDOSO_SEGURO: Campo[] = [
  p6.caja('titularNombreCompleto', 87, 445.3, 320, 12, { tamano: 10 }),
  p6.caja('numDoc', 70, 465.8, 150, 12, { tamano: 10 }),
]

export const PAGARE: Campo[] = enOtraPagina(CAMPOS_PAGINA_9, 8)

export const SUBROGACION_1: Campo[] = enOtraPagina(CAMPOS_PAGINA_10, 13)

export const SUBROGACION_2: Campo[] = soloSi('tieneCompraDeuda', [
  p14.marca('subOpcionPago', 'CUOTA', 94.5, 198.6, 9.4),
  p14.marca('subOpcionPago', 'PLAZO', 94.5, 212.0, 9.4),
])

export const ANEXO_C: Campo[] = [
  p15.caja('labCentro', 56, 115.5, 268, 8.4),
  p15.caja('titularNombreCompleto', 183, 639.7, 283, 9.1),
  p15.caja('numDoc', 76, 655, 160, 9.1),
  p15.caja('labCentro', 159, 670.6, 307, 9.1),
  p15.caja('localidadFecha', 110, 686.2, 357, 9.1),
]
