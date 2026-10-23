import { ESTADOS_CIVILES } from '../../datos/opciones'
import { CampoCasilla } from '../CampoCasilla'
import { CampoEntrada } from '../CampoEntrada'
import { CampoSeleccion } from '../CampoSeleccion'
import type { PropsSeccion } from './tipos'

export function SeccionFiador({ datos, onCambio }: PropsSeccion) {
  return (
    <fieldset className="seccion">
      <legend>K. Fiador</legend>
      <CampoCasilla
        etiqueta="La operación tiene fiador"
        marcado={datos.tieneFiador}
        onCambio={(marcado) => onCambio('tieneFiador', marcado)}
      />

      {datos.tieneFiador && (
        <div className="grilla">
          <CampoEntrada
            etiqueta="Nombre / razón social"
            valor={datos.fiaNombre}
            onCambio={(valor) => onCambio('fiaNombre', valor)}
            requerido
            columnas={2}
          />
          <CampoEntrada
            etiqueta="DNI / CE / DIP / RUC"
            valor={datos.fiaDoc}
            onCambio={(valor) => onCambio('fiaDoc', valor)}
            requerido
          />
          <CampoSeleccion
            etiqueta="Estado civil"
            valor={datos.fiaEstadoCivil}
            opciones={ESTADOS_CIVILES}
            onCambio={(valor) => onCambio('fiaEstadoCivil', valor)}
          />
          <CampoEntrada
            etiqueta="Dirección del domicilio"
            valor={datos.fiaDireccion}
            onCambio={(valor) => onCambio('fiaDireccion', valor)}
            columnas={3}
          />
          <CampoEntrada
            etiqueta="Teléfonos"
            tipo="tel"
            valor={datos.fiaTelefono}
            onCambio={(valor) => onCambio('fiaTelefono', valor)}
          />
          <CampoEntrada
            etiqueta="Centro de trabajo"
            valor={datos.fiaCentro}
            onCambio={(valor) => onCambio('fiaCentro', valor)}
          />
          <CampoEntrada
            etiqueta="Dirección del centro laboral"
            valor={datos.fiaDirLaboral}
            onCambio={(valor) => onCambio('fiaDirLaboral', valor)}
            columnas={2}
          />
          <CampoEntrada
            etiqueta="Teléfonos (trabajo)"
            tipo="tel"
            valor={datos.fiaTelLaboral}
            onCambio={(valor) => onCambio('fiaTelLaboral', valor)}
          />
          <CampoEntrada
            etiqueta="Fecha de ingreso"
            tipo="date"
            valor={datos.fiaFechaIngreso}
            onCambio={(valor) => onCambio('fiaFechaIngreso', valor)}
          />
          <CampoEntrada
            etiqueta="Cargo que ocupa"
            valor={datos.fiaCargo}
            onCambio={(valor) => onCambio('fiaCargo', valor)}
          />
          <CampoEntrada
            etiqueta="Ingreso mensual"
            valor={datos.fiaIngreso}
            onCambio={(valor) => onCambio('fiaIngreso', valor)}
            modoTeclado="decimal"
          />
          <CampoEntrada
            etiqueta="Otros ingresos"
            valor={datos.fiaOtrosIngresos}
            onCambio={(valor) => onCambio('fiaOtrosIngresos', valor)}
            modoTeclado="decimal"
          />
          <CampoEntrada
            etiqueta="Patrimonio"
            valor={datos.fiaPatrimonio}
            onCambio={(valor) => onCambio('fiaPatrimonio', valor)}
            modoTeclado="decimal"
          />
        </div>
      )}
    </fieldset>
  )
}
