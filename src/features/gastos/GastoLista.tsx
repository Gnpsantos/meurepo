import { nomeDaCategoria } from './categorias'
import type { Categoria, Gasto } from './types'
import { formatarBRL, formatarData } from './utils'

interface Props {
  gastos: Gasto[]
  categorias: Categoria[]
  editandoId?: string
  onEditar: (id: string) => void
  onRemover: (id: string) => void
}

export function GastoLista({ gastos, categorias, editandoId, onEditar, onRemover }: Props) {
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
        {gastos.map((g) => {
          const nome = g.descricao || 'gasto'
          return (
            <tr key={g.id} className={g.id === editandoId ? 'em-edicao' : undefined}>
              <td>{formatarData(g.data)}</td>
              <td>{g.descricao || '—'}</td>
              <td>{nomeDaCategoria(categorias, g.categoriaId)}</td>
              <td className="num">{formatarBRL(g.valorCentavos)}</td>
              <td className="acoes-linha">
                <button type="button" className="link" onClick={() => onEditar(g.id)} aria-label={`Editar ${nome}`}>
                  Editar
                </button>
                <button type="button" className="link remover" onClick={() => onRemover(g.id)} aria-label={`Remover ${nome}`}>
                  Remover
                </button>
              </td>
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}
