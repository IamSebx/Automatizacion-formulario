import { useEffect, useMemo, useState, type FormEvent } from 'react'
import './App.css'
import { FormularioSolicitud } from './componentes/FormularioSolicitud'
import { PanelHistorial } from './componentes/PanelHistorial'
import { PantallaLogin } from './componentes/PantallaLogin'
import { SeccionFirmaCliente } from './componentes/secciones/SeccionFirmaCliente'
import { SeccionMiFirma } from './componentes/secciones/SeccionMiFirma'
import { SelectorFormato } from './componentes/SelectorFormato'
import { DATOS_EJEMPLO, DATOS_VACIOS } from './datos/datosIniciales'
import { validarSolicitud } from './pdf/reglas'
import type { ClaveDato, DatosSolicitud } from './pdf/tipos'
import { descargarImagenesPdf } from './servicios/firmas'
import { cargarPerfil, guardarPerfil, type Supervisora } from './servicios/perfilAsesora'
import { cerrarSesion, useSesion } from './servicios/sesion'
import {
  cargarSolicitud,
  extraerDatosCliente,
  guardarSolicitud,
  puedeGuardarse,
} from './servicios/solicitudes'
import { supabaseConfigurado } from './servicios/supabase'
import { cargarAsesora, extraerAsesora, guardarAsesora } from './utilidades/asesora'
import { descargarPdf, nombreArchivoSolicitud } from './utilidades/descargar'
import { hoy } from './utilidades/fechas'

interface Usuario {
  id: string
  correo: string
}

interface RecursosFirma {
  firmaPath: string | null
  supervisora: Supervisora | null
}

type Aviso = { tipo: 'exito'; texto: string } | { tipo: 'error'; texto: string }

const mostrarEjemplo = import.meta.env.DEV || import.meta.env.VITE_MOSTRAR_EJEMPLO === 'true'
const ESPERA_GUARDADO_MS = 800

function datosParaClienteNuevo(usuario: Usuario | null): DatosSolicitud {
  const asesoraLocal = usuario ? {} : cargarAsesora()
  return { ...DATOS_VACIOS, ...asesoraLocal, fechaAfiliacion: hoy(), evalFecha: hoy() }
}

function huellaCliente(datos: DatosSolicitud): string {
  return JSON.stringify(Object.entries(extraerDatosCliente(datos)).sort(([a], [b]) => a.localeCompare(b)))
}

const MENSAJE_CAMBIOS = 'Tienes cambios sin guardar en este cliente. ¿Continuar de todas formas?'

