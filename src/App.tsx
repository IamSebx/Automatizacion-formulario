import { useEffect, useMemo, useState, type FormEvent } from 'react'
import './App.css'
import { FormularioSolicitud } from './componentes/FormularioSolicitud'
import { PantallaLogin } from './componentes/PantallaLogin'
import { SelectorFormato } from './componentes/SelectorFormato'
import { DATOS_EJEMPLO, DATOS_VACIOS } from './datos/datosIniciales'
import { validarSolicitud } from './pdf/reglas'
import type { ClaveDato, DatosSolicitud } from './pdf/tipos'
import { cargarPerfil, guardarPerfil } from './servicios/perfilAsesora'
import { cerrarSesion, useSesion } from './servicios/sesion'
import { supabaseConfigurado } from './servicios/supabase'
import { cargarAsesora, extraerAsesora, guardarAsesora } from './utilidades/asesora'
import { descargarPdf, nombreArchivoSolicitud } from './utilidades/descargar'
import { hoy } from './utilidades/fechas'

interface Usuario {
  id: string
  correo: string
}

type Aviso = { tipo: 'exito'; texto: string } | { tipo: 'error'; texto: string }

const mostrarEjemplo = import.meta.env.DEV || import.meta.env.VITE_MOSTRAR_EJEMPLO === 'true'
const ESPERA_GUARDADO_MS = 800

function datosParaClienteNuevo(usuario: Usuario | null): DatosSolicitud {
  const asesoraLocal = usuario ? {} : cargarAsesora()
  return { ...DATOS_VACIOS, ...asesoraLocal, fechaAfiliacion: hoy(), evalFecha: hoy() }
}

function App() {
  const { cargando, sesion } = useSesion()

  if (!supabaseConfigurado) return <Aplicacion usuario={null} />
  if (cargando) return <p className="contenedor">Cargando…</p>
  if (!sesion) return <PantallaLogin />

  const usuario = { id: sesion.user.id, correo: sesion.user.email ?? '' }
  return <Aplicacion key={usuario.id} usuario={usuario} />
}

function Aplicacion({ usuario }: { usuario: Usuario | null }) {
  const [datos, setDatos] = useState<DatosSolicitud>(() => datosParaClienteNuevo(usuario))
  const [perfilListo, setPerfilListo] = useState(usuario === null)
  const [generando, setGenerando] = useState(false)
  const [aviso, setAviso] = useState<Aviso | null>(null)

  const usuarioId = usuario?.id ?? null
  const asesoraJson = useMemo(() => JSON.stringify(extraerAsesora(datos)), [datos])

  useEffect(() => {
    if (!usuarioId) return
    let activo = true
    cargarPerfil(usuarioId)
      .then((perfil) => {
        if (activo) setDatos((previos) => ({ ...previos, ...perfil }))
      })
      .catch((e: unknown) => {
        if (activo) setAviso({ tipo: 'error', texto: e instanceof Error ? e.message : 'Error al cargar el perfil' })
      })
      .finally(() => {
        if (activo) setPerfilListo(true)
      })
    return () => {
      activo = false
    }
  }, [usuarioId])

  useEffect(() => {
    const asesora = JSON.parse(asesoraJson) as ReturnType<typeof extraerAsesora>
    if (!usuarioId) {
      guardarAsesora(asesora)
      return
    }
    if (!perfilListo) return
    const temporizador = setTimeout(() => {
      guardarPerfil(usuarioId, asesora).catch((e: unknown) => {
        setAviso({ tipo: 'error', texto: e instanceof Error ? e.message : 'Error al guardar el perfil' })
      })
    }, ESPERA_GUARDADO_MS)
    return () => clearTimeout(temporizador)
  }, [asesoraJson, usuarioId, perfilListo])

  function actualizarDato<K extends ClaveDato>(clave: K, valor: DatosSolicitud[K]) {
    setDatos((previos) => ({ ...previos, [clave]: valor }))
  }

  async function manejarEnvio(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    const error = validarSolicitud(datos)
    if (error) {
      setAviso({ tipo: 'error', texto: error })
      return
    }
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
    setDatos((previos) => ({ ...datosParaClienteNuevo(usuario), ...extraerAsesora(previos), formato: previos.formato }))
    setAviso(null)
  }

  return (
    <main className="contenedor">
      <header className="cabecera">
        {usuario && (
          <div className="barra-usuario">
            <span>{usuario.correo}</span>
            <button type="button" onClick={() => void cerrarSesion()}>
              Cerrar sesión
            </button>
          </div>
        )}
        <h1>Formulario de convenios</h1>
        <p>Ingresa los datos una sola vez y descarga la solicitud lista para imprimir y firmar.</p>
        <SelectorFormato valor={datos.formato} onCambio={(formato) => actualizarDato('formato', formato)} />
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
          {mostrarEjemplo && (
            <button
              type="button"
              onClick={() =>
                setDatos((previos) => ({ ...DATOS_EJEMPLO, ...extraerAsesora(previos), formato: previos.formato }))
              }
            >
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
