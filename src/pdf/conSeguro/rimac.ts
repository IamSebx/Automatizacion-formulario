import { enPagina, soloSi } from '../ayudantesCampos'
import { claveSalud, PREGUNTAS_SALUD, type PersonaSalud, type PreguntaSalud } from '../salud'
import type { Campo } from '../tipos'

const p7 = enPagina(7)
const p9 = enPagina(9)
const p10 = enPagina(10)
const p11 = enPagina(11)

const BAJADA_CONYUGE = 68

function datosPersona(
  y: number,
  claves: {
    apPaterno: 'apPaterno' | 'cyApPaterno'
    apMaterno: 'apMaterno' | 'cyApMaterno'
    nombres: 'titularNombres' | 'cyNombres'
    tipoDoc: 'tipoDoc' | 'cyTipoDoc'
    numDoc: 'numDoc' | 'cyNumDoc'
    ocupacion: 'profesion' | 'cyProfesion'
    sexo: 'sexo' | 'cySexo'
    nacionalidad: 'nacionalidad' | 'cyNacionalidad'
    fechaNac: 'fechaNac' | 'cyFechaNac'
    telefono: 'celular' | 'cyTelefono'
    talla: 'saludTalla' | 'cySaludTalla'
    peso: 'saludPeso' | 'cySaludPeso'
  },
): Campo[] {
  return [
    p9.caja(claves.apPaterno, 123, y, 96, 13),
    p9.caja(claves.apMaterno, 284, y, 93, 13),
    p9.caja(claves.nombres, 411, y, 124, 13),
    p9.marca(claves.tipoDoc, 'DNI', 81.7, y + 18.2, 9.3),
    p9.marca(claves.tipoDoc, 'CE', 115, y + 18.2, 9.2),
    p9.marca(claves.tipoDoc, 'DIP', 115, y + 18.2, 9.2),
    p9.caja(claves.numDoc, 183, y + 16.5, 62, 12),
    p9.caja(claves.ocupacion, 287, y + 16.5, 78, 13),
    p9.marca(claves.sexo, 'M', 100.1, y + 34.4, 9.3),
    p9.marca(claves.sexo, 'F', 118.8, y + 34.4, 9.4),
    p9.caja(claves.nacionalidad, 182, y + 32.6, 66, 13),
    p9.celdas(claves.fechaNac, [323, 338, 362, 385], y + 32.6, 13, { tamano: 7.5, formato: 'fechaPartes' }),
    p9.caja(claves.telefono, 407, y + 32.6, 40, 13, { tamano: 7 }),
    p9.caja(claves.talla, 467.5, y + 32.6, 24, 13, { tamano: 7 }),
    p9.caja(claves.peso, 515, y + 32.6, 20.5, 13, { tamano: 7 }),
  ]
}

const FILA_SALUD: Record<PreguntaSalud, number> = {
  Enfermedad: 364.8,
  Defecto: 432.4,
  OtraEnfermedad: 452.2,
  Padres: 471,
  Embarazo: 505.1,
  Fuma: 521.8,
  Alcohol: 545.4,
  Riesgo: 566.3,
}

const COLUMNA_SALUD: Record<PersonaSalud, { si: number; no: number }> = {
  titular: { si: 406.8, no: 434.9 },
  conyuge: { si: 482.4, no: 510.5 },
}

function respuestasSalud(persona: PersonaSalud): Campo[] {
  const { si, no } = COLUMNA_SALUD[persona]
  return PREGUNTAS_SALUD.flatMap(({ id }) => [
    p9.marca(claveSalud(persona, id), 'SI', si, FILA_SALUD[id], 9.4),
    p9.marca(claveSalud(persona, id), 'NO', no, FILA_SALUD[id], 9.4),
  ])
}

export const LUGAR_Y_FECHA_SALUD: Campo[] = [p7.caja('localidadFecha', 106, 343.5, 300, 11)]

