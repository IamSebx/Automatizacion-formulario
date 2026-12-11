import { useEffect, useState } from 'react'

/** Descarga una imagen privada y devuelve una URL temporal para mostrarla en un <img>. */
export function useVistaPrevia(
  descargar: (ruta: string) => Promise<Uint8Array | null>,
  ruta: string | null,
  version = 0,
): string | null {
  const [url, setUrl] = useState<string | null>(null)

  useEffect(() => {
    if (!ruta) return
    let activo = true
    let creada: string | null = null
    descargar(ruta).then((bytes) => {
      if (!activo || !bytes) return
      creada = URL.createObjectURL(new Blob([new Uint8Array(bytes)], { type: 'image/png' }))
      setUrl(creada)
    })
    return () => {
      activo = false
      if (creada) URL.revokeObjectURL(creada)
    }
  }, [descargar, ruta, version])

  return ruta ? url : null
}
