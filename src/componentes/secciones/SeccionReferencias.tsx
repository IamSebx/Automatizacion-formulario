import { CampoEntrada } from '../CampoEntrada'
import { SeccionOpcional } from '../SeccionOpcional'
import type { PropsSeccion } from './tipos'

export function SeccionReferencias({ datos, onCambio }: PropsSeccion) {
  return (
    <SeccionOpcional
      titulo="G. Referencias"
      etiquetaCasilla="El cliente tiene referencias"
      activa={datos.tieneReferencias}
      onCambiarActiva={(activa) => onCambio('tieneReferencias', activa)}
    >
      <div className="grilla">
        <CampoEntrada
          etiqueta="Referencia personal (nombre y apellidos)"
          valor={datos.refPerNombre}
          onCambio={(valor) => onCambio('refPerNombre', valor)}
          columnas={2}
        />
        <CampoEntrada
          etiqueta="Teléfono 1"
          tipo="tel"
          valor={datos.refPerTel1}
          onCambio={(valor) => onCambio('refPerTel1', valor)}
        />
        <CampoEntrada
          etiqueta="Teléfono 2"
          tipo="tel"
          valor={datos.refPerTel2}
          onCambio={(valor) => onCambio('refPerTel2', valor)}
        />
        <CampoEntrada
          etiqueta="Referencia comercial (razón social)"
          valor={datos.refComNombre}
          onCambio={(valor) => onCambio('refComNombre', valor)}
          columnas={2}
        />
        <CampoEntrada
          etiqueta="Teléfono 1"
          tipo="tel"
          valor={datos.refComTel1}
          onCambio={(valor) => onCambio('refComTel1', valor)}
        />
        <CampoEntrada
          etiqueta="Teléfono 2"
          tipo="tel"
          valor={datos.refComTel2}
          onCambio={(valor) => onCambio('refComTel2', valor)}
        />
      </div>
    </SeccionOpcional>
  )
}
