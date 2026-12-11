import { CONDICIONES_LABORALES } from '../../datos/opciones'
import { CampoEntrada } from '../CampoEntrada'
import { CampoSeleccion } from '../CampoSeleccion'
import type { PropsSeccion } from './tipos'

export function SeccionLaboral({ datos, onCambio }: PropsSeccion) {
  return (
    <fieldset className="seccion">
      <legend>D. Datos laborales</legend>
      <div className="grilla">
        <CampoSeleccion
          etiqueta="Condición"
          valor={datos.labTipo}
          opciones={CONDICIONES_LABORALES}
          onCambio={(valor) => onCambio('labTipo', valor)}
        />
        <CampoEntrada
          etiqueta="Centro de trabajo actual"
          ayuda="También se usa como institución en el Anexo C"
          valor={datos.labCentro}
          onCambio={(valor) => onCambio('labCentro', valor)}
          columnas={2}
        />
        <CampoEntrada
          etiqueta="R.U.C."
          valor={datos.labRuc}
          onCambio={(valor) => onCambio('labRuc', valor)}
          modoTeclado="numeric"
          maxLongitud={11}
          patron={'\\d{11}'}
          ayuda="El RUC tiene 11 dígitos"
        />
        <CampoEntrada
          etiqueta="Giro del negocio"
          valor={datos.labGiro}
          onCambio={(valor) => onCambio('labGiro', valor)}
        />
        <CampoEntrada
          etiqueta="Cargo"
          valor={datos.labCargo}
          onCambio={(valor) => onCambio('labCargo', valor)}
        />
        <CampoEntrada
          etiqueta="Fecha de ingreso"
          tipo="date"
          valor={datos.labFechaIngreso}
          onCambio={(valor) => onCambio('labFechaIngreso', valor)}
        />
        <CampoEntrada
          etiqueta="Teléfono"
          tipo="tel"
          valor={datos.labTelefono}
          onCambio={(valor) => onCambio('labTelefono', valor)}
        />
        <CampoEntrada
          etiqueta="Av. / Calle / Jr. / Psje."
          valor={datos.labVia}
          onCambio={(valor) => onCambio('labVia', valor)}
          columnas={2}
        />
        <CampoEntrada
          etiqueta="N° / Mz. / Lt."
          valor={datos.labNumero}
          onCambio={(valor) => onCambio('labNumero', valor)}
        />
        <CampoEntrada
          etiqueta="Dpto. / Int."
          valor={datos.labDpto}
          onCambio={(valor) => onCambio('labDpto', valor)}
        />
        <CampoEntrada
          etiqueta="Distrito"
          valor={datos.labDistrito}
          onCambio={(valor) => onCambio('labDistrito', valor)}
        />
        <CampoEntrada
          etiqueta="Provincia"
          valor={datos.labProvincia}
          onCambio={(valor) => onCambio('labProvincia', valor)}
        />
        <CampoEntrada
          etiqueta="Departamento"
          valor={datos.labDepartamento}
          onCambio={(valor) => onCambio('labDepartamento', valor)}
        />
        <CampoEntrada
          etiqueta="Cód. postal"
          valor={datos.labCodPostal}
          onCambio={(valor) => onCambio('labCodPostal', valor)}
          modoTeclado="numeric"
          maxLongitud={5}
        />
        <CampoEntrada
          etiqueta="E-mail laboral"
          tipo="email"
          valor={datos.labEmail}
          onCambio={(valor) => onCambio('labEmail', valor)}
          columnas={2}
        />
        <CampoEntrada
          etiqueta="Ingreso neto"
          valor={datos.ingresoNeto}
          onCambio={(valor) => onCambio('ingresoNeto', valor)}
          modoTeclado="decimal"
        />
        <CampoEntrada
          etiqueta="% Fijo"
          valor={datos.pctFijo}
          onCambio={(valor) => onCambio('pctFijo', valor)}
          modoTeclado="decimal"
          maxLongitud={5}
        />
        <CampoEntrada
          etiqueta="% Variable"
          valor={datos.pctVariable}
          onCambio={(valor) => onCambio('pctVariable', valor)}
          modoTeclado="decimal"
          maxLongitud={5}
        />
        <CampoEntrada
          etiqueta="% Otros (alquileres, etc.)"
          valor={datos.pctOtros}
          onCambio={(valor) => onCambio('pctOtros', valor)}
          modoTeclado="decimal"
          maxLongitud={5}
        />
      </div>
    </fieldset>
  )
}
