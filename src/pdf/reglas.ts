import { completarDatos } from '../datos/completarDatos'
import type { DatosDerivados, DatosPdf, DatosSolicitud } from './tipos'


export function formatearFecha(iso: string): string {
  const partes = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso)
  return partes ? `${partes[3]}/${partes[2]}/${partes[1]}` : iso
}

function unir(...partes: string[]): string {
  return partes.map((parte) => parte.trim()).filter(Boolean).join(' ')
}

function calcularDerivados(datos: DatosSolicitud): DatosDerivados {
  return {
    titularNombreCompleto: unir(datos.nombre1, datos.nombre2, datos.apPaterno, datos.apMaterno),
    cyNombreCompleto: unir(datos.cyNombre1, datos.cyNombre2, datos.cyApPaterno, datos.cyApMaterno),
  }
}


export function sugerenciasEvaluacion(datos: DatosSolicitud) {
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
  const sugerencias = sugerenciasEvaluacion(datos)

  return {
    ...datos,
    ...calcularDerivados(datos),

    plazoOtro: datos.plazo === 'OTRO' ? datos.plazoOtro : '',
    graciaOtro: datos.gracia === 'OTRO' ? datos.graciaOtro : '',
    envioDireccion: datos.envioFisico === 'AFILIAR' ? datos.envioDireccion : '',

    evalMonto: datos.evalMonto || sugerencias.evalMonto,
    evalTasa: datos.evalTasa || sugerencias.evalTasa,
    evalPlazo: datos.evalPlazo || sugerencias.evalPlazo,
    evalGracia: datos.evalGracia || sugerencias.evalGracia,
  }
}
