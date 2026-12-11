export const TIPOS_DEUDA = ['Pre', 'Tar'] as const
export const FILAS_DEUDA = [1, 2, 3, 4] as const
export const COLUMNAS_DEUDA = ['Entidad', 'Moneda', 'Numero', 'DeudaUsd', 'Tc', 'DeudaSoles'] as const

export type TipoDeuda = (typeof TIPOS_DEUDA)[number]
export type FilaDeuda = (typeof FILAS_DEUDA)[number]
export type ColumnaDeuda = (typeof COLUMNAS_DEUDA)[number]

export type ClaveDeuda = `sub${TipoDeuda}${FilaDeuda}${ColumnaDeuda}`

export function claveDeuda(tipo: TipoDeuda, fila: FilaDeuda, columna: ColumnaDeuda): ClaveDeuda {
  return `sub${tipo}${fila}${columna}`
}

export const CLAVES_DEUDA: ClaveDeuda[] = TIPOS_DEUDA.flatMap((tipo) =>
  FILAS_DEUDA.flatMap((fila) => COLUMNAS_DEUDA.map((columna) => claveDeuda(tipo, fila, columna))),
)

export type MonedaDeuda = '' | 'PEN' | 'USD'
