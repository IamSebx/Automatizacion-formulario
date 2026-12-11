import { CLAVES_DEUDA, type ClaveDeuda } from '../pdf/deudas'
import { RESPUESTAS_SALUD_POR_DEFECTO } from '../pdf/salud'
import type { DatosSolicitud } from '../pdf/tipos'

const DEUDAS_VACIAS = Object.fromEntries(CLAVES_DEUDA.map((clave) => [clave, ''])) as Record<ClaveDeuda, string>

export const DATOS_VACIOS: DatosSolicitud = {
  formato: 'SIN_SEGURO',
  tipoSeguro: '',
  ...DEUDAS_VACIAS,
  ...RESPUESTAS_SALUD_POR_DEFECTO,
  fechaAfiliacion: '', localidad: 'Trujillo', codigoJefe: '', jefeNombre: '', asesorNombre: '', tasa: '',
  asesorDni: '', asesorCodigo: '', incluirFirmas: true,
  supervisoraDni: '', supervisoraCodigo: '',
  clienteFirmaPath: '', clienteHuellaPath: '',

  tipoOperacion: '', montoSolicitado: '', montoAprobado: '',
  plazo: '', plazoOtro: '', gracia: '', graciaOtro: '', fechaPago: '', codigoCampana: '',

  tipoDoc: 'DNI', numDoc: '', fechaNac: '', sexo: '', nacionalidad: 'Peruana', ruc: '',
  apPaterno: '', apMaterno: '', nombre1: '', nombre2: '',
  educacion: '', estadoCivil: '', profesion: '', dependientes: '', email: '',

  vivienda: '', domVia: '', domNumero: '', domDpto: '', domUrb: '',
  domDistrito: '', domCodPostal: '', domDepartamento: '', domProvincia: '',
  domTiempo: '', telFijo: '', celular: '', domReferencia: '',

  labTipo: '', labCentro: '', labRuc: '', labGiro: '', labVia: '', labNumero: '',
  labDpto: '', labDistrito: '', labCodPostal: '', labDepartamento: '', labProvincia: '',
  labTelefono: '', labCargo: '', labFechaIngreso: '', labEmail: '',
  ingresoNeto: '', pctFijo: '', pctVariable: '', pctOtros: '',

  tieneConyuge: false,
  cyTipoDoc: 'DNI', cyNumDoc: '', cyFechaNac: '', cySexo: '', cyNacionalidad: 'Peruana',
  cyApPaterno: '', cyApMaterno: '', cyNombre1: '', cyNombre2: '',
  cyLabTipo: '', cyCentro: '', cyGiro: '', cyCargo: '', cyIngreso: '',
  cyProfesion: '', cyGrado: '', cyEmail: '', cyTelefono: '',

  tienePatrimonio: false,
  patInmuebleDir: '', patInmueble: '', patDepositosDesc: '', patDepositos: '', patOtrosDesc: '', patOtros: '',

  tieneReferencias: false,
  refPerNombre: '', refPerTel1: '', refPerTel2: '', refComNombre: '', refComTel1: '', refComTel2: '',

  cronograma: 'CORREO',
  envioFisico: '',
  envioDireccion: '',
  envioElectronico: 'AFILIAR',

  tieneFiador: false,
  fiaNombre: '', fiaDoc: '', fiaDireccion: '', fiaTelefono: '', fiaEstadoCivil: '',
  fiaCentro: '', fiaDirLaboral: '', fiaTelLaboral: '', fiaFechaIngreso: '',
  fiaCargo: '', fiaIngreso: '', fiaOtrosIngresos: '', fiaPatrimonio: '',

  evalAprobada: 'SI',
  evalFecha: '',
  evalOficina: '',
  evalTerritorio: 'NORTE',
  evalRegistro: '',
  evalCuenta: '',
  evalMonto: '',
  evalPctFinanciar: '100%',
  evalCuotaInicial: '',
  evalTasa: '',
  evalPlazo: '',
  evalGracia: '',

  saludTalla: '', saludPeso: '', cySaludTalla: '', cySaludPeso: '',
  saludMesGestacion: '', saludCigarros: '', cySaludCigarros: '', saludActividad: '', saludActividadTipo: '',

  tieneCompraDeuda: false,
  subAnexo: '',
  subOpcionPago: '',
}

