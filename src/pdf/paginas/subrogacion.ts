import { enPagina, soloSi } from '../ayudantesCampos'
import { claveDeuda, FILAS_DEUDA, type TipoDeuda } from '../deudas'
import type { Campo } from '../tipos'

const pagina10 = enPagina(10)

const COLUMNAS = {
  entidad: [57.2, 206.3],
  soles: [206.3, 238.7],
  dolares: [238.7, 270.7],
  numero: [270.7, 372.2],
  deudaUsd: [372.2, 462.6],
  tc: [462.6, 486.0],
  deudaSoles: [486.0, 576.7],
} as const

const FILAS: Record<TipoDeuda, readonly number[]> = {
  Pre: [431.3, 454.5, 477.0, 499.3, 521.6],
  Tar: [613.3, 635.6, 659.0, 681.5, 703.8],
}

function camposTabla(tipo: TipoDeuda): Campo[] {
  const { caja, marca } = pagina10

  return FILAS_DEUDA.flatMap((fila, i) => {
    const arriba = FILAS[tipo][i] ?? 0
    const alto = (FILAS[tipo][i + 1] ?? arriba) - arriba
    const celda = (clave: Parameters<typeof caja>[0], [x1, x2]: readonly [number, number], centrar = false) =>
      caja(clave, x1, arriba, x2 - x1, alto, { centrar })
    const cuadro = (valor: string, [x1, x2]: readonly [number, number]) =>
      marca(claveDeuda(tipo, fila, 'Moneda'), valor, (x1 + x2) / 2 - 5, arriba + (alto - 10) / 2)

    return [
      celda(claveDeuda(tipo, fila, 'Entidad'), COLUMNAS.entidad),
      cuadro('PEN', COLUMNAS.soles),
      cuadro('USD', COLUMNAS.dolares),
      celda(claveDeuda(tipo, fila, 'Numero'), COLUMNAS.numero),
      celda(claveDeuda(tipo, fila, 'DeudaUsd'), COLUMNAS.deudaUsd, true),
      celda(claveDeuda(tipo, fila, 'Tc'), COLUMNAS.tc, true),
      celda(claveDeuda(tipo, fila, 'DeudaSoles'), COLUMNAS.deudaSoles, true),
    ]
  })
}

export const CAMPOS_PAGINA_10: Campo[] = soloSi('tieneCompraDeuda', [
  pagina10.caja('titularNombreCompleto', 135.2, 164.2, 443.5, 21.6),
  pagina10.marca('tipoDoc', 'DNI', 179.9, 198.8),
  pagina10.marca('tipoDoc', 'CE', 224.4, 198.8),
  pagina10.caja('numDoc', 272.0, 185.8, 306.0, 36.0),
  pagina10.caja('domicilioCompleto', 135.2, 221.8, 443.5, 21.2),
  pagina10.caja('telFijo', 135.2, 243.0, 76.1, 26.5),
  pagina10.caja('labTelefono', 290.2, 243.0, 60.3, 26.5),
  pagina10.caja('subAnexo', 385.7, 243.0, 47.7, 26.5),
  pagina10.caja('celular', 524.0, 243.0, 54.7, 26.5),
  pagina10.caja('email', 135.2, 269.5, 250.5, 21.4, { formato: 'minusculas' }),
  pagina10.caja('subFecha', 433.4, 269.5, 145.3, 21.4),

  ...camposTabla('Pre'),
  pagina10.caja('subTotalPre', 486.0, 521.6, 90.7, 23.4, { centrar: true }),
  ...camposTabla('Tar'),
  pagina10.caja('subTotalTar', 486.0, 703.8, 90.7, 22.3, { centrar: true }),
  pagina10.caja('subTotal', 500.0, 726.1, 76.7, 23.4, { centrar: true }),
])

const pagina11 = enPagina(11)

export const CAMPOS_PAGINA_11: Campo[] = soloSi('tieneCompraDeuda', [
  pagina11.marca('subOpcionPago', 'CUOTA', 92.2, 229.7, 9.4),
  pagina11.marca('subOpcionPago', 'PLAZO', 92.2, 242.6, 9.4),
])
