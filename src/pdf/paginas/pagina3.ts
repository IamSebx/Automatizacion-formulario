import { enPagina } from '../ayudantesCampos'
import type { Campo } from '../tipos'

const { caja, linea, marca, celdas } = enPagina(3)

export const CAMPOS_PAGINA_3: Campo[] = [
  // ---------- K. Registro de firmas: solo los nombres (la firma es a mano) ----------
  linea('titularNombreCompleto', 126.4, 298.8, 217.3),
  linea('cyNombreCompleto', 393.2, 565.6, 217.3),

  // ---------- Datos del fiador (solo si tieneFiador) ----------
  caja('fiaNombre', 154.3, 267.6, 144.5, 13.3),
  caja('fiaDoc', 384.8, 267.6, 183.6, 13.3),
  caja('fiaDireccion', 27.1, 305.6, 291.7, 13.3),
  caja('fiaTelefono', 322.4, 305.6, 87.6, 13.3),
  caja('fiaEstadoCivil', 494.1, 305.6, 74.2, 13.3),
  caja('fiaCentro', 27.1, 343.7, 157.7, 13.3),
  caja('fiaDirLaboral', 187.5, 343.7, 223.5, 13.3),
  caja('fiaTelLaboral', 413.7, 343.7, 154.6, 13.3),
  celdas('fiaFechaIngreso', [26.6, 47.4, 68.8, 103.1], 374.5, 13.0, { formato: 'fechaPartes' }),
  caja('fiaCargo', 106.3, 374.5, 111.6, 13.0),
  caja('fiaIngreso', 220.8, 374.5, 113.7, 13.0),
  caja('fiaOtrosIngresos', 337.6, 374.6, 114.2, 13.0),
  caja('fiaPatrimonio', 454.7, 374.5, 113.7, 13.0),

  // ---------- L. Evaluación Banco ----------
  // Los cuadraditos SI / NO miden 9.2 x 7.2: la X se centra en uno de 7.2
  marca('evalAprobada', 'SI', 109.6, 553.4, 7.2),
  marca('evalAprobada', 'NO', 148.1, 553.4, 7.2),
  celdas('evalFecha', [252.6, 273.4, 294.7, 329.0], 552.2, 13.3, { formato: 'fechaPartes' }),
  caja('evalOficina', 27.3, 587.7, 128.6, 13.0),
  caja('evalTerritorio', 158.7, 587.7, 87.3, 13.0),
  // La primera celda de "Registro func." ya trae impresa la "P"
  celdas('evalRegistro', [259.3, 271.0, 282.6, 294.2, 305.8, 317.4, 329.0], 587.7, 13.0),
  celdas(
    'evalCuenta',
    [332.8, 344.6, 356.4, 368.2, 380.0, 391.9, 403.7, 415.5, 427.3, 439.1, 450.9, 462.7, 474.5, 486.3, 498.1,
      509.9, 521.7, 533.5, 545.4, 557.2, 569.0],
    587.7,
    13.0,
  ),
  caja('evalMonto', 28.1, 621.7, 87.5, 13.0),
  caja('evalPctFinanciar', 118.6, 621.7, 87.0, 13.0),
  caja('evalCuotaInicial', 208.6, 621.7, 86.3, 13.0),
  caja('evalTasa', 297.8, 621.7, 82.0, 13.0),
  caja('evalPlazo', 382.2, 621.7, 83.4, 13.0),
  caja('evalGracia', 469.1, 621.7, 99.9, 13.0),
]
