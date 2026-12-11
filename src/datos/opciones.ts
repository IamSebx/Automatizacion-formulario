import type { Opcion } from '../componentes/CampoSeleccion'
import type { MonedaDeuda } from '../pdf/deudas'
import type {
  Afiliacion,
  CondicionLaboral,
  EntregaCronograma,
  EstadoCivil,
  Formato,
  NivelEducacion,
  OpcionPagoAnticipado,
  PeriodoGracia,
  Plazo,
  Sexo,
  SiNo,
  TipoDocumento,
  TipoOperacion,
  TipoActividadRiesgo,
  TipoSeguro,
  TipoVivienda,
} from '../pdf/tipos'

export const TIPOS_OPERACION: readonly Opcion<TipoOperacion>[] = [
  { valor: '', etiqueta: 'Seleccionar…' },
  { valor: 'NUEVO', etiqueta: 'Nuevo' },
  { valor: 'SUBROGADO', etiqueta: 'Subrogado' },
  { valor: 'RENOVADO', etiqueta: 'Renovado' },
  { valor: 'OTROS', etiqueta: 'Otros' },
]

export const PLAZOS: readonly Opcion<Plazo>[] = [
  { valor: '', etiqueta: 'Seleccionar…' },
  { valor: '12', etiqueta: '12 meses' },
  { valor: '24', etiqueta: '24 meses' },
  { valor: '36', etiqueta: '36 meses' },
  { valor: '48', etiqueta: '48 meses' },
  { valor: '60', etiqueta: '60 meses' },
  { valor: '72', etiqueta: '72 meses' },
  { valor: 'OTRO', etiqueta: 'Otro' },
]

export const PERIODOS_GRACIA: readonly Opcion<PeriodoGracia>[] = [
  { valor: '', etiqueta: 'Sin periodo de gracia' },
  { valor: '1', etiqueta: '1 mes' },
  { valor: '2', etiqueta: '2 meses' },
  { valor: 'OTRO', etiqueta: 'Otro' },
]

export const SEXOS: readonly Opcion<Sexo>[] = [
  { valor: '', etiqueta: 'Seleccionar…' },
  { valor: 'F', etiqueta: 'Femenino' },
  { valor: 'M', etiqueta: 'Masculino' },
]

export const TIPOS_ACTIVIDAD_RIESGO: readonly Opcion<TipoActividadRiesgo>[] = [
  { valor: '', etiqueta: 'Seleccionar…' },
  { valor: 'AFICIONADO', etiqueta: 'Aficionado' },
  { valor: 'PROFESIONAL', etiqueta: 'Profesional' },
]

export const TIPOS_DOCUMENTO: readonly Opcion<TipoDocumento>[] = [
  { valor: 'DNI', etiqueta: 'DNI' },
  { valor: 'CE', etiqueta: 'Carné de extranjería' },
  { valor: 'DIP', etiqueta: 'DIP' },
]

export const NIVELES_EDUCACION: readonly Opcion<NivelEducacion>[] = [
  { valor: '', etiqueta: 'Seleccionar…' },
  { valor: 'SECUNDARIA', etiqueta: 'Secundaria' },
  { valor: 'TECNICA', etiqueta: 'Técnica' },
  { valor: 'SUPERIOR', etiqueta: 'Superior' },
  { valor: 'UNIVERSITARIA', etiqueta: 'Universitaria' },
]

export const ESTADOS_CIVILES: readonly Opcion<EstadoCivil>[] = [
  { valor: '', etiqueta: 'Seleccionar…' },
  { valor: 'SOLTERO', etiqueta: 'Soltero(a)' },
  { valor: 'CASADO', etiqueta: 'Casado(a)' },
  { valor: 'VIUDO', etiqueta: 'Viudo(a)' },
  { valor: 'DIVORCIADO', etiqueta: 'Divorciado(a)' },
]

export const TIPOS_VIVIENDA: readonly Opcion<TipoVivienda>[] = [
  { valor: '', etiqueta: 'Seleccionar…' },
  { valor: 'PROPIA', etiqueta: 'Propia' },
  { valor: 'FINANCIADA', etiqueta: 'Financiada (pagándola)' },
  { valor: 'ALQUILADA', etiqueta: 'Alquilada' },
  { valor: 'FAMILIAR', etiqueta: 'Familiar' },
]

export const CONDICIONES_LABORALES: readonly Opcion<CondicionLaboral>[] = [
  { valor: '', etiqueta: 'Seleccionar…' },
  { valor: 'DEPENDIENTE', etiqueta: 'Dependiente' },
  { valor: 'PROF_INDEPENDIENTE', etiqueta: 'Profesional independiente' },
  { valor: 'INDEP_NEGOCIO', etiqueta: 'Independiente con negocio' },
  { valor: 'RENTISTA', etiqueta: 'Rentista' },
  { valor: 'OTROS', etiqueta: 'Otros' },
]

export const ENTREGAS_CRONOGRAMA: readonly Opcion<EntregaCronograma>[] = [
  { valor: 'CORREO', etiqueta: 'Correo electrónico' },
  { valor: 'OFICINA', etiqueta: 'Oficina asignada' },
]

export const OPCIONES_AFILIACION: readonly Opcion<Afiliacion>[] = [
  { valor: '', etiqueta: 'No marcar' },
  { valor: 'AFILIAR', etiqueta: 'Afiliar / Enviar' },
  { valor: 'DESAFILIAR', etiqueta: 'Desafiliar / No enviar' },
]

export const OPCIONES_SI_NO: readonly Opcion<SiNo>[] = [
  { valor: 'SI', etiqueta: 'Sí' },
  { valor: 'NO', etiqueta: 'No' },
  { valor: '', etiqueta: 'No marcar' },
]

export const MONEDAS_DEUDA: readonly Opcion<MonedaDeuda>[] = [
  { valor: '', etiqueta: '—' },
  { valor: 'PEN', etiqueta: 'S/' },
  { valor: 'USD', etiqueta: 'US$' },
]

export const OPCIONES_PAGO_ANTICIPADO: readonly Opcion<OpcionPagoAnticipado>[] = [
  { valor: '', etiqueta: 'Seleccionar…' },
  { valor: 'CUOTA', etiqueta: 'Reducción del monto de la cuota' },
  { valor: 'PLAZO', etiqueta: 'Reducción del plazo de la deuda' },
]

export const OPCIONES_FORMATO: readonly Opcion<Formato>[] = [
  { valor: 'SIN_SEGURO', etiqueta: 'Sin seguro' },
  { valor: 'CON_SEGURO', etiqueta: 'Con seguro de desgravamen' },
]

export const TIPOS_SEGURO: readonly Opcion<TipoSeguro>[] = [
  { valor: '', etiqueta: 'Seleccionar…' },
  { valor: 'INDIVIDUAL_CONVENCIONAL', etiqueta: 'Individual convencional' },
  { valor: 'MANCOMUNADO_CONVENCIONAL', etiqueta: 'Mancomunado convencional' },
  { valor: 'POLIZA_ENDOSADA', etiqueta: 'Póliza endosada' },
  { valor: 'INDIVIDUAL_DEVOLUCION', etiqueta: 'Individual con devolución' },
  { valor: 'MANCOMUNADO_DEVOLUCION', etiqueta: 'Mancomunado con devolución' },
]

export const SEGUROS_CON_DEVOLUCION: readonly TipoSeguro[] = ['INDIVIDUAL_DEVOLUCION', 'MANCOMUNADO_DEVOLUCION']
