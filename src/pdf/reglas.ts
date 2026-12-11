import { completarDatos } from '../datos/completarDatos'
import { SEGUROS_CON_DEVOLUCION } from '../datos/opciones'
import { formatearMonto, leerMonto } from '../utilidades/montos'
import { claveDeuda, FILAS_DEUDA, TIPOS_DEUDA, type FilaDeuda, type TipoDeuda } from './deudas'
import type { Campo, ClaveBooleana, DatosDerivados, DatosPdf, DatosSolicitud } from './tipos'

const MESES = [
  'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
]

const SECCIONES_OPCIONALES = [
  { activa: 'tieneConyuge', prefijo: 'cy' },
  { activa: 'tieneFiador', prefijo: 'fia' },
  { activa: 'tienePatrimonio', prefijo: 'pat' },
  { activa: 'tieneReferencias', prefijo: 'ref' },
] as const satisfies readonly { activa: ClaveBooleana; prefijo: string }[]

export function campoOculto(campo: Campo, datos: DatosPdf): boolean {
  if (campo.soloSi && !datos[campo.soloSi]) return true
  if (campo.tipo === 'fijo' || campo.tipo === 'imagen') return false
  return SECCIONES_OPCIONALES.some(({ activa, prefijo }) => !datos[activa] && campo.clave.startsWith(prefijo))
}

const CLAVES_MULTIPLES: ReadonlySet<string> = new Set(['tipoOperacion'])

export function separarMultiple(valor: string): string[] {
  return valor
    .split(',')
    .map((parte) => parte.trim())
    .filter(Boolean)
}

export function marcaCoincide(clave: string, valorCampo: string, valorDato: string): boolean {
  return CLAVES_MULTIPLES.has(clave) ? separarMultiple(valorDato).includes(valorCampo) : valorDato === valorCampo
}

export function formatearFecha(iso: string): string {
  const partes = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso)
  return partes ? `${partes[3]}/${partes[2]}/${partes[1]}` : iso
}

function fechaEnPalabras(iso: string): { dia: string; mes: string; anio: string } {
  const partes = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso)
  if (!partes) return { dia: '', mes: '', anio: '' }
  const [, anio = '', mes = '', dia = ''] = partes
  return { dia, mes: MESES[Number(mes) - 1] ?? '', anio: anio.slice(2) }
}

function montoEnSoles(datos: DatosSolicitud, tipo: TipoDeuda, fila: FilaDeuda): number | null {
  const escrito = leerMonto(datos[claveDeuda(tipo, fila, 'DeudaSoles')])
  if (escrito !== null) return escrito
  const usd = leerMonto(datos[claveDeuda(tipo, fila, 'DeudaUsd')])
  const tc = leerMonto(datos[claveDeuda(tipo, fila, 'Tc')])
  return usd !== null && tc !== null ? usd * tc : null
}

export function solesSugeridos(datos: DatosSolicitud, tipo: TipoDeuda, fila: FilaDeuda): string {
  const usd = leerMonto(datos[claveDeuda(tipo, fila, 'DeudaUsd')])
  const tc = leerMonto(datos[claveDeuda(tipo, fila, 'Tc')])
  return usd !== null && tc !== null ? formatearMonto(usd * tc) : ''
}

function sumar(valores: (number | null)[]): number | null {
  const presentes = valores.filter((valor): valor is number => valor !== null)
  return presentes.length > 0 ? presentes.reduce((total, valor) => total + valor, 0) : null
}

export function calcularTotalesDeuda(datos: DatosSolicitud) {
  const totalDe = (tipo: TipoDeuda) => sumar(FILAS_DEUDA.map((fila) => montoEnSoles(datos, tipo, fila)))
  const prestamos = totalDe('Pre')
  const tarjetas = totalDe('Tar')
  const comoTexto = (valor: number | null) => (valor === null ? '' : formatearMonto(valor))

  return {
    prestamos: comoTexto(prestamos),
    tarjetas: comoTexto(tarjetas),
    total: comoTexto(sumar([prestamos, tarjetas])),
  }
}

function unir(...partes: string[]): string {
  return partes.map((parte) => parte.trim()).filter(Boolean).join(' ')
}

