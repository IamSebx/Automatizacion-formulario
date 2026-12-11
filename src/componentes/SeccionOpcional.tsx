import type { ReactNode } from 'react'
import { CampoCasilla } from './CampoCasilla'

interface PropsSeccionOpcional {
  titulo: string
  etiquetaCasilla: string
  activa: boolean
  onCambiarActiva: (activa: boolean) => void
  children: ReactNode
}

export function SeccionOpcional({ titulo, etiquetaCasilla, activa, onCambiarActiva, children }: PropsSeccionOpcional) {
  return (
    <fieldset className="seccion">
      <legend>{titulo}</legend>
      <CampoCasilla etiqueta={etiquetaCasilla} marcado={activa} onCambio={onCambiarActiva} />
      {activa && children}
    </fieldset>
  )
}
