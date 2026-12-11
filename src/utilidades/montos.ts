export function leerMonto(texto: string): number | null {
  const limpio = texto.replace(/S\/\.?|US\$|\$|\s|,/gi, '')
  if (!limpio) return null
  const numero = Number(limpio)
  return Number.isFinite(numero) ? numero : null
}

export function formatearMonto(numero: number): string {
  return numero.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}
