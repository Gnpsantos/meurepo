import type { Gasto } from './types'
import { formatarBRL, formatarData } from './utils'

interface Props {
  gastos: Gasto[]
  onRemover: (id: string) => void
}

export function GastoLista({ gastos, onRemover }: Props) {
  if (gastos.length === 0) return <p className="vazio">Nenhum gasto neste mês.</p>
  return (
    <table className="gasto-lista">
      <thead>
        <tr>
          <th>Data</th>
          <th>Descrição</th>
          <th>Categoria</th>
          <th className="num">Valor</th>
          <th aria-label="Ações" />
        </tr>
      </thead>
      <tbody>
        {gastos.map((g) => (
          <tr key={g.id}>
            <td>{formatarData(g.data)}</td>
            <td>{g.descricao || '—'}</td>
            <td>{g.categoria}</td>
            <td className="num">{formatarBRL(g.valorCentavos)}</td>
            <td>
              <button type="button" className="remover" onClick={() => onRemover(g.id)} aria-label={`Remover ${g.descricao || 'gasto'}`}>
                Remover
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
