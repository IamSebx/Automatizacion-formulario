import { useId } from 'react'

export interface Opcion<T extends string> {
  valor: T
  etiqueta: string
}

interface PropsCampoSeleccion<T extends string> {
  etiqueta: string
  valor: T
  opciones: readonly Opcion<T>[]
  onCambio: (valor: T) => void
  requerido?: boolean
}

export function CampoSeleccion<T extends string>({
  etiqueta,
  valor,
  opciones,
  onCambio,
  requerido = false,
}: PropsCampoSeleccion<T>) {
  const id = useId()

  return (
    <div className="campo">
      <label htmlFor={id}>
        {etiqueta}
        {requerido && <span className="obligatorio" aria-hidden="true"> *</span>}
      </label>
      <select
        id={id}
        value={valor}
        required={requerido}
        onChange={(evento) => onCambio(evento.target.value as T)}
      >
        {opciones.map((opcion) => (
          <option key={opcion.valor} value={opcion.valor}>
            {opcion.etiqueta}
          </option>
        ))}
      </select>
    </div>
  )
}