function calcularDerivados(datos: DatosSolicitud): DatosDerivados {
  const dpto = datos.domDpto.trim() ? `DPTO. ${datos.domDpto}` : ''
  const direccion = unir(datos.domVia, datos.domNumero, dpto)
  const domicilioCompleto = [direccion, datos.domDistrito.trim()].filter(Boolean).join(', ')
  const suscrito = fechaEnPalabras(datos.evalFecha)
  const totales = calcularTotalesDeuda(datos)
  const meses = plazoEnMeses(datos)

  return {
    titularNombreCompleto: unir(datos.nombre1, datos.nombre2, datos.apPaterno, datos.apMaterno),
    cyNombreCompleto: unir(datos.cyNombre1, datos.cyNombre2, datos.cyApPaterno, datos.cyApMaterno),
    titularNombres: unir(datos.nombre1, datos.nombre2),
    cyNombres: unir(datos.cyNombre1, datos.cyNombre2),
    esMancomunado: datos.tieneConyuge && esSeguroMancomunado(datos),
    importePrestamo: datos.evalMonto || datos.montoAprobado || datos.montoSolicitado,
    plazoMeses: meses === null ? '' : `${meses} meses`,
    tipoPrestamo: 'Convenio',
    domicilioCompleto,
    cyDomicilioCompleto: domicilioCompleto,
    suscritoDia: suscrito.dia,
    suscritoMes: suscrito.mes,
    suscritoAnio: suscrito.anio,
    subFecha: formatearFecha(datos.evalFecha),
    subTotalPre: totales.prestamos,
    subTotalTar: totales.tarjetas,
    subTotal: totales.total,
    localidadFecha: [datos.localidad.trim(), formatearFecha(datos.evalFecha)].filter(Boolean).join(', '),
    asesorEtiqueta: datos.asesorNombre.trim() ? 'Asesor' : '',
    asesorCodigoTexto: datos.asesorCodigo.trim() ? `Código ${datos.asesorCodigo.trim()}` : '',
    supervisoraCodigoTexto: datos.supervisoraCodigo.trim() ? `Código ${datos.supervisoraCodigo.trim()}` : '',
  }
}

export function calcularSugerencias(datos: DatosSolicitud) {
  const plazo = datos.plazo === 'OTRO' ? datos.plazoOtro : datos.plazo
  const gracia = { '': '', '1': '1 mes', '2': '2 meses', OTRO: datos.graciaOtro }[datos.gracia]

  return {
    evalMonto: datos.montoAprobado || datos.montoSolicitado,
    evalTasa: datos.tasa ? `${datos.tasa}%` : '',
    evalPlazo: plazo,
    evalGracia: gracia,
  }
}

export function prepararDatos(datosRecibidos: DatosSolicitud): DatosPdf {
  const datos = completarDatos(datosRecibidos)
  const sugerido = calcularSugerencias(datos)
  const solesCompletados = Object.fromEntries(
    TIPOS_DEUDA.flatMap((tipo) =>
      FILAS_DEUDA.map((fila) => {
        const clave = claveDeuda(tipo, fila, 'DeudaSoles')
        return [clave, datos[clave] || solesSugeridos(datos, tipo, fila)]
      }),
    ),
  )

  return {
    ...datos,
    ...calcularDerivados(datos),
    ...solesCompletados,
    plazoOtro: datos.plazo === 'OTRO' ? datos.plazoOtro : '',
    graciaOtro: datos.gracia === 'OTRO' ? datos.graciaOtro : '',
    envioDireccion: datos.envioFisico === 'AFILIAR' ? datos.envioDireccion : '',
    saludMesGestacion: datos.saludEmbarazo === 'SI' || datos.cySaludEmbarazo === 'SI' ? datos.saludMesGestacion : '',
    saludCigarros: datos.saludFuma === 'SI' ? datos.saludCigarros : '',
    cySaludCigarros: datos.cySaludFuma === 'SI' ? datos.cySaludCigarros : '',
    saludActividad: datos.saludRiesgo === 'SI' || datos.cySaludRiesgo === 'SI' ? datos.saludActividad : '',
    saludActividadTipo: datos.saludRiesgo === 'SI' || datos.cySaludRiesgo === 'SI' ? datos.saludActividadTipo : '',
    evalMonto: datos.evalMonto || sugerido.evalMonto,
    evalTasa: datos.evalTasa || sugerido.evalTasa,
    evalPlazo: datos.evalPlazo || sugerido.evalPlazo,
    evalGracia: datos.evalGracia || sugerido.evalGracia,
  }
}

export function plazoEnMeses(datos: DatosSolicitud): number | null {
  const texto = datos.plazo === 'OTRO' ? datos.plazoOtro : datos.plazo
  const meses = Number.parseInt(texto, 10)
  return Number.isFinite(meses) ? meses : null
}

export function permiteSeguroConDevolucion(datos: DatosSolicitud): boolean {
  const meses = plazoEnMeses(datos)
  return meses !== null && meses >= 24
}

export function esSeguroMancomunado(datos: DatosSolicitud): boolean {
  return datos.tipoSeguro === 'MANCOMUNADO_CONVENCIONAL' || datos.tipoSeguro === 'MANCOMUNADO_DEVOLUCION'
}

export function validarSolicitud(datos: DatosSolicitud): string | null {
  if (separarMultiple(datos.tipoOperacion).length === 0) {
    return 'Marca al menos un tipo de operación en la sección A.'
  }
  const cuenta = datos.evalCuenta.trim()
  if (cuenta && cuenta.length !== 18 && cuenta.length !== 20) {
    return `La cuenta asociada debe tener 18 o 20 dígitos (tiene ${cuenta.length}).`
  }
  if (datos.formato !== 'CON_SEGURO') return null
  if (esSeguroMancomunado(datos) && !datos.tieneConyuge) {
    return 'El seguro mancomunado incluye al cónyuge. Marca "El cliente tiene cónyuge" en la sección E y completa sus datos.'
  }
  if (SEGUROS_CON_DEVOLUCION.includes(datos.tipoSeguro) && !permiteSeguroConDevolucion(datos)) {
    return 'El seguro con devolución solo aplica a préstamos de 24 meses o más. Cambia el plazo o el tipo de seguro.'
  }
  return null
}
