import type { Session } from '@supabase/supabase-js'
import { useEffect, useState } from 'react'
import { supabase } from './supabase'

export interface EstadoSesion {
  cargando: boolean
  sesion: Session | null
}

export function useSesion(): EstadoSesion {
  const [estado, setEstado] = useState<EstadoSesion>({ cargando: supabase !== null, sesion: null })

  useEffect(() => {
    if (!supabase) return
    let activo = true

    supabase.auth.getSession().then(({ data }) => {
      if (activo) setEstado({ cargando: false, sesion: data.session })
    })
    const { data } = supabase.auth.onAuthStateChange((_evento, sesion) => {
      if (activo) setEstado({ cargando: false, sesion })
    })

    return () => {
      activo = false
      data.subscription.unsubscribe()
    }
  }, [])

  return estado
}

export async function iniciarSesion(correo: string, contrasena: string): Promise<string | null> {
  if (!supabase) return 'La conexión con el servidor no está configurada.'
  const { error } = await supabase.auth.signInWithPassword({ email: correo.trim(), password: contrasena })
  if (!error) return null
  if (error.code === 'invalid_credentials') return 'Correo o contraseña incorrectos.'
  if (error.code === 'email_not_confirmed') return 'El correo aún no está confirmado.'
  return 'No se pudo iniciar sesión. Revisa tu conexión e inténtalo de nuevo.'
}

export async function cerrarSesion(): Promise<void> {
  await supabase?.auth.signOut()
}
