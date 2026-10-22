export type TipoDocumento = 'DNI' | 'CE' | 'DIP'

export interface DatosSolicitud {
  tipoDoc: TipoDocumento
  numDoc: string
  apPaterno: string
  apMaterno: string
  nombre1: string
  nombre2: string
}

export type ClaveDato = keyof DatosSolicitud

interface CampoBase {
  pagina: number   
  clave: ClaveDato 
  x: number      
  y: number        
}

export interface CampoTexto extends CampoBase {
  tipo: 'texto'
  ancho: number
  alto: number
}

export interface CampoMarca extends CampoBase {
  tipo: 'marca'
  valor: string
  lado: number
}

export type Campo = CampoTexto | CampoMarca