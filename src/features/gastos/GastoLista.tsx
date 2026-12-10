import type { CSSProperties } from 'react'
import { corDaCategoria, nomeDaCategoria } from './categorias'
import { IconeEditar, IconeLixeira } from './Icones'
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
  return (
    <section className="cartao lista" aria-label="Gastos do mês">
      <h2>Gastos</h2>
      {gastos.length === 0 ? (
        <p className="vazio">Nenhum gasto neste mês. Adicione o primeiro acima.</p>
      ) : (
        <ul className="gasto-lista">
          {gastos.map((g) => {
            const nome = g.descricao || 'gasto'
            const categoria = nomeDaCategoria(categorias, g.categoriaId)
            const cor = corDaCategoria(categorias, g.categoriaId)
            return (
              <li key={g.id} className={g.id === editandoId ? 'em-edicao' : undefined}>
                <span className="avatar" style={{ '--cor': cor } as CSSProperties} aria-hidden>
                  {categoria.charAt(0).toUpperCase()}
                </span>
                <span className="info">
                  <span className="descricao">{g.descricao || categoria}</span>
                  <span className="detalhe">
                    {categoria} · {formatarData(g.data)}
                  </span>
                </span>
                <span className="valor">{formatarBRL(g.valorCentavos)}</span>
                <span className="acoes-linha">
                  <button type="button" className="icone" onClick={() => onEditar(g.id)} aria-label={`Editar ${nome}`} title="Editar">
                    <IconeEditar />
                  </button>
                  <button
                    type="button"
                    className="icone perigo"
                    onClick={() => onRemover(g.id)}
                    aria-label={`Remover ${nome}`}
                    title="Remover"
                  >
                    <IconeLixeira />
                  </button>
                </span>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
