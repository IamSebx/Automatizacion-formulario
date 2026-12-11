import { useState, type ChangeEvent } from 'react'
import { descargarImagenCliente, subirImagenCliente, type ImagenCliente } from '../../servicios/firmas'
import { limpiarFondoFirma } from '../../utilidades/procesarFirma'
import { useVistaPrevia } from '../useVistaPrevia'
import type { PropsSeccion } from './tipos'

interface PropsSeccionFirmaCliente extends PropsSeccion {
  usuarioId: string
}

const CLAVES = { firma: 'clienteFirmaPath', huella: 'clienteHuellaPath' } as const

const TEXTOS: Record<ImagenCliente, { titulo: string; vacio: string; ayuda: string }> = {
  firma: {
    titulo: 'Firma del cliente',
    vacio: 'Sin firma: se firmará a mano.',
    ayuda: 'Foto de la firma en tinta oscura sobre papel blanco.',
  },
  huella: {
    titulo: 'Huella del cliente',
    vacio: 'Sin huella: se pondrá a mano.',
    ayuda: 'Foto de la huella (índice derecho) en tinta sobre papel blanco.',
  },
}

function TarjetaImagen({
  tipo,
  ruta,
  usuarioId,
  onRuta,
}: {
  tipo: ImagenCliente
  ruta: string
  usuarioId: string
  onRuta: (ruta: string) => void
}) {
  const [procesando, setProcesando] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const vista = useVistaPrevia(descargarImagenCliente, ruta || null)
  const textos = TEXTOS[tipo]

  async function manejarArchivo(evento: ChangeEvent<HTMLInputElement>) {
    const archivo = evento.target.files?.[0]
    evento.target.value = ''
    if (!archivo) return
    setProcesando(true)
    setError(null)
    try {
      const imagen = await limpiarFondoFirma(archivo)
      onRuta(await subirImagenCliente(usuarioId, tipo, imagen))
    } catch (e) {
      setError(e instanceof Error ? e.message : 'No se pudo procesar la imagen.')
    } finally {
      setProcesando(false)
    }
  }

  return (
    <div className="firma-tarjeta">
      <span className="firma-titulo">{textos.titulo}</span>
      <div className={`firma-vista ${tipo === 'huella' ? 'firma-vista-huella' : ''}`}>
        {vista ? <img src={vista} alt={textos.titulo} /> : <span className="nota">{textos.vacio}</span>}
      </div>
      <div className="firma-botones">
        <label className="boton-archivo">
          {procesando ? 'Procesando…' : ruta ? 'Cambiar' : 'Subir foto'}
          <input type="file" accept="image/*" onChange={manejarArchivo} disabled={procesando} hidden />
        </label>
        {ruta && !procesando && (
          <button type="button" onClick={() => onRuta('')}>
            Quitar
          </button>
        )}
      </div>
      <span className="nota">{textos.ayuda}</span>
      {error && (
        <p className="aviso aviso-error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

export function SeccionFirmaCliente({ datos, onCambio, usuarioId }: PropsSeccionFirmaCliente) {
  return (
    <fieldset className="seccion">
      <legend>Firma y huella del cliente</legend>
      <p className="nota">
        Opcional. Si las subes, se colocan en todas las hojas donde firma el cliente (la huella va a la derecha de la
        firma). Se guardan junto con el cliente. Si no las subes, quedan los espacios en blanco para firmar a mano.
      </p>
      <div className="firmas firmas-cliente">
        {(['firma', 'huella'] as const).map((tipo) => (
          <TarjetaImagen
            key={tipo}
            tipo={tipo}
            ruta={datos[CLAVES[tipo]]}
            usuarioId={usuarioId}
            onRuta={(ruta) => onCambio(CLAVES[tipo], ruta)}
          />
        ))}
      </div>
    </fieldset>
  )
}
