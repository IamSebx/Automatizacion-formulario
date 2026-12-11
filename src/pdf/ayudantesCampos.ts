import type {
  Campo,
  CampoCeldas,
  CampoFijo,
  CampoImagen,
  CampoMarca,
  CampoTexto,
  ClaveBooleana,
  ClaveTexto,
  RecursoImagen,
} from './tipos'

type Extras = Pick<CampoTexto, 'formato' | 'centrar' | 'tamano'>

export function enPagina(pagina: number) {
  return {
    caja(clave: ClaveTexto, x: number, y: number, ancho: number, alto: number, extras: Extras = {}): CampoTexto {
      return { tipo: 'texto', pagina, clave, x, y, ancho, alto, ...extras }
    },

    linea(clave: ClaveTexto, x1: number, x2: number, yLinea: number, extras: Extras = {}): CampoTexto {
      return { tipo: 'texto', pagina, clave, x: x1 - 1, y: yLinea - 8.2, ancho: x2 - x1 + 2, alto: 8, ...extras }
    },

    marca(clave: ClaveTexto, valor: string | undefined, x: number, y: number, lado = 10): CampoMarca {
      return { tipo: 'marca', pagina, clave, valor, x, y, lado }
    },

    celdas(
      clave: ClaveTexto,
      bordes: number[],
      y: number,
      alto: number,
      extras: Pick<CampoCeldas, 'tamano' | 'formato'> = {},
    ): CampoCeldas {
      return { tipo: 'celdas', pagina, clave, bordes, y, alto, x: bordes[0] ?? 0, ...extras }
    },

    fijo(x: number, y: number, lado = 10): CampoFijo {
      return { tipo: 'fijo', pagina, x, y, lado }
    },

    imagen(recurso: RecursoImagen, x1: number, y1: number, x2: number, y2: number): CampoImagen {
      return { tipo: 'imagen', pagina, recurso, x: x1, y: y1, ancho: x2 - x1, alto: y2 - y1 }
    },
  }
}

export function enOtraPagina(campos: Campo[], pagina: number): Campo[] {
  return campos.map((campo) => ({ ...campo, pagina }))
}

export function soloSi(activa: ClaveBooleana, campos: Campo[]): Campo[] {
  return campos.map((campo) => ({ ...campo, soloSi: activa }))
}
