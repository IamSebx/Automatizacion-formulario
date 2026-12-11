import { SeccionAsesora } from './secciones/SeccionAsesora'
import { SeccionCompraDeuda } from './secciones/SeccionCompraDeuda'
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
import { SeccionSalud } from './secciones/SeccionSalud'
import { SeccionSeguro } from './secciones/SeccionSeguro'
import type { ReactNode } from 'react'
import type { PropsSeccion } from './secciones/tipos'

export type { ActualizarDato } from './secciones/tipos'

interface PropsFormularioSolicitud extends PropsSeccion {
  despuesDeAsesora?: ReactNode
  alFinal?: ReactNode
}

export function FormularioSolicitud({ datos, onCambio, despuesDeAsesora, alFinal }: PropsFormularioSolicitud) {
  return (
    <>
      <SeccionAsesora datos={datos} onCambio={onCambio} />
      {despuesDeAsesora}
      <SeccionPrestamo datos={datos} onCambio={onCambio} />
      {datos.formato === 'CON_SEGURO' && <SeccionSeguro datos={datos} onCambio={onCambio} />}
      <SeccionPersonal datos={datos} onCambio={onCambio} />
      <SeccionDomicilio datos={datos} onCambio={onCambio} />
      <SeccionLaboral datos={datos} onCambio={onCambio} />
      <SeccionConyuge datos={datos} onCambio={onCambio} />
      {datos.formato === 'CON_SEGURO' && <SeccionSalud datos={datos} onCambio={onCambio} />}

      <SeccionPatrimonio datos={datos} onCambio={onCambio} />
      <SeccionReferencias datos={datos} onCambio={onCambio} />
      <SeccionEnvio datos={datos} onCambio={onCambio} />

      <SeccionFiador datos={datos} onCambio={onCambio} />
      <SeccionEvaluacion datos={datos} onCambio={onCambio} />

      <SeccionCompraDeuda datos={datos} onCambio={onCambio} />
      {alFinal}
    </>
  )
}
