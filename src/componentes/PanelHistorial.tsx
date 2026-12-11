import { useEffect, useState } from 'react'
import { eliminarSolicitud, listarSolicitudes, type ResumenSolicitud } from '../servicios/solicitudes'

interface PropsPanelHistorial {
  idActual: string | null
  onAbrir: (id: string) => void
  onEliminada: (id: string) => void
  onCerrar: () => void
}

const ESPERA_BUSQUEDA_MS = 300

const formatoFecha = new Intl.DateTimeFormat('es-PE', { dateStyle: 'short', timeStyle: 'short' })

type Estado =
  | { tipo: 'cargando' }
  | { tipo: 'listo'; filas: ResumenSolicitud[] }
  | { tipo: 'error'; mensaje: string }

export function PanelHistorial({ idActual, onAbrir, onEliminada, onCerrar }: PropsPanelHistorial) {
  const [busqueda, setBusqueda] = useState('')
  const [estado, setEstado] = useState<Estado>({ tipo: 'cargando' })
  const [recarga, setRecarga] = useState(0)

  useEffect(() => {
    let activo = true
    const temporizador = setTimeout(() => {
      listarSolicitudes(busqueda)
        .then((filas) => activo && setEstado({ tipo: 'listo', filas }))
        .catch((e: unknown) =>
          activo && setEstado({ tipo: 'error', mensaje: e instanceof Error ? e.message : 'Error al cargar' }),
        )
    }, ESPERA_BUSQUEDA_MS)
    return () => {
      activo = false
      clearTimeout(temporizador)
    }
  }, [busqueda, recarga])

  async function eliminar(fila: ResumenSolicitud) {
    const nombre = fila.clienteNombre || fila.clienteDoc || 'este cliente'
    if (!confirm(`¿Eliminar a ${nombre} del historial? No se puede deshacer.`)) return
    try {
      await eliminarSolicitud(fila.id)
      onEliminada(fila.id)
      setRecarga((n) => n + 1)
    } catch (e) {
      setEstado({ tipo: 'error', mensaje: e instanceof Error ? e.message : 'Error al eliminar' })
    }
  }

  return (
    <section className="seccion historial" aria-label="Historial de clientes">
      <div className="historial-cabecera">
        <h2>Mis clientes</h2>
        <button type="button" onClick={onCerrar}>
          Cerrar
        </button>
      </div>

      <div className="campo">
        <label htmlFor="historial-busqueda">Buscar por DNI o nombre</label>
        <input
          id="historial-busqueda"
          type="search"
          value={busqueda}
          onChange={(evento) => setBusqueda(evento.target.value)}
          autoComplete="off"
        />
      </div>

      {estado.tipo === 'cargando' && <p className="nota">Cargando…</p>}
      {estado.tipo === 'error' && <p className="aviso aviso-error">{estado.mensaje}</p>}
      {estado.tipo === 'listo' && estado.filas.length === 0 && (
        <p className="nota">{busqueda ? 'No hay clientes que coincidan.' : 'Aún no guardaste ningún cliente.'}</p>
      )}
      {estado.tipo === 'listo' && estado.filas.length > 0 && (
        <div className="historial-tabla">
          <table>
            <thead>
              <tr>
                <th>Cliente</th>
                <th>Documento</th>
                <th>Formato</th>
                <th>Última modificación</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {estado.filas.map((fila) => (
                <tr key={fila.id} className={fila.id === idActual ? 'actual' : undefined}>
                  <td>{fila.clienteNombre || '(sin nombre)'}</td>
                  <td>{fila.clienteDoc || '—'}</td>
                  <td>{fila.formato === 'CON_SEGURO' ? 'Con seguro' : 'Sin seguro'}</td>
                  <td>{formatoFecha.format(new Date(fila.actualizadoEn))}</td>
                  <td className="historial-acciones">
                    <button type="button" className="principal" onClick={() => onAbrir(fila.id)}>
                      {fila.id === idActual ? 'Abierto' : 'Abrir'}
                    </button>
                    <button type="button" onClick={() => void eliminar(fila)}>
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
