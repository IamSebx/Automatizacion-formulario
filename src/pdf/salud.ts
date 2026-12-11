export const PREGUNTAS_SALUD = [
  {
    id: 'Enfermedad',
    texto:
      '1. ¿Padece o ha padecido alguna enfermedad, recibe tratamiento médico, toma algún medicamento o está en estudios para diagnosticar alguna enfermedad?',
  },
  { id: 'Defecto', texto: '¿Tiene algún defecto físico congénito o adquirido?' },
  { id: 'OtraEnfermedad', texto: '2. ¿Ha padecido o padece cualquier otra enfermedad no mencionada?' },
  {
    id: 'Padres',
    texto:
      '3. ¿Alguno de sus padres padeció antes de los 60 años diabetes, enfermedad cardiovascular, cáncer, párkinson, esclerosis múltiple o riñón poliquístico?',
  },
  { id: 'Embarazo', texto: '4. ¿Se encuentra embarazada?' },
  { id: 'Fuma', texto: '5. ¿Fuma?' },
  { id: 'Alcohol', texto: '¿Consume bebidas alcohólicas diariamente?' },
  { id: 'Riesgo', texto: '6. ¿Realiza alguna actividad laboral o deportiva de riesgo?' },
] as const

export type PreguntaSalud = (typeof PREGUNTAS_SALUD)[number]['id']
export type PersonaSalud = 'titular' | 'conyuge'
export type ClaveSalud = `salud${PreguntaSalud}` | `cySalud${PreguntaSalud}`
export type RespuestaSalud = 'SI' | 'NO'

export function claveSalud(persona: PersonaSalud, pregunta: PreguntaSalud): ClaveSalud {
  return persona === 'titular' ? `salud${pregunta}` : `cySalud${pregunta}`
}

export const RESPUESTAS_SALUD_POR_DEFECTO = Object.fromEntries(
  PREGUNTAS_SALUD.flatMap(({ id }) => [
    [claveSalud('titular', id), 'NO'],
    [claveSalud('conyuge', id), 'NO'],
  ]),
) as Record<ClaveSalud, RespuestaSalud>