export const DATOS_EJEMPLO: DatosSolicitud = {
  ...DATOS_VACIOS,
  tipoSeguro: 'MANCOMUNADO_CONVENCIONAL',
  fechaAfiliacion: '2026-10-22', codigoJefe: 'J0001', jefeNombre: 'Carlos Prueba Ejemplo',
  asesorNombre: 'María Demo Ficticia', tasa: '14.5',

  tipoOperacion: 'SUBROGADO', montoSolicitado: '15,000.00', plazo: '36', gracia: '1',
  fechaPago: '15 de cada mes', codigoCampana: 'CONV2026',

  tipoDoc: 'DNI', numDoc: '00000001', fechaNac: '1985-03-21', sexo: 'F', saludTalla: '1.60', saludPeso: '62',
  apPaterno: 'Quispe', apMaterno: 'Mamani', nombre1: 'Rosa', nombre2: 'Elena',
  educacion: 'UNIVERSITARIA', estadoCivil: 'CASADO', profesion: 'Docente',
  dependientes: '2', email: 'rosa.ejemplo@correo.com',

  vivienda: 'PROPIA', domVia: 'Av. Los Ejemplos', domNumero: '123', domUrb: 'Las Pruebas',
  domDistrito: 'Víctor Larco Herrera', domCodPostal: '13009', domDepartamento: 'La Libertad',
  domProvincia: 'Trujillo', domTiempo: '10 años', celular: '900 000 001',
  domReferencia: 'Frente al parque central',

  labTipo: 'DEPENDIENTE', labCentro: 'I.E. Demo', labRuc: '20000000001', labGiro: 'Educación',
  labVia: 'Jr. Ficticio', labNumero: '456', labDistrito: 'Trujillo', labDepartamento: 'La Libertad',
  labProvincia: 'Trujillo', labTelefono: '044 000000', labCargo: 'Profesora',
  labFechaIngreso: '2012-03-01', labEmail: 'rrhh@demo.edu.pe',
  ingresoNeto: 'S/ 4,500.00', pctFijo: '100',

  tieneConyuge: true,
  cyTipoDoc: 'DNI', cyNumDoc: '00000002', cyFechaNac: '1983-07-10', cySexo: 'M', cySaludTalla: '1.72', cySaludPeso: '78',
  cyApPaterno: 'Torres', cyApMaterno: 'Vega', cyNombre1: 'Luis', cyNombre2: 'Alberto',
  cyLabTipo: 'INDEP_NEGOCIO', cyCentro: 'Bodega Demo', cyGiro: 'Comercio', cyCargo: 'Dueño',
  cyIngreso: '3,000.00', cyProfesion: 'Técnico', cyGrado: 'Técnico',
  cyEmail: 'luis@correo.com', cyTelefono: '900 000 002',

  tienePatrimonio: true,
  patInmuebleDir: 'Av. Los Ejemplos 123, Víctor Larco', patInmueble: '250,000.00',
  patDepositosDesc: 'Ahorros', patDepositos: '8,000.00',

  tieneReferencias: true,
  refPerNombre: 'Ana Referencia Prueba', refPerTel1: '900 000 003',
  refComNombre: 'Comercial Demo SAC', refComTel1: '044 222222',

  tieneFiador: true,
  fiaNombre: 'Pedro Fiador Demo', fiaDoc: 'DNI 00000003', fiaDireccion: 'Calle Las Flores 789, Trujillo',
  fiaTelefono: '900 000 004', fiaEstadoCivil: 'SOLTERO', fiaCentro: 'Empresa Demo SAC',
  fiaDirLaboral: 'Av. Industrial 100, Trujillo', fiaTelLaboral: '044 333333', fiaFechaIngreso: '2015-06-01',
  fiaCargo: 'Supervisor', fiaIngreso: '5,000.00', fiaPatrimonio: '100,000.00',

  evalFecha: '2026-10-22', evalOficina: 'Trujillo Centro', evalRegistro: '123456',
  evalCuenta: '00110000000000000001',

  tieneCompraDeuda: true,
  subAnexo: '210',
  subOpcionPago: 'PLAZO',
  subPre1Entidad: 'Caja Demo', subPre1Moneda: 'PEN', subPre1Numero: '000123', subPre1DeudaSoles: '4,200.00',
  subPre2Entidad: 'Financiera Ejemplo', subPre2Moneda: 'USD', subPre2Numero: 'P-777', subPre2DeudaUsd: '500.00', subPre2Tc: '3.75',
  subTar1Entidad: 'Banco Ficticio', subTar1Moneda: 'PEN', subTar1Numero: '4557 **** **** 0001', subTar1DeudaSoles: '1,350.00',
}