function avisoFaltantes(imagenes: { firmaAsesor?: Uint8Array; selloSupervisora?: Uint8Array }): string {
  const faltan = [!imagenes.firmaAsesor && 'tu firma', !imagenes.selloSupervisora && 'el sello de tu supervisora'].filter(Boolean)
  return faltan.length > 0 ? `Salió sin ${faltan.join(' ni ')}. ` : ''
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
  const [datosIniciales] = useState<DatosSolicitud>(() => datosParaClienteNuevo(usuario))
  const [datos, setDatos] = useState<DatosSolicitud>(datosIniciales)
  const [solicitudId, setSolicitudId] = useState<string | null>(null)
  const [huellaGuardada, setHuellaGuardada] = useState(() => huellaCliente(datosIniciales))
  const [guardando, setGuardando] = useState(false)
  const [verHistorial, setVerHistorial] = useState(false)
  const [perfilListo, setPerfilListo] = useState(usuario === null)
  const [recursos, setRecursos] = useState<RecursosFirma>({ firmaPath: null, supervisora: null })
  const [generando, setGenerando] = useState(false)
  const [aviso, setAviso] = useState<Aviso | null>(null)

  const usuarioId = usuario?.id ?? null
  const asesoraJson = useMemo(() => JSON.stringify(extraerAsesora(datos)), [datos])
  const huellaActual = useMemo(() => huellaCliente(datos), [datos])
  const hayCambios = usuario !== null && huellaActual !== huellaGuardada

  useEffect(() => {
    if (!hayCambios) return
    const avisar = (evento: BeforeUnloadEvent) => evento.preventDefault()
    window.addEventListener('beforeunload', avisar)
    return () => window.removeEventListener('beforeunload', avisar)
  }, [hayCambios])

  useEffect(() => {
    if (!usuarioId) return
    let activo = true
    cargarPerfil(usuarioId)
      .then((perfil) => {
        if (!activo) return
        setDatos((previos) => ({ ...previos, ...perfil.datos }))
        setRecursos({ firmaPath: perfil.firmaPath, supervisora: perfil.supervisora })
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

  async function guardarCliente(datosAGuardar: DatosSolicitud): Promise<boolean> {
    if (!usuario) return false
    if (!puedeGuardarse(datosAGuardar)) {
      setAviso({ tipo: 'error', texto: 'Escribe al menos el DNI o el nombre del cliente para guardarlo.' })
      return false
    }
    setGuardando(true)
    try {
      const id = await guardarSolicitud(solicitudId, datosAGuardar)
      setSolicitudId(id)
      setHuellaGuardada(huellaCliente(datosAGuardar))
      return true
    } catch (e) {
      setAviso({ tipo: 'error', texto: e instanceof Error ? e.message : 'No se pudo guardar el cliente.' })
      return false
    } finally {
      setGuardando(false)
    }
  }

  async function manejarGuardar() {
    if (await guardarCliente(datos)) setAviso({ tipo: 'exito', texto: 'Cliente guardado en tu historial.' })
  }

  async function abrirSolicitud(id: string) {
    if (id === solicitudId) {
      setVerHistorial(false)
      return
    }
    if (hayCambios && !confirm(MENSAJE_CAMBIOS)) return
    try {
      const datosCliente = await cargarSolicitud(id)
      const nuevos = { ...datos, ...datosCliente }
      setDatos(nuevos)
      setSolicitudId(id)
      setHuellaGuardada(huellaCliente(nuevos))
      setVerHistorial(false)
      setAviso(null)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (e) {
      setAviso({ tipo: 'error', texto: e instanceof Error ? e.message : 'No se pudo abrir el cliente.' })
    }
  }

  function solicitudEliminada(id: string) {
    if (id !== solicitudId) return
    setSolicitudId(null)
    setHuellaGuardada('')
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
      const conFirmasAsesora = usuario !== null && datos.incluirFirmas
      const imagenes = usuario
        ? await descargarImagenesPdf({
            firmaAsesor: conFirmasAsesora ? recursos.firmaPath : null,
            selloSupervisora: conFirmasAsesora ? (recursos.supervisora?.selloPath ?? null) : null,
            firmaCliente: datos.clienteFirmaPath || null,
            huellaCliente: datos.clienteHuellaPath || null,
          })
        : {}
      if (datos.clienteFirmaPath && !imagenes.firmaCliente) throw new Error('No se pudo descargar la firma del cliente.')
      if (datos.clienteHuellaPath && !imagenes.huellaCliente) throw new Error('No se pudo descargar la huella del cliente.')
      const supervisora = recursos.supervisora
      const bytes = await generarPdf(
        { ...datos, supervisoraDni: supervisora?.dni ?? '', supervisoraCodigo: supervisora?.codigo ?? '' },
        imagenes,
      )
      const nombre = nombreArchivoSolicitud(datos)
      descargarPdf(bytes, nombre)
      const faltantes = conFirmasAsesora ? avisoFaltantes(imagenes) : ''
      let textoGuardado = ''
      if (usuario && puedeGuardarse(datos)) {
        if (!(await guardarCliente(datos))) {
          setAviso({ tipo: 'error', texto: `Se descargó ${nombre}, pero no se pudo guardar el cliente. Pulsa "Guardar" para reintentar.` })
          return
        }
        textoGuardado = 'Cliente guardado en tu historial. '
      }
      setAviso({
        tipo: 'exito',
        texto: `Listo: se descargó ${nombre}. ${textoGuardado}${faltantes}Revísalo antes de imprimir.`,
      })
    } catch (e) {
      setAviso({ tipo: 'error', texto: e instanceof Error ? e.message : 'Ocurrió un error desconocido' })
    } finally {
      setGenerando(false)
    }
  }

  function nuevoCliente() {
    const mensaje = usuario ? MENSAJE_CAMBIOS : '¿Borrar los datos para empezar con un cliente nuevo?'
    if ((hayCambios || !usuario) && !confirm(mensaje)) return
    const nuevos = {
      ...datosParaClienteNuevo(usuario),
      ...extraerAsesora(datos),
      formato: datos.formato,
      incluirFirmas: datos.incluirFirmas,
    }
    setDatos(nuevos)
    setSolicitudId(null)
    setHuellaGuardada(huellaCliente(nuevos))
    setAviso(null)
  }

  const nombreActual = [datos.apPaterno, datos.apMaterno, datos.nombre1].map((p) => p.trim()).filter(Boolean).join(' ')
  const estadoCliente = !solicitudId ? 'Cliente nuevo, sin guardar' : hayCambios ? 'Cambios sin guardar' : 'Guardado'

  return (
    <main className="contenedor">
      <header className="cabecera">
        {usuario && (
          <div className="barra-usuario">
            <span>{usuario.correo}</span>
            <button type="button" onClick={() => setVerHistorial((v) => !v)}>
              Mis clientes
            </button>
            <button type="button" onClick={() => (!hayCambios || confirm(MENSAJE_CAMBIOS)) && void cerrarSesion()}>
              Cerrar sesión
            </button>
          </div>
        )}
        <h1>Formulario de convenios</h1>
        <p>Ingresa los datos una sola vez y descarga la solicitud lista para imprimir y firmar.</p>
        <SelectorFormato valor={datos.formato} onCambio={(formato) => actualizarDato('formato', formato)} />
        {usuario && (
          <p className={`estado-cliente ${hayCambios || !solicitudId ? 'pendiente' : 'guardado'}`}>
            {nombreActual ? `${nombreActual.toUpperCase()} · ` : ''}
            {estadoCliente}
          </p>
        )}
      </header>

      {usuario && verHistorial && (
        <PanelHistorial
          idActual={solicitudId}
          onAbrir={(id) => void abrirSolicitud(id)}
          onEliminada={solicitudEliminada}
          onCerrar={() => setVerHistorial(false)}
        />
      )}

      <form onSubmit={manejarEnvio}>
        <FormularioSolicitud
          datos={datos}
          onCambio={actualizarDato}
          despuesDeAsesora={
            usuario && (
              <SeccionMiFirma
                datos={datos}
                onCambio={actualizarDato}
                usuarioId={usuario.id}
                firmaPath={recursos.firmaPath}
                supervisora={recursos.supervisora}
                onFirmaSubida={(ruta) => setRecursos((previos) => ({ ...previos, firmaPath: ruta }))}
              />
            )
          }
          alFinal={usuario && <SeccionFirmaCliente datos={datos} onCambio={actualizarDato} usuarioId={usuario.id} />}
        />

        <div className="acciones">
          <button type="submit" className="principal" disabled={generando || guardando}>
            {generando ? 'Generando…' : usuario ? 'Guardar y generar PDF' : 'Generar PDF'}
          </button>
          {usuario && (
            <button type="button" onClick={() => void manejarGuardar()} disabled={guardando || generando}>
              {guardando ? 'Guardando…' : 'Guardar'}
            </button>
          )}
          <button type="button" onClick={nuevoCliente}>
            Nuevo cliente
          </button>
          {mostrarEjemplo && (
            <button
              type="button"
              onClick={() => {
                setSolicitudId(null)
                setDatos((previos) => ({ ...DATOS_EJEMPLO, ...extraerAsesora(previos), formato: previos.formato }))
              }}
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
