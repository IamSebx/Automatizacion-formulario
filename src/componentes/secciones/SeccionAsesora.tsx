import { CampoEntrada } from '../CampoEntrada'
import type { PropsSeccion } from './tipos'

export function SeccionAsesora({ datos, onCambio }: PropsSeccion) {
  return (
    <fieldset className="seccion">
      <legend>Asesora y afiliación</legend>
      <p className="nota">
        RETAIL, FUVEX y Pago de haberes “NO” se marcan solos. Estos datos se recuerdan para el próximo cliente.
      </p>
      <div className="grilla">
        <CampoEntrada
          etiqueta="Fecha de afiliación"
          tipo="date"
          valor={datos.fechaAfiliacion}
          onCambio={(valor) => onCambio('fechaAfiliacion', valor)}
          requerido
        />
        <CampoEntrada
          etiqueta="Localidad (donde se suscribe)"
          valor={datos.localidad}
          onCambio={(valor) => onCambio('localidad', valor)}
          requerido
        />
        <CampoEntrada
          etiqueta="Código jefe de venta"
          valor={datos.codigoJefe}
          onCambio={(valor) => onCambio('codigoJefe', valor)}
          maxLongitud={8}
          ayuda="Máximo 8 caracteres (uno por casilla)"
        />
        <CampoEntrada
          etiqueta="Apellidos y nombres del jefe de ventas"
          valor={datos.jefeNombre}
          onCambio={(valor) => onCambio('jefeNombre', valor)}
          columnas={2}
        />
        <CampoEntrada
          etiqueta="Apellidos y nombres de la asesora"
          valor={datos.asesorNombre}
          onCambio={(valor) => onCambio('asesorNombre', valor)}
          columnas={2}
        />
      </div>
    </fieldset>
  )
}
