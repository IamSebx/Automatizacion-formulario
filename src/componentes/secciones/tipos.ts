import type { ClaveDato, DatosSolicitud } from '../../pdf/tipos'

export type ActualizarDato = <K extends ClaveDato>(clave: K, valor: DatosSolicitud[K]) => void

/** Props que reciben todas las secciones del formulario. */
export interface PropsSeccion {
  datos: DatosSolicitud
  onCambio: ActualizarDato
}
