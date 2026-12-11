import { enPagina } from '../ayudantesCampos'
import type { Campo } from '../tipos'

const { linea } = enPagina(5)

export const CAMPOS_PAGINA_5: Campo[] = [
  linea('titularNombreCompleto', 28.3, 145.0, 478.3),
  linea('numDoc', 145.0, 191.8, 478.3, { centrar: true }),
  linea('domicilioCompleto', 28.3, 191.8, 510.0),

  linea('cyNombreCompleto', 215.9, 333.0, 478.3),
  linea('cyNumDoc', 333.0, 379.4, 478.3, { centrar: true }),
  linea('cyDomicilioCompleto', 215.9, 379.4, 510.0),
]
