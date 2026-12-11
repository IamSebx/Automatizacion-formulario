import { CAMPOS_SIN_SEGURO } from './campos'
import { CAMPOS_CON_SEGURO } from './conSeguro/campos'
import type { Campo, Formato } from './tipos'

interface DefinicionFormato {
  nombre: string
  archivo: string
  campos: Campo[]
}

export const FORMATOS: Record<Formato, DefinicionFormato> = {
  SIN_SEGURO: { nombre: 'sin seguro', archivo: 'FORMATO-GENERAL-SINSEGURO.pdf', campos: CAMPOS_SIN_SEGURO },
  CON_SEGURO: { nombre: 'con seguro', archivo: 'FORMATO-GENERAL-CONSEGURO.pdf', campos: CAMPOS_CON_SEGURO },
}
