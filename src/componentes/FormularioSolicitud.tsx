import { SeccionAsesora } from './secciones/SeccionAsesora'
import { SeccionConyuge } from './secciones/SeccionConyuge'
import { SeccionDomicilio } from './secciones/SeccionDomicilio'
import { SeccionEnvio } from './secciones/SeccionEnvio'
import { SeccionEvaluacion } from './secciones/SeccionEvaluacion'
import { SeccionFiador } from './secciones/SeccionFiador'
import { SeccionLaboral } from './secciones/SeccionLaboral'
import { SeccionPatrimonio } from './secciones/SeccionPatrimonio'
import { SeccionPersonal } from './secciones/SeccionPersonal'
import { SeccionPrestamo } from './secciones/SeccionPrestamo'
import { SeccionReferencias } from './secciones/SeccionReferencias'
import type { PropsSeccion } from './secciones/tipos'

export type { ActualizarDato } from './secciones/tipos'

export function FormularioSolicitud({ datos, onCambio }: PropsSeccion) {
  return (
    <>
      {/* Página 1 */}
      <SeccionAsesora datos={datos} onCambio={onCambio} />
      <SeccionPrestamo datos={datos} onCambio={onCambio} />
      <SeccionPersonal datos={datos} onCambio={onCambio} />
      <SeccionDomicilio datos={datos} onCambio={onCambio} />
      <SeccionLaboral datos={datos} onCambio={onCambio} />
      <SeccionConyuge datos={datos} onCambio={onCambio} />

      {/* Página 2 */}
      <SeccionPatrimonio datos={datos} onCambio={onCambio} />
      <SeccionReferencias datos={datos} onCambio={onCambio} />
      <SeccionEnvio datos={datos} onCambio={onCambio} />

      {/* Página 3 */}
      <SeccionFiador datos={datos} onCambio={onCambio} />
      <SeccionEvaluacion datos={datos} onCambio={onCambio} />
    </>
  )
}
