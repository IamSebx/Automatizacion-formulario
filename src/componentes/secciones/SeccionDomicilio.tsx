import { TIPOS_VIVIENDA } from '../../datos/opciones'
import { CampoEntrada } from '../CampoEntrada'
import { CampoSeleccion } from '../CampoSeleccion'
import type { PropsSeccion } from './tipos'

export function SeccionDomicilio({ datos, onCambio }: PropsSeccion) {
  return (
    <fieldset className="seccion">
      <legend>C. Domicilio</legend>
      <div className="grilla">
        <CampoSeleccion
          etiqueta="Vivienda"
          valor={datos.vivienda}
          opciones={TIPOS_VIVIENDA}
          onCambio={(valor) => onCambio('vivienda', valor)}
        />
        <CampoEntrada
          etiqueta="Av. / Calle / Jr. / Psje."
          valor={datos.domVia}
          onCambio={(valor) => onCambio('domVia', valor)}
          columnas={2}
        />
        <CampoEntrada
          etiqueta="N° / Mz. / Lt."
          valor={datos.domNumero}
          onCambio={(valor) => onCambio('domNumero', valor)}
        />
        <CampoEntrada
          etiqueta="Dpto. / Int."
          valor={datos.domDpto}
          onCambio={(valor) => onCambio('domDpto', valor)}
        />
        <CampoEntrada
          etiqueta="Urbanización"
          valor={datos.domUrb}
          onCambio={(valor) => onCambio('domUrb', valor)}
        />
        <CampoEntrada
          etiqueta="Distrito"
          valor={datos.domDistrito}
          onCambio={(valor) => onCambio('domDistrito', valor)}
        />
        <CampoEntrada
          etiqueta="Provincia"
          valor={datos.domProvincia}
          onCambio={(valor) => onCambio('domProvincia', valor)}
        />
        <CampoEntrada
          etiqueta="Departamento"
          valor={datos.domDepartamento}
          onCambio={(valor) => onCambio('domDepartamento', valor)}
        />
        <CampoEntrada
          etiqueta="Cód. postal"
          valor={datos.domCodPostal}
          onCambio={(valor) => onCambio('domCodPostal', valor)}
          modoTeclado="numeric"
          maxLongitud={5}
        />
        <CampoEntrada
          etiqueta="Tiempo de residencia"
          valor={datos.domTiempo}
          onCambio={(valor) => onCambio('domTiempo', valor)}
        />
        <CampoEntrada
          etiqueta="Teléfono fijo"
          tipo="tel"
          valor={datos.telFijo}
          onCambio={(valor) => onCambio('telFijo', valor)}
        />
        <CampoEntrada
          etiqueta="Celular"
          tipo="tel"
          valor={datos.celular}
          onCambio={(valor) => onCambio('celular', valor)}
        />
        <CampoEntrada
          etiqueta="Referencia de domicilio"
          valor={datos.domReferencia}
          onCambio={(valor) => onCambio('domReferencia', valor)}
          columnas={3}
        />
      </div>
    </fieldset>
  )
}
