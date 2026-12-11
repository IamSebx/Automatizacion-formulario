import type { Opcion } from './CampoSeleccion'

interface PropsCampoCasillasMultiples<T extends string> {
  etiqueta: string
  seleccionados: readonly T[]
  opciones: readonly Opcion<T>[]
  onCambio: (seleccionados: T[]) => void
  requerido?: boolean
  columnas?: 1 | 2 | 3
}

export function CampoCasillasMultiples<T extends string>({
  etiqueta,
  seleccionados,
  opciones,
  onCambio,
  requerido = false,
  columnas = 1,
}: PropsCampoCasillasMultiples<T>) {
  function alternar(valor: T, marcado: boolean) {
    const conjunto = new Set(seleccionados)
    if (marcado) conjunto.add(valor)
    else conjunto.delete(valor)
    onCambio(opciones.map((opcion) => opcion.valor).filter((v) => conjunto.has(v)))
  }

  return (
    <div className={`campo columnas-${columnas}`} role="group" aria-label={etiqueta}>
      <span className="etiqueta-grupo">
        {etiqueta}
        {requerido && <span className="obligatorio" aria-hidden="true"> *</span>}
      </span>
      <div className="casillas-en-linea">
        {opciones.map((opcion) => (
          <label key={opcion.valor} className="casilla">
            <input
              type="checkbox"
              checked={seleccionados.includes(opcion.valor)}
              onChange={(evento) => alternar(opcion.valor, evento.target.checked)}
            />
            {opcion.etiqueta}
          </label>
        ))}
      </div>
    </div>
  )
}
