import type { ClaveDato, DatosSolicitud } from '../../pdf/tipos'

export type ActualizarDato = <K extends ClaveDato>(clave: K, valor: DatosSolicitud[K]) => void

export interface PropsSeccion {
  datos: DatosSolicitud
  onCambio: ActualizarDato
}
