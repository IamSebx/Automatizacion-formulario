import { useState, type FormEvent } from 'react'
import { iniciarSesion } from '../servicios/sesion'

export function PantallaLogin() {
  const [correo, setCorreo] = useState('')
  const [contrasena, setContrasena] = useState('')
  const [entrando, setEntrando] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function manejarEnvio(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    setEntrando(true)
    setError(null)
    const mensaje = await iniciarSesion(correo, contrasena)
    if (mensaje) setError(mensaje)
    setEntrando(false)
  }

  return (
    <main className="contenedor login">
      <form className="seccion login-tarjeta" onSubmit={manejarEnvio}>
        <h1>Formulario de convenios</h1>
        <p className="nota">Ingresa con la cuenta que te asignaron.</p>

        <div className="campo">
          <label htmlFor="login-correo">Correo</label>
          <input
            id="login-correo"
            type="email"
            value={correo}
            onChange={(evento) => setCorreo(evento.target.value)}
            autoComplete="username"
            required
          />
        </div>
        <div className="campo">
          <label htmlFor="login-contrasena">Contraseña</label>
          <input
            id="login-contrasena"
            type="password"
            value={contrasena}
            onChange={(evento) => setContrasena(evento.target.value)}
            autoComplete="current-password"
            required
          />
        </div>

        <button type="submit" className="principal" disabled={entrando}>
          {entrando ? 'Ingresando…' : 'Ingresar'}
        </button>

        {error && (
          <p className="aviso aviso-error" role="alert">
            {error}
          </p>
        )}
      </form>
    </main>
  )
}
