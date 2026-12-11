import { enPagina } from '../ayudantesCampos'
import type { Campo } from '../tipos'

const { linea } = enPagina(9)

export const CAMPOS_PAGINA_9: Campo[] = [
  linea('titularNombreCompleto', 44.3, 235.0, 419.9, { tamano: 9 }),
  linea('numDoc', 235.0, 291.5, 419.9, { centrar: true, tamano: 9 }),
  linea('domicilioCompleto', 44.3, 291.5, 444.7, { tamano: 9 }),
]
