import { TIPOS_ACTIVIDAD_RIESGO } from '../../datos/opciones'
import { esSeguroMancomunado } from '../../pdf/reglas'
import { claveSalud, PREGUNTAS_SALUD, type PersonaSalud, type PreguntaSalud, type RespuestaSalud } from '../../pdf/salud'
import { CampoEntrada } from '../CampoEntrada'
import { CampoSeleccion } from '../CampoSeleccion'
import type { PropsSeccion } from './tipos'

const RESPUESTAS: { valor: RespuestaSalud; etiqueta: string }[] = [
  { valor: 'SI', etiqueta: 'Sí' },
  { valor: 'NO', etiqueta: 'No' },
]

export function SeccionSalud({ datos, onCambio }: PropsSeccion) {
  const incluyeConyuge = datos.tieneConyuge && esSeguroMancomunado(datos)
  const personas: PersonaSalud[] = incluyeConyuge ? ['titular', 'conyuge'] : ['titular']
  const respondioSi = (pregunta: PreguntaSalud) =>
    personas.some((persona) => datos[claveSalud(persona, pregunta)] === 'SI')
  const hayAfirmativas = PREGUNTAS_SALUD.some(({ id }) => respondioSi(id))
  const marcarTodoNo = () => {
    for (const persona of personas) {
      for (const { id } of PREGUNTAS_SALUD) onCambio(claveSalud(persona, id), 'NO')
    }
  }

  return (
    <fieldset className="seccion">
      <legend>Declaración personal de salud</legend>
      <div className="cabecera-salud">
        <p className="nota">
          Todas las respuestas vienen en "No". Cambia solo las que el cliente responda "Sí".
          {!incluyeConyuge && ' La columna del cónyuge aparece cuando el seguro es mancomunado.'}
        </p>
        <button type="button" className="boton-secundario" onClick={marcarTodoNo}>
          Marcar todo "No"
        </button>
      </div>
      <div className="grilla">
        <CampoEntrada
          etiqueta="Talla del titular (m)"
          valor={datos.saludTalla}
          onCambio={(valor) => onCambio('saludTalla', valor)}
          modoTeclado="decimal"
          maxLongitud={4}
          sugerencia="1.65"
        />
        <CampoEntrada
          etiqueta="Peso del titular (kg)"
          valor={datos.saludPeso}
          onCambio={(valor) => onCambio('saludPeso', valor)}
          modoTeclado="decimal"
          maxLongitud={5}
          sugerencia="68"
        />
        {incluyeConyuge && (
          <>
            <CampoEntrada
              etiqueta="Talla del cónyuge (m)"
              valor={datos.cySaludTalla}
              onCambio={(valor) => onCambio('cySaludTalla', valor)}
              modoTeclado="decimal"
              maxLongitud={4}
              sugerencia="1.70"
            />
            <CampoEntrada
              etiqueta="Peso del cónyuge (kg)"
              valor={datos.cySaludPeso}
              onCambio={(valor) => onCambio('cySaludPeso', valor)}
              modoTeclado="decimal"
              maxLongitud={5}
              sugerencia="75"
            />
          </>
        )}
      </div>

      <div className="tabla-deuda-contenedor">
        <table className="tabla-salud">
          <thead>
            <tr>
              <th scope="col">Pregunta</th>
              <th scope="col">Titular</th>
              {incluyeConyuge && <th scope="col">Cónyuge</th>}
            </tr>
          </thead>
          <tbody>
            {PREGUNTAS_SALUD.map(({ id, texto }) => (
              <tr key={id}>
                <th scope="row">{texto}</th>
                {personas.map((persona) => {
                  const clave = claveSalud(persona, id)
                  return (
                    <td key={persona}>
                      <div className="respuestas" role="radiogroup" aria-label={`${texto} (${persona === 'titular' ? 'titular' : 'cónyuge'})`}>
                        {RESPUESTAS.map(({ valor, etiqueta }) => (
                          <label key={valor}>
                            <input
                              type="radio"
                              name={clave}
                              checked={datos[clave] === valor}
                              onChange={() => onCambio(clave, valor)}
                            />
                            {etiqueta}
                          </label>
                        ))}
                      </div>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {(respondioSi('Embarazo') || respondioSi('Fuma') || respondioSi('Riesgo')) && (
        <div className="grilla">
          {respondioSi('Embarazo') && (
            <CampoEntrada
              etiqueta="Mes de gestación"
              valor={datos.saludMesGestacion}
              onCambio={(valor) => onCambio('saludMesGestacion', valor)}
              modoTeclado="numeric"
              maxLongitud={2}
            />
          )}
          {datos.saludFuma === 'SI' && (
            <CampoEntrada
              etiqueta="Cigarros al día (titular)"
              valor={datos.saludCigarros}
              onCambio={(valor) => onCambio('saludCigarros', valor)}
              modoTeclado="numeric"
              maxLongitud={3}
            />
          )}
          {incluyeConyuge && datos.cySaludFuma === 'SI' && (
            <CampoEntrada
              etiqueta="Cigarros al día (cónyuge)"
              valor={datos.cySaludCigarros}
              onCambio={(valor) => onCambio('cySaludCigarros', valor)}
              modoTeclado="numeric"
              maxLongitud={3}
            />
          )}
          {respondioSi('Riesgo') && (
            <>
              <CampoEntrada
                etiqueta="¿Cuál actividad de riesgo?"
                valor={datos.saludActividad}
                onCambio={(valor) => onCambio('saludActividad', valor)}
              />
              <CampoSeleccion
                etiqueta="La practica como"
                valor={datos.saludActividadTipo}
                opciones={TIPOS_ACTIVIDAD_RIESGO}
                onCambio={(valor) => onCambio('saludActividadTipo', valor)}
              />
            </>
          )}
        </div>
      )}

      {hayAfirmativas && (
        <p className="nota falta">
          Hay respuestas "Sí": el cliente debe completar a mano el cuadro "Detalle de las respuestas afirmativas" de la
          hoja.
        </p>
      )}
    </fieldset>
  )
}
