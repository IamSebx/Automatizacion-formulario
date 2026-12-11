import { ENTREGAS_CRONOGRAMA, OPCIONES_AFILIACION } from '../../datos/opciones'
import { CampoEntrada } from '../CampoEntrada'
import { CampoSeleccion } from '../CampoSeleccion'
import type { PropsSeccion } from './tipos'

export function SeccionEnvio({ datos, onCambio }: PropsSeccion) {
  const correo = datos.email.trim()

  return (
    <fieldset className="seccion">
      <legend>H. Cronograma · I. Envío de información · J. Características especiales</legend>
      <div className="grilla">
        <CampoSeleccion
          etiqueta="H. Entrega del cronograma"
          valor={datos.cronograma}
          opciones={ENTREGAS_CRONOGRAMA}
          onCambio={(valor) => onCambio('cronograma', valor)}
        />
        <CampoSeleccion
          etiqueta="I. Envío electrónico"
          valor={datos.envioElectronico}
          opciones={OPCIONES_AFILIACION}
          onCambio={(valor) => onCambio('envioElectronico', valor)}
        />
        <CampoSeleccion
          etiqueta="I. Envío físico"
          valor={datos.envioFisico}
          opciones={OPCIONES_AFILIACION}
          onCambio={(valor) => onCambio('envioFisico', valor)}
        />
        {datos.envioFisico === 'AFILIAR' && (
          <CampoEntrada
            etiqueta="Dirección de envío físico"
            valor={datos.envioDireccion}
            onCambio={(valor) => onCambio('envioDireccion', valor)}
            requerido
            columnas={2}
          />
        )}
      </div>

      <p className="nota">
        Correo electrónico de envío:{' '}
        {correo ? <strong>{correo.toLowerCase()}</strong> : <span className="falta">falta ingresarlo en Datos personales</span>}{' '}
        (se copia del e-mail de la sección B).
      </p>
      <p className="nota">J. Características especiales: se marca “No” en todas las preguntas automáticamente.</p>
    </fieldset>
  )
}
