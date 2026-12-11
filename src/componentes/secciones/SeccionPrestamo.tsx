import { PERIODOS_GRACIA, PLAZOS, TIPOS_OPERACION } from '../../datos/opciones'
import { separarMultiple } from '../../pdf/reglas'
import type { TipoOperacion } from '../../pdf/tipos'
import { CampoCasillasMultiples } from '../CampoCasillasMultiples'
import { CampoEntrada } from '../CampoEntrada'
import { CampoSeleccion } from '../CampoSeleccion'
import type { PropsSeccion } from './tipos'

export function SeccionPrestamo({ datos, onCambio }: PropsSeccion) {
  return (
    <fieldset className="seccion">
      <legend>A. Datos del préstamo</legend>
      <div className="grilla">
        <CampoCasillasMultiples
          etiqueta="Tipo de operación (puedes marcar varios)"
          seleccionados={separarMultiple(datos.tipoOperacion) as TipoOperacion[]}
          opciones={TIPOS_OPERACION}
          onCambio={(seleccionados) => {
            const anteriores = separarMultiple(datos.tipoOperacion)
            onCambio('tipoOperacion', seleccionados.join(','))
            if (seleccionados.includes('SUBROGADO') && !anteriores.includes('SUBROGADO')) {
              onCambio('tieneCompraDeuda', true)
            }
          }}
          requerido
          columnas={2}
        />
        <CampoEntrada
          etiqueta="Monto solicitado (S/)"
          valor={datos.montoSolicitado}
          onCambio={(valor) => onCambio('montoSolicitado', valor)}
          modoTeclado="decimal"
          requerido
        />
        <CampoEntrada
          etiqueta="Monto aprobado (S/)"
          valor={datos.montoAprobado}
          onCambio={(valor) => onCambio('montoAprobado', valor)}
          modoTeclado="decimal"
        />
        <CampoEntrada
          etiqueta="Tasa (%)"
          valor={datos.tasa}
          onCambio={(valor) => onCambio('tasa', valor)}
          modoTeclado="decimal"
          maxLongitud={5}
        />
        <CampoSeleccion
          etiqueta="Plazo (incluye periodo de gracia)"
          valor={datos.plazo}
          opciones={PLAZOS}
          onCambio={(valor) => onCambio('plazo', valor)}
          requerido
        />
        {datos.plazo === 'OTRO' && (
          <CampoEntrada
            etiqueta="Plazo en meses"
            valor={datos.plazoOtro}
            onCambio={(valor) => onCambio('plazoOtro', valor)}
            modoTeclado="numeric"
            maxLongitud={3}
            requerido
          />
        )}
        <CampoSeleccion
          etiqueta="Periodo de gracia"
          valor={datos.gracia}
          opciones={PERIODOS_GRACIA}
          onCambio={(valor) => onCambio('gracia', valor)}
        />
        {datos.gracia === 'OTRO' && (
          <CampoEntrada
            etiqueta="Periodo de gracia (otro)"
            valor={datos.graciaOtro}
            onCambio={(valor) => onCambio('graciaOtro', valor)}
            requerido
          />
        )}
        <CampoEntrada
          etiqueta="Fecha de pago"
          valor={datos.fechaPago}
          onCambio={(valor) => onCambio('fechaPago', valor)}
        />
        <CampoEntrada
          etiqueta="Código de campaña"
          valor={datos.codigoCampana}
          onCambio={(valor) => onCambio('codigoCampana', valor)}
        />
      </div>
    </fieldset>
  )
}
