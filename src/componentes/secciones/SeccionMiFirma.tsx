import { useState, type ChangeEvent } from 'react'
import { descargarFirma, descargarSello, subirFirma } from '../../servicios/firmas'
import type { Supervisora } from '../../servicios/perfilAsesora'
import { limpiarFondoFirma } from '../../utilidades/procesarFirma'
import { CampoCasilla } from '../CampoCasilla'
import { CampoEntrada } from '../CampoEntrada'
import { useVistaPrevia } from '../useVistaPrevia'
import type { PropsSeccion } from './tipos'

interface PropsSeccionMiFirma extends PropsSeccion {
  usuarioId: string
  firmaPath: string | null
  supervisora: Supervisora | null
  onFirmaSubida: (ruta: string) => void
}

export function SeccionMiFirma({ datos, onCambio, usuarioId, firmaPath, supervisora, onFirmaSubida }: PropsSeccionMiFirma) {
  const [version, setVersion] = useState(0)
  const [subiendo, setSubiendo] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const vistaFirma = useVistaPrevia(descargarFirma, firmaPath, version)
  const vistaSello = useVistaPrevia(descargarSello, supervisora?.selloPath ?? null, 0)

  async function manejarArchivo(evento: ChangeEvent<HTMLInputElement>) {
    const archivo = evento.target.files?.[0]
    evento.target.value = ''
    if (!archivo) return
    setSubiendo(true)
    setError(null)
    try {
      const imagen = await limpiarFondoFirma(archivo)
      const ruta = await subirFirma(usuarioId, imagen)
      onFirmaSubida(ruta)
      setVersion((v) => v + 1)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'No se pudo procesar la firma.')
    } finally {
      setSubiendo(false)
    }
  }

  return (
    <fieldset className="seccion">
      <legend>Mi firma y sello</legend>
      <p className="nota">
        Tu firma, nombre, DNI y código van en “Firma del Funcionario” (página 3). El sello de tu supervisora va en las
        demás hojas. Se guardan en tu cuenta para los próximos clientes.
      </p>

      <div className="grilla">
        <CampoEntrada
          etiqueta="DNI de la asesora"
          valor={datos.asesorDni}
          onCambio={(valor) => onCambio('asesorDni', valor)}
          modoTeclado="numeric"
          maxLongitud={8}
        />
        <CampoEntrada
          etiqueta="Código de asesora"
          valor={datos.asesorCodigo}
          onCambio={(valor) => onCambio('asesorCodigo', valor)}
          sugerencia="SEF0000"
        />
      </div>

      <div className="firmas">
        <div className="firma-tarjeta">
          <span className="firma-titulo">Mi firma</span>
          <div className="firma-vista">
            {vistaFirma ? <img src={vistaFirma} alt="Tu firma" /> : <span className="nota">Aún no subiste tu firma.</span>}
          </div>
          <label className="boton-archivo">
            {subiendo ? 'Procesando…' : firmaPath ? 'Cambiar firma' : 'Subir firma'}
            <input type="file" accept="image/png,image/jpeg" onChange={manejarArchivo} disabled={subiendo} hidden />
          </label>
          <span className="nota">Foto o escaneo en tinta oscura sobre papel blanco. El fondo se quita solo.</span>
        </div>

        <div className="firma-tarjeta">
          <span className="firma-titulo">Sello de supervisora</span>
          <div className="firma-vista">
            {vistaSello ? (
              <img src={vistaSello} alt={`Sello de ${supervisora?.nombre ?? 'la supervisora'}`} />
            ) : (
              <span className="nota">
                {supervisora ? 'Tu supervisora aún no tiene sello cargado.' : 'Aún no tienes supervisora asignada.'}
              </span>
            )}
          </div>
          <span className="nota">
            {supervisora ? supervisora.nombre : 'Pídele al administrador que te asigne tu supervisora.'}
          </span>
        </div>
      </div>

      {error && (
        <p className="aviso aviso-error" role="alert">
          {error}
        </p>
      )}

      <CampoCasilla
        etiqueta="Incluir mi firma y el sello en el PDF"
        marcado={datos.incluirFirmas}
        onCambio={(marcado) => onCambio('incluirFirmas', marcado)}
      />
    </fieldset>
  )
}
