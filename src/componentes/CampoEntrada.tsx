import { useId } from 'react'

interface PropsCampoEntrada {
  etiqueta: string
  valor: string
  onCambio: (valor: string) => void
  tipo?: 'text' | 'email' | 'date' | 'tel'
  requerido?: boolean
  modoTeclado?: 'text' | 'numeric' | 'decimal' | 'tel'
  maxLongitud?: number
  patron?: string
  ayuda?: string
  sugerencia?: string
  columnas?: 1 | 2 | 3
}

export function CampoEntrada({
  etiqueta,
  valor,
  onCambio,
  tipo = 'text',
  requerido = false,
  modoTeclado,
  maxLongitud,
  patron,
  ayuda,
  sugerencia,
  columnas = 1,
}: PropsCampoEntrada) {
  const id = useId()

  return (
    <div className={`campo columnas-${columnas}`}>
      <label htmlFor={id}>
        {etiqueta}
        {requerido && <span className="obligatorio" aria-hidden="true"> *</span>}
      </label>
      <input
        id={id}
        type={tipo}
        value={valor}
        onChange={(evento) => onCambio(evento.target.value)}
        required={requerido}
        inputMode={modoTeclado}
        maxLength={maxLongitud}
        pattern={patron}
        title={ayuda}
        placeholder={sugerencia}
        autoComplete="off"
      />
    </div>
  )
}
