import { SEGUROS_CON_DEVOLUCION, TIPOS_SEGURO } from '../../datos/opciones'
import { permiteSeguroConDevolucion } from '../../pdf/reglas'
import { CampoSeleccion } from '../CampoSeleccion'
import type { PropsSeccion } from './tipos'

export function SeccionSeguro({ datos, onCambio }: PropsSeccion) {
  const conDevolucion = permiteSeguroConDevolucion(datos)
  const opciones = TIPOS_SEGURO.filter(
    (opcion) => conDevolucion || !SEGUROS_CON_DEVOLUCION.includes(opcion.valor) || opcion.valor === datos.tipoSeguro,
  )
  const invalido = SEGUROS_CON_DEVOLUCION.includes(datos.tipoSeguro) && !conDevolucion

  return (
    <fieldset className="seccion">
      <legend>B. Datos del seguro de desgravamen</legend>
      <div className="grilla">
        <CampoSeleccion
          etiqueta="Tipo de seguro"
          valor={datos.tipoSeguro}
          opciones={opciones}
          onCambio={(valor) => onCambio('tipoSeguro', valor)}
          requerido
        />
      </div>
      <p className={invalido ? 'nota falta' : 'nota'}>
        {invalido
          ? 'El seguro con devolución requiere un plazo de 24 meses o más.'
          : 'Las opciones "con devolución" aparecen solo si el plazo es de 24 meses o más.'}
      </p>
    </fieldset>
  )
}
