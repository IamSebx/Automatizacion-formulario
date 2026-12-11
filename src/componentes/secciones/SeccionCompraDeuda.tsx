import { OPCIONES_PAGO_ANTICIPADO } from '../../datos/opciones'
import { calcularTotalesDeuda } from '../../pdf/reglas'
import { CampoEntrada } from '../CampoEntrada'
import { CampoSeleccion } from '../CampoSeleccion'
import { SeccionOpcional } from '../SeccionOpcional'
import { TablaDeuda } from './TablaDeuda'
import type { PropsSeccion } from './tipos'

export function SeccionCompraDeuda({ datos, onCambio }: PropsSeccion) {
  const totales = calcularTotalesDeuda(datos)

  return (
    <SeccionOpcional
      titulo="Compra de deuda (subrogación) · págs. 10 y 11"
      etiquetaCasilla="Se realiza compra de deuda"
      activa={datos.tieneCompraDeuda}
      onCambiarActiva={(activa) => onCambio('tieneCompraDeuda', activa)}
    >
      <p className="nota">
        Nombre, documento, domicilio, teléfonos y correo se toman de las secciones anteriores. Si la deuda es en
        dólares, escribe el monto y el tipo de cambio: la deuda en soles se calcula sola (en gris).
      </p>

      <TablaDeuda
        datos={datos}
        onCambio={onCambio}
        tipo="Pre"
        titulo="Préstamos"
        etiquetaNumero="N° de préstamo"
        total={totales.prestamos}
      />
      <TablaDeuda
        datos={datos}
        onCambio={onCambio}
        tipo="Tar"
        titulo="Tarjetas de crédito"
        etiquetaNumero="N° de tarjeta"
        total={totales.tarjetas}
      />
      <p className="total-general">
        Total deuda a subrogar: <strong>{totales.total ? `S/ ${totales.total}` : '—'}</strong>
      </p>

      <div className="grilla">
        <CampoEntrada
          etiqueta="Anexo (teléfono de trabajo)"
          valor={datos.subAnexo}
          onCambio={(valor) => onCambio('subAnexo', valor)}
          modoTeclado="numeric"
        />
        <CampoSeleccion
          etiqueta="Pago anticipado: opción elegida"
          valor={datos.subOpcionPago}
          opciones={OPCIONES_PAGO_ANTICIPADO}
          onCambio={(valor) => onCambio('subOpcionPago', valor)}
          requerido
        />
      </div>
    </SeccionOpcional>
  )
}