export const DECLARACION_PERSONAL: Campo[] = [
  ...datosPersona(156.6, {
    apPaterno: 'apPaterno',
    apMaterno: 'apMaterno',
    nombres: 'titularNombres',
    tipoDoc: 'tipoDoc',
    numDoc: 'numDoc',
    ocupacion: 'profesion',
    sexo: 'sexo',
    nacionalidad: 'nacionalidad',
    fechaNac: 'fechaNac',
    telefono: 'celular',
    talla: 'saludTalla',
    peso: 'saludPeso',
  }),
  p9.caja('labGiro', 469, 173.1, 66, 13),
  ...soloSi(
    'esMancomunado',
    datosPersona(156.6 + BAJADA_CONYUGE, {
      apPaterno: 'cyApPaterno',
      apMaterno: 'cyApMaterno',
      nombres: 'cyNombres',
      tipoDoc: 'cyTipoDoc',
      numDoc: 'cyNumDoc',
      ocupacion: 'cyProfesion',
      sexo: 'cySexo',
      nacionalidad: 'cyNacionalidad',
      fechaNac: 'cyFechaNac',
      telefono: 'cyTelefono',
    talla: 'cySaludTalla',
    peso: 'cySaludPeso',
    }),
  ),
  p9.caja('importePrestamo', 138, 293, 81, 13),
  p9.caja('plazoMeses', 247, 293, 58, 13),
  p9.caja('evalOficina', 337, 293, 69, 13),
  p9.caja('asesorNombre', 454, 293, 81, 13),
  p9.caja('tipoPrestamo', 126, 309.2, 93, 13),
  p9.fijo(284, 311.2, 9.4),
  p9.marca('tipoSeguro', 'INDIVIDUAL_CONVENCIONAL', 212, 326.2, 10.4),
  p9.marca('tipoSeguro', 'MANCOMUNADO_CONVENCIONAL', 212, 326.2, 10.4),
  p9.marca('tipoSeguro', 'INDIVIDUAL_DEVOLUCION', 325.6, 325.2, 10.6),
  p9.marca('tipoSeguro', 'MANCOMUNADO_DEVOLUCION', 325.6, 325.2, 10.6),
  ...respuestasSalud('titular'),
  ...soloSi('esMancomunado', respuestasSalud('conyuge')),
  p9.linea('saludMesGestacion', 244.4, 272.2, 513.4, { centrar: true }),
  p9.caja('saludCigarros', 397.7, 534.6, 18, 9.4, { tamano: 7, centrar: true }),
  p9.caja('cySaludCigarros', 473.8, 534.6, 18, 9.4, { tamano: 7, centrar: true }),
  p9.linea('saludActividad', 103.7, 227.5, 588.2),
  p9.marca('saludActividadTipo', 'AFICIONADO', 275.5, 579.2, 8),
  p9.marca('saludActividadTipo', 'PROFESIONAL', 349.5, 579.2, 8),
  p9.linea('localidad', 90.4, 325.4, 699.3),
  p9.linea('evalFecha', 360.4, 534.6, 699.5, { formato: 'fecha' }),
]

export const ANEXO_C_ANTERIOR: Campo[] = [
  p10.caja('labCentro', 63, 139, 162, 10),
  p10.caja('titularNombreCompleto', 71, 223.5, 194, 11),
  p10.caja('numDoc', 349, 223.5, 52, 11),
  p10.caja('labCentro', 366, 253.5, 186, 11),
  p10.caja('labCentro', 384, 272, 111, 11),
  p10.caja('labCentro', 103, 396, 133, 11),
  p10.caja('labCentro', 240, 461.5, 121, 11),
  p10.caja('labCentro', 133, 547, 129, 11),
]

export const DECLARACIONES_DESGRAVAMEN: Campo[] = [
  p11.caja('titularNombreCompleto', 142, 545, 225, 13),
  p11.caja('numDoc', 124, 570, 150, 13),
  ...soloSi('esMancomunado', [
    p11.caja('cyNombreCompleto', 415, 545.5, 175, 12),
    p11.caja('cyNumDoc', 399, 570.5, 150, 12),
  ]),
]
