import { CampoEntrada } from '../CampoEntrada'
import type { PropsSeccion } from './tipos'

export function SeccionPatrimonio({ datos, onCambio }: PropsSeccion) {
  return (
    <fieldset className="seccion">
      <legend>F. Información patrimonial</legend>
      <div className="grilla">
        <CampoEntrada
          etiqueta="Inmueble (dirección)"
          valor={datos.patInmuebleDir}
          onCambio={(valor) => onCambio('patInmuebleDir', valor)}
          columnas={3}
        />
        <CampoEntrada
          etiqueta="Valor del inmueble (S/)"
          valor={datos.patInmueble}
          onCambio={(valor) => onCambio('patInmueble', valor)}
          modoTeclado="decimal"
        />
        <CampoEntrada
          etiqueta="Depósitos (detalle)"
          valor={datos.patDepositosDesc}
          onCambio={(valor) => onCambio('patDepositosDesc', valor)}
          columnas={3}
        />
        <CampoEntrada
          etiqueta="Valor de depósitos (S/)"
          valor={datos.patDepositos}
          onCambio={(valor) => onCambio('patDepositos', valor)}
          modoTeclado="decimal"
        />
        <CampoEntrada
          etiqueta="Otros (detalle)"
          valor={datos.patOtrosDesc}
          onCambio={(valor) => onCambio('patOtrosDesc', valor)}
          columnas={3}
        />
        <CampoEntrada
          etiqueta="Valor de otros (S/)"
          valor={datos.patOtros}
          onCambio={(valor) => onCambio('patOtros', valor)}
          modoTeclado="decimal"
        />
      </div>
    </fieldset>
  )
}
