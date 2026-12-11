import { enPagina } from '../ayudantesCampos'
import type { Campo } from '../tipos'

function camposAnexoC(pagina: number): Campo[] {
  const { caja } = enPagina(pagina)
  const ALTO = 8.4

  return [
    caja('labCentro', 41.5, 104.0, 168, ALTO),
    caja('titularNombreCompleto', 55.9, 196.7, 203, ALTO),
    caja('numDoc', 348.5, 196.7, 55, ALTO),
    caja('labCentro', 385.7, 245.4, 116, ALTO),
    caja('labCentro', 92.0, 372.9, 134, ALTO),
    caja('labCentro', 236.3, 441.3, 129, ALTO),
    caja('labCentro', 127.5, 529.2, 134, ALTO),
  ]
}

export const CAMPOS_PAGINA_7 = camposAnexoC(7)
export const CAMPOS_PAGINA_8 = camposAnexoC(8)
