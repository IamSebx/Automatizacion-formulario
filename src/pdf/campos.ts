import { CAMPOS_PAGINA_7, CAMPOS_PAGINA_8 } from './paginas/anexoC'
import { CAMPOS_PAGINA_1 } from './paginas/pagina1'
import { CAMPOS_PAGINA_2 } from './paginas/pagina2'
import { CAMPOS_PAGINA_3 } from './paginas/pagina3'
import { CAMPOS_PAGINA_4 } from './paginas/pagina4'
import { CAMPOS_PAGINA_5 } from './paginas/pagina5'
import { CAMPOS_PAGINA_6 } from './paginas/pagina6'
import { CAMPOS_PAGINA_9 } from './paginas/pagina9'
import { CAMPOS_PAGINA_10, CAMPOS_PAGINA_11 } from './paginas/subrogacion'
import { FIRMAS_SIN_SEGURO } from './firmas'
import { FIRMAS_CLIENTE_SIN_SEGURO } from './firmasCliente'
import type { Campo } from './tipos'

export const CAMPOS_SIN_SEGURO: Campo[] = [
  ...CAMPOS_PAGINA_1,
  ...CAMPOS_PAGINA_2,
  ...CAMPOS_PAGINA_3,
  ...CAMPOS_PAGINA_4,
  ...CAMPOS_PAGINA_5,
  ...CAMPOS_PAGINA_6,
  ...CAMPOS_PAGINA_7,
  ...CAMPOS_PAGINA_8,
  ...CAMPOS_PAGINA_9,
  ...CAMPOS_PAGINA_10,
  ...CAMPOS_PAGINA_11,
  ...FIRMAS_SIN_SEGURO,
  ...FIRMAS_CLIENTE_SIN_SEGURO,
]
