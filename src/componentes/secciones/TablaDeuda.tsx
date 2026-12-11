import { MONEDAS_DEUDA } from '../../datos/opciones'
import { claveDeuda, FILAS_DEUDA, type ColumnaDeuda, type FilaDeuda, type TipoDeuda } from '../../pdf/deudas'
import { solesSugeridos } from '../../pdf/reglas'
import type { PropsSeccion } from './tipos'

interface PropsTablaDeuda extends PropsSeccion {
  tipo: TipoDeuda
  titulo: string
  etiquetaNumero: string
  total: string
}

export function TablaDeuda({ datos, onCambio, tipo, titulo, etiquetaNumero, total }: PropsTablaDeuda) {
  const valor = (fila: FilaDeuda, columna: ColumnaDeuda) => datos[claveDeuda(tipo, fila, columna)]
  const cambiar = (fila: FilaDeuda, columna: ColumnaDeuda, nuevo: string) => onCambio(claveDeuda(tipo, fila, columna), nuevo)

  return (
    <div className="tabla-deuda-contenedor">
      <table className="tabla-deuda">
        <caption>{titulo}</caption>
        <thead>
          <tr>
            <th>N°</th>
            <th>Entidad financiera</th>
            <th>Moneda</th>
            <th>{etiquetaNumero}</th>
            <th>Deuda en US$</th>
            <th>TC</th>
            <th>Deuda en S/</th>
          </tr>
        </thead>
        <tbody>
          {FILAS_DEUDA.map((fila) => {
            const enDolares = valor(fila, 'Moneda') === 'USD'
            const etiqueta = (texto: string) => `${titulo}, fila ${fila}: ${texto}`
            return (
              <tr key={fila}>
                <td>{fila}.</td>
                <td>
                  <input
                    aria-label={etiqueta('entidad financiera')}
                    value={valor(fila, 'Entidad')}
                    onChange={(e) => cambiar(fila, 'Entidad', e.target.value)}
                  />
                </td>
                <td>
                  <select
                    aria-label={etiqueta('moneda')}
                    value={valor(fila, 'Moneda')}
                    onChange={(e) => cambiar(fila, 'Moneda', e.target.value)}
                  >
                    {MONEDAS_DEUDA.map((opcion) => (
                      <option key={opcion.valor} value={opcion.valor}>
                        {opcion.etiqueta}
                      </option>
                    ))}
                  </select>
                </td>
                <td>
                  <input
                    aria-label={etiqueta(etiquetaNumero)}
                    value={valor(fila, 'Numero')}
                    onChange={(e) => cambiar(fila, 'Numero', e.target.value)}
                  />
                </td>
                <td>
                  <input
                    aria-label={etiqueta('deuda en dólares')}
                    inputMode="decimal"
                    disabled={!enDolares}
                    value={enDolares ? valor(fila, 'DeudaUsd') : ''}
                    onChange={(e) => cambiar(fila, 'DeudaUsd', e.target.value)}
                  />
                </td>
                <td>
                  <input
                    aria-label={etiqueta('tipo de cambio')}
                    inputMode="decimal"
                    disabled={!enDolares}
                    value={enDolares ? valor(fila, 'Tc') : ''}
                    onChange={(e) => cambiar(fila, 'Tc', e.target.value)}
                  />
                </td>
                <td>
                  <input
                    aria-label={etiqueta('deuda en soles')}
                    inputMode="decimal"
                    placeholder={solesSugeridos(datos, tipo, fila)}
                    value={valor(fila, 'DeudaSoles')}
                    onChange={(e) => cambiar(fila, 'DeudaSoles', e.target.value)}
                  />
                </td>
              </tr>
            )
          })}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan={6}>Total en soles</td>
            <td className="total">{total ? `S/ ${total}` : '—'}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  )
}
