import { OPCIONES_FORMATO } from '../datos/opciones'
import type { Formato } from '../pdf/tipos'

interface PropsSelectorFormato {
  valor: Formato
  onCambio: (formato: Formato) => void
}

export function SelectorFormato({ valor, onCambio }: PropsSelectorFormato) {
  return (
    <div className="selector-formato" role="radiogroup" aria-label="Formato con el que se trabaja">
      <span className="selector-formato-titulo">Formato:</span>
      {OPCIONES_FORMATO.map((opcion) => (
        <button
          key={opcion.valor}
          type="button"
          role="radio"
          aria-checked={valor === opcion.valor}
          className={valor === opcion.valor ? 'activo' : ''}
          onClick={() => onCambio(opcion.valor)}
        >
          {opcion.etiqueta}
        </button>
      ))}
    </div>
  )
}
