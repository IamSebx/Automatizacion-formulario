import { useEffect, useState, type FormEvent } from 'react'
import './App.css'
import { FormularioSolicitud } from './componentes/FormularioSolicitud'
import { DATOS_EJEMPLO, DATOS_VACIOS } from './datos/datosIniciales'
import type { ClaveDato, DatosSolicitud } from './pdf/tipos'
import { cargarAsesora, extraerAsesora, guardarAsesora } from './utilidades/asesora'
import { descargarPdf, nombreArchivoSolicitud } from './utilidades/descargar'
import { hoy } from './utilidades/fechas'

function datosParaClienteNuevo(): DatosSolicitud {
  return { ...DATOS_VACIOS, ...cargarAsesora(), fechaAfiliacion: hoy(), evalFecha: hoy() }
}

type Aviso = { tipo: 'exito'; texto: string } | { tipo: 'error'; texto: string }

function App() {
  const [datos, setDatos] = useState<DatosSolicitud>(datosParaClienteNuevo)
  const [generando, setGenerando] = useState(false)
  const [aviso, setAviso] = useState<Aviso | null>(null)

  useEffect(() => {
    guardarAsesora(extraerAsesora(datos))
  }, [datos])

  function actualizarDato<K extends ClaveDato>(clave: K, valor: DatosSolicitud[K]) {
    setDatos((previos) => ({ ...previos, [clave]: valor }))
  }

  async function manejarEnvio(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault() // evita que el navegador recargue la página
    setGenerando(true)
    setAviso(null)
    try {
      const { generarPdf } = await import('./pdf/generar')
      const bytes = await generarPdf(datos)
      const nombre = nombreArchivoSolicitud(datos)
      descargarPdf(bytes, nombre)
      setAviso({ tipo: 'exito', texto: `Listo: se descargó ${nombre}. Revísalo antes de imprimir.` })
    } catch (e) {
      setAviso({ tipo: 'error', texto: e instanceof Error ? e.message : 'Ocurrió un error desconocido' })
    } finally {
      setGenerando(false)
    }
  }

  function nuevoCliente() {
    if (!confirm('¿Borrar los datos para empezar con un cliente nuevo?')) return
    setDatos((previos) => ({ ...datosParaClienteNuevo(), ...extraerAsesora(previos) }))
    setAviso(null)
  }

  return (
    <main className="contenedor">
      <header className="cabecera">
        <h1>Formulario de convenios</h1>
        <p>Ingresa los datos una sola vez y descarga la solicitud lista para imprimir y firmar.</p>
      </header>

      <form onSubmit={manejarEnvio}>
        <FormularioSolicitud datos={datos} onCambio={actualizarDato} />

        <div className="acciones">
          <button type="submit" className="principal" disabled={generando}>
            {generando ? 'Generando…' : 'Generar PDF'}
          </button>
          <button type="button" onClick={nuevoCliente}>
            Nuevo cliente
          </button>
          {import.meta.env.DEV && (
            <button type="button" onClick={() => setDatos(DATOS_EJEMPLO)}>
              Cargar ejemplo
            </button>
          )}
        </div>
      </form>

      {aviso && (
        <p className={`aviso aviso-${aviso.tipo}`} role="status">
          {aviso.texto}
        </p>
      )}
    </main>
  )
}

export default App
