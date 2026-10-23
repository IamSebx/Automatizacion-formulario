export type TipoDocumento = 'DNI' | 'CE' | 'DIP'

export type NivelEducacion = '' | 'SECUNDARIA' | 'TECNICA' | 'SUPERIOR' | 'UNIVERSITARIA'
export type EstadoCivil = '' | 'SOLTERO' | 'CASADO' | 'VIUDO' | 'DIVORCIADO'
export type TipoVivienda = '' | 'PROPIA' | 'FINANCIADA' | 'ALQUILADA' | 'FAMILIAR'
export type CondicionLaboral = '' | 'DEPENDIENTE' | 'PROF_INDEPENDIENTE' | 'INDEP_NEGOCIO' | 'RENTISTA' | 'OTROS'
export type TipoOperacion = '' | 'NUEVO' | 'SUBROGADO' | 'RENOVADO' | 'OTROS'
export type Plazo = '' | '12' | '24' | '36' | '48' | '60' | '72' | 'OTRO'
export type PeriodoGracia = '' | '1' | '2' | 'OTRO'
export type EntregaCronograma = 'OFICINA' | 'CORREO'
export type Afiliacion = '' | 'AFILIAR' | 'DESAFILIAR'
export type SiNo = '' | 'SI' | 'NO'

export interface DatosSolicitud {
  fechaAfiliacion: string
  codigoJefe: string
  jefeNombre: string
  asesorNombre: string
  tasa: string

  tipoOperacion: TipoOperacion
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

  patInmuebleDir: string
  patInmueble: string
  patDepositosDesc: string
  patDepositos: string
  patOtrosDesc: string
  patOtros: string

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
}

export interface DatosDerivados {
  titularNombreCompleto: string
  cyNombreCompleto: string
}

export type DatosPdf = DatosSolicitud & DatosDerivados

export type ClaveDato = keyof DatosSolicitud

export type ClaveTexto = {
  [K in keyof DatosPdf]: DatosPdf[K] extends string ? K : never
}[keyof DatosPdf]

interface CampoBase {
  pagina: number
  clave: ClaveTexto
  x: number
  y: number
}

export interface CampoTexto extends CampoBase {
  tipo: 'texto'
  ancho: number
  alto: number
  formato?: 'fecha' | 'minusculas'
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
  x: number
  y: number
  lado: number
}

export interface CampoMarca extends CampoBase {
  tipo: 'marca'
  valor?: string
  lado: number
}

export type Campo = CampoTexto | CampoMarca | CampoCeldas | CampoFijo
