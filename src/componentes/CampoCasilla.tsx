interface PropsCampoCasilla {
  etiqueta: string
  marcado: boolean
  onCambio: (marcado: boolean) => void
}

export function CampoCasilla({ etiqueta, marcado, onCambio }: PropsCampoCasilla) {
  return (
    <label className="casilla">
      <input type="checkbox" checked={marcado} onChange={(evento) => onCambio(evento.target.checked)} />
      {etiqueta}
    </label>
  )
}
