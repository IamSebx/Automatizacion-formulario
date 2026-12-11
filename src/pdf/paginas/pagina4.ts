import { enPagina } from '../ayudantesCampos'
import type { Campo } from '../tipos'

const { linea } = enPagina(4)

export const CAMPOS_PAGINA_4: Campo[] = [
  linea('suscritoDia', 77.0, 109.8, 137.9, { centrar: true, tamano: 10 }),
  linea('suscritoMes', 126.3, 159.1, 137.9, { centrar: true, formato: 'minusculas', tamano: 10 }),
  linea('suscritoAnio', 189.2, 211.1, 137.9, { centrar: true, tamano: 10 }),
  linea('localidad', 293.1, 419.5, 137.9, { tamano: 10 }),

  linea('titularNombreCompleto', 28.4, 240.0, 281.7, { tamano: 9 }),
  linea('numDoc', 240.0, 283.4, 281.7, { centrar: true, tamano: 9 }),
  linea('cyNombreCompleto', 311.9, 515.0, 281.7, { tamano: 9 }),
  linea('cyNumDoc', 515.0, 559.3, 281.7, { centrar: true, tamano: 9 }),

  linea('fiaNombre', 28.4, 222.0, 385.9, { tamano: 9 }),
  linea('fiaDoc', 222.0, 283.4, 385.9, { centrar: true, tamano: 9 }),
  linea('fiaDireccion', 28.4, 283.4, 416.4, { tamano: 9 }),
]
