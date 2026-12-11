import { enPagina } from '../ayudantesCampos'
import type { Campo } from '../tipos'

const { caja } = enPagina(6)

export const CAMPOS_PAGINA_6: Campo[] = [
  caja('titularNombreCompleto', 87.0, 500.4, 320, 12, { tamano: 10 }),
  caja('numDoc', 69.0, 518.8, 150, 12, { tamano: 10 }),
]
