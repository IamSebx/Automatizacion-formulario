import { OPCIONES_SI_NO } from '../../datos/opciones'
import { calcularSugerencias } from '../../pdf/reglas'
import { CampoEntrada } from '../CampoEntrada'
import { CampoSeleccion } from '../CampoSeleccion'
import type { PropsSeccion } from './tipos'

export function SeccionEvaluacion({ datos, onCambio }: PropsSeccion) {
  const sugerencias = calcularSugerencias(datos)

  return (
    <fieldset className="seccion">
      <legend>L. Evaluación Banco</legend>
      <p className="nota">
        Si dejas vacíos monto, tasa, plazo o gracia, se usan los datos de la sección A (se ven en gris). Oficina,
        territorio y registro se recuerdan para el próximo cliente.
      </p>
      <div className="grilla">
        <CampoSeleccion
          etiqueta="Solicitud aprobada"
          valor={datos.evalAprobada}
          opciones={OPCIONES_SI_NO}
          onCambio={(valor) => onCambio('evalAprobada', valor)}
        />
        <CampoEntrada
          etiqueta="Fecha"
          tipo="date"
          valor={datos.evalFecha}
          onCambio={(valor) => onCambio('evalFecha', valor)}
        />
        <CampoEntrada
          etiqueta="Oficina propietaria"
          valor={datos.evalOficina}
          onCambio={(valor) => onCambio('evalOficina', valor)}
        />
        <CampoEntrada
          etiqueta="Territorio"
          valor={datos.evalTerritorio}
          onCambio={(valor) => onCambio('evalTerritorio', valor)}
        />
        <CampoEntrada
          etiqueta="Registro func. (después de la P)"
          valor={datos.evalRegistro}
          onCambio={(valor) => onCambio('evalRegistro', valor)}
          maxLongitud={6}
          ayuda="6 caracteres, uno por casilla"
        />
        <CampoEntrada
          etiqueta="Cuenta asociada"
          valor={datos.evalCuenta}
          onCambio={(valor) => onCambio('evalCuenta', valor.replace(/\D/g, ''))}
          modoTeclado="numeric"
          maxLongitud={20}
          patron={'\\d{18}|\\d{20}'}
          ayuda="18 o 20 dígitos, uno por casilla"
          columnas={2}
        />
        <CampoEntrada
          etiqueta="Monto a financiar"
          valor={datos.evalMonto}
          onCambio={(valor) => onCambio('evalMonto', valor)}
          sugerencia={sugerencias.evalMonto}
          modoTeclado="decimal"
        />
        <CampoEntrada
          etiqueta="% a financiar"
          valor={datos.evalPctFinanciar}
          onCambio={(valor) => onCambio('evalPctFinanciar', valor)}
        />
        <CampoEntrada
          etiqueta="Monto cuota inicial"
          valor={datos.evalCuotaInicial}
          onCambio={(valor) => onCambio('evalCuotaInicial', valor)}
          modoTeclado="decimal"
        />
        <CampoEntrada
          etiqueta="Tasa de interés"
          valor={datos.evalTasa}
          onCambio={(valor) => onCambio('evalTasa', valor)}
          sugerencia={sugerencias.evalTasa}
        />
        <CampoEntrada
          etiqueta="Plazo (meses)"
          valor={datos.evalPlazo}
          onCambio={(valor) => onCambio('evalPlazo', valor)}
          sugerencia={sugerencias.evalPlazo}
          modoTeclado="numeric"
        />
        <CampoEntrada
          etiqueta="Periodo de gracia aprobado"
          valor={datos.evalGracia}
          onCambio={(valor) => onCambio('evalGracia', valor)}
          sugerencia={sugerencias.evalGracia}
        />
      </div>
    </fieldset>
  )
}
