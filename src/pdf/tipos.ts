import type { ClaveDeuda } from './deudas'
import type { ClaveSalud, RespuestaSalud } from './salud'

export type Formato = 'SIN_SEGURO' | 'CON_SEGURO'
export type TipoSeguro =
  | ''
  | 'INDIVIDUAL_CONVENCIONAL'
  | 'MANCOMUNADO_CONVENCIONAL'
  | 'POLIZA_ENDOSADA'
  | 'INDIVIDUAL_DEVOLUCION'
  | 'MANCOMUNADO_DEVOLUCION'

export type TipoDocumento = 'DNI' | 'CE' | 'DIP'
export type Sexo = '' | 'M' | 'F'

export type NivelEducacion = '' | 'SECUNDARIA' | 'TECNICA' | 'SUPERIOR' | 'UNIVERSITARIA'
export type EstadoCivil = '' | 'SOLTERO' | 'CASADO' | 'VIUDO' | 'DIVORCIADO'
export type TipoVivienda = '' | 'PROPIA' | 'FINANCIADA' | 'ALQUILADA' | 'FAMILIAR'
export type CondicionLaboral = '' | 'DEPENDIENTE' | 'PROF_INDEPENDIENTE' | 'INDEP_NEGOCIO' | 'RENTISTA' | 'OTROS'
export type TipoOperacion = 'NUEVO' | 'SUBROGADO' | 'RENOVADO' | 'OTROS'
export type Plazo = '' | '12' | '24' | '36' | '48' | '60' | '72' | 'OTRO'
export type PeriodoGracia = '' | '1' | '2' | 'OTRO'
export type EntregaCronograma = 'OFICINA' | 'CORREO'
export type Afiliacion = '' | 'AFILIAR' | 'DESAFILIAR'
export type SiNo = '' | 'SI' | 'NO'

export type OpcionPagoAnticipado = '' | 'CUOTA' | 'PLAZO'
export type TipoActividadRiesgo = '' | 'AFICIONADO' | 'PROFESIONAL'

export interface DatosSolicitud extends Record<ClaveDeuda, string>, Record<ClaveSalud, RespuestaSalud> {
  formato: Formato
  tipoSeguro: TipoSeguro

  fechaAfiliacion: string
  localidad: string
  codigoJefe: string
  jefeNombre: string
  asesorNombre: string
  asesorDni: string
  asesorCodigo: string
  incluirFirmas: boolean
  supervisoraDni: string
  supervisoraCodigo: string
  clienteFirmaPath: string
  clienteHuellaPath: string
  tasa: string

  /** Uno o varios TipoOperacion separados por coma, ej. "SUBROGADO,RENOVADO". */
  tipoOperacion: string
  montoSolicitado: string
  montoAprobado: string
  plazo: Plazo
  plazoOtro: string
  gracia: PeriodoGracia
  graciaOtro: string
  fechaPago: string
  codigoCampana: string

  tipoDoc: TipoDocumento
  numDoc: string
  fechaNac: string
  sexo: Sexo
  nacionalidad: string
  ruc: string
  apPaterno: string
  apMaterno: string
  nombre1: string
  nombre2: string
  educacion: NivelEducacion
  estadoCivil: EstadoCivil
  profesion: string
  dependientes: string
  email: string

  vivienda: TipoVivienda
  domVia: string
  domNumero: string
  domDpto: string
  domUrb: string
  domDistrito: string
  domCodPostal: string
  domDepartamento: string
  domProvincia: string
  domTiempo: string
  telFijo: string
  celular: string
  domReferencia: string

  labTipo: CondicionLaboral
  labCentro: string
  labRuc: string
  labGiro: string
  labVia: string
  labNumero: string
  labDpto: string
  labDistrito: string
  labCodPostal: string
  labDepartamento: string
  labProvincia: string
  labTelefono: string
  labCargo: string
  labFechaIngreso: string
  labEmail: string
  ingresoNeto: string
  pctFijo: string
  pctVariable: string
  pctOtros: string

  tieneConyuge: boolean
  cyTipoDoc: TipoDocumento
  cyNumDoc: string
  cyFechaNac: string
  cySexo: Sexo
  cyNacionalidad: string
  cyApPaterno: string
  cyApMaterno: string
  cyNombre1: string
  cyNombre2: string
  cyLabTipo: CondicionLaboral
  cyCentro: string
  cyGiro: string
  cyCargo: string
  cyIngreso: string
  cyProfesion: string
  cyGrado: string
  cyEmail: string
  cyTelefono: string

