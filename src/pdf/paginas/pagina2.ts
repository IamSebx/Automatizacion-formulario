import { enPagina } from '../ayudantesCampos'
import type { Campo } from '../tipos'

const { caja, marca, fijo } = enPagina(2)

export const CAMPOS_PAGINA_2: Campo[] = [
  // ---------- F. Información patrimonial (filas entre y = 95.5 / 109.8 / 124.2 / 138.5) ----------
  caja('patInmuebleDir', 97, 95.5, 189, 14.3),
  caja('patInmueble', 309, 95.5, 124, 14.3),
  caja('patDepositosDesc', 64, 109.8, 222, 14.4),
  caja('patDepositos', 309, 109.8, 124, 14.4),
  caja('patOtrosDesc', 50, 124.2, 222, 14.3),
  caja('patOtros', 309, 124.2, 124, 14.3),

  // ---------- G. Referencias ----------
  caja('refPerNombre', 74.7, 189.0, 224.3, 13.3),
  caja('refPerTel1', 356.6, 189.0, 77.3, 13.3),
  caja('refPerTel2', 491.1, 189.0, 77.3, 13.3),
  caja('refComNombre', 74.7, 211.7, 224.3, 13.3),
  caja('refComTel1', 356.6, 211.7, 77.3, 13.3),
  caja('refComTel2', 491.1, 211.7, 77.3, 13.3),

  // ---------- H. Entrega del cronograma ----------
  marca('cronograma', 'OFICINA', 114.6, 285.4, 10.5),
  marca('cronograma', 'CORREO', 241.1, 285.4, 10.5),

  // ---------- I. Envío de información ----------
  marca('envioFisico', 'AFILIAR', 69.3, 350.5, 10.5),
  marca('envioFisico', 'DESAFILIAR', 152.2, 350.5, 10.5),
  marca('envioElectronico', 'AFILIAR', 356.0, 350.5, 10.5),
  marca('envioElectronico', 'DESAFILIAR', 438.2, 350.5, 10.5),
  caja('envioDireccion', 75.8, 377.0, 205.8, 13.3),
  caja('email', 384.1, 377.2, 184.1, 13.3, { formato: 'minusculas' }), // el mismo e-mail de la sección B

  // ---------- J. Características especiales (PEP): siempre "No" ----------
  fijo(178.2, 491.9, 10.5),
  fijo(343.3, 580.5, 10.5),
  fijo(250.3, 625.9, 10.5),
  fijo(409.0, 725.0, 10.5),
]