  tienePatrimonio: boolean
  patInmuebleDir: string
  patInmueble: string
  patDepositosDesc: string
  patDepositos: string
  patOtrosDesc: string
  patOtros: string

  tieneReferencias: boolean
  refPerNombre: string
  refPerTel1: string
  refPerTel2: string
  refComNombre: string
  refComTel1: string
  refComTel2: string

  cronograma: EntregaCronograma
  envioFisico: Afiliacion
  envioDireccion: string
  envioElectronico: Afiliacion

  tieneFiador: boolean
  fiaNombre: string
  fiaDoc: string
  fiaDireccion: string
  fiaTelefono: string
  fiaEstadoCivil: EstadoCivil
  fiaCentro: string
  fiaDirLaboral: string
  fiaTelLaboral: string
  fiaFechaIngreso: string
  fiaCargo: string
  fiaIngreso: string
  fiaOtrosIngresos: string
  fiaPatrimonio: string

  evalAprobada: SiNo
  evalFecha: string
  evalOficina: string
  evalTerritorio: string
  evalRegistro: string
  evalCuenta: string
  evalMonto: string
  evalPctFinanciar: string
  evalCuotaInicial: string
  evalTasa: string
  evalPlazo: string
  evalGracia: string

  saludTalla: string
  saludPeso: string
  cySaludTalla: string
  cySaludPeso: string
  saludMesGestacion: string
  saludCigarros: string
  cySaludCigarros: string
  saludActividad: string
  saludActividadTipo: TipoActividadRiesgo

  tieneCompraDeuda: boolean
  subAnexo: string
  subOpcionPago: OpcionPagoAnticipado
}

export interface DatosDerivados {
  titularNombreCompleto: string
  cyNombreCompleto: string
  titularNombres: string
  cyNombres: string
  esMancomunado: boolean
  importePrestamo: string
  plazoMeses: string
  tipoPrestamo: string
  domicilioCompleto: string
  cyDomicilioCompleto: string
  suscritoDia: string
  suscritoMes: string
  suscritoAnio: string
  subFecha: string
  subTotalPre: string
  subTotalTar: string
  subTotal: string
  localidadFecha: string
  asesorEtiqueta: string
  asesorCodigoTexto: string
  supervisoraCodigoTexto: string
}

export type DatosPdf = DatosSolicitud & DatosDerivados

export type ClaveDato = keyof DatosSolicitud

export type ClaveBooleana = {
  [K in keyof DatosPdf]: DatosPdf[K] extends boolean ? K : never
}[keyof DatosPdf]

export type ClaveTexto = {
  [K in keyof DatosPdf]: DatosPdf[K] extends string ? K : never
}[keyof DatosPdf]

interface CampoBase {
  pagina: number
  soloSi?: ClaveBooleana
  clave: ClaveTexto
  x: number
  y: number
}

export interface CampoTexto extends CampoBase {
  tipo: 'texto'
  ancho: number
  alto: number
  tamano?: number
  formato?: 'fecha' | 'minusculas' | 'original'
  centrar?: boolean
}

export interface CampoCeldas extends CampoBase {
  tipo: 'celdas'
  bordes: number[]
  alto: number
  tamano?: number
  formato?: 'fechaDigitos' | 'fechaPartes'
}

export interface CampoFijo {
  tipo: 'fijo'
  pagina: number
  soloSi?: ClaveBooleana
  x: number
  y: number
  lado: number
}

export interface CampoMarca extends CampoBase {
  tipo: 'marca'
  valor?: string
  lado: number
}

export type RecursoImagen = 'firmaAsesor' | 'selloSupervisora' | 'firmaCliente' | 'huellaCliente'

export type ImagenesFirma = Partial<Record<RecursoImagen, Uint8Array>>

export interface CampoImagen {
  tipo: 'imagen'
  pagina: number
  soloSi?: ClaveBooleana
  recurso: RecursoImagen
  x: number
  y: number
  ancho: number
  alto: number
}

export type Campo = CampoTexto | CampoMarca | CampoCeldas | CampoFijo | CampoImagen
