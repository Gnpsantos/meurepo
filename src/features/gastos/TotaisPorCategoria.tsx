import type { CSSProperties } from 'react'
import { corDaCategoria, nomeDaCategoria } from './categorias'
import type { Categoria, Gasto } from './types'
import { formatarBRL, totaisPorCategoria } from './utils'

export function TotaisPorCategoria({ gastos, categorias }: { gastos: Gasto[]; categorias: Categoria[] }) {
  const totais = totaisPorCategoria(gastos)
  const geral = totais.reduce((s, t) => s + t.totalCentavos, 0)
  return (
    <section className="cartao totais" aria-label="Total por categoria">
      <h2>Por categoria</h2>
      {totais.length === 0 ? (
        <p className="vazio">Sem gastos para somar.</p>
      ) : (
        <>
          <div className="barra-empilhada" aria-hidden>
            {totais.map((t) => (
              <span
                key={t.categoriaId}
                style={{ width: `${(t.totalCentavos / geral) * 100}%`, background: corDaCategoria(categorias, t.categoriaId) }}
              />
            ))}
          </div>
          <ul>
            {totais.map((t) => {
              const pct = Math.round((t.totalCentavos / geral) * 100)
              const cor = corDaCategoria(categorias, t.categoriaId)
              return (
                <li key={t.categoriaId} style={{ '--cor': cor } as CSSProperties}>
                  <span className="ponto" aria-hidden />
                  <span className="nome">{nomeDaCategoria(categorias, t.categoriaId)}</span>
                  <span className="pct">{pct}%</span>
                  <strong>{formatarBRL(t.totalCentavos)}</strong>
                  <span className="trilho" aria-hidden>
                    <span style={{ width: `${(t.totalCentavos / geral) * 100}%` }} />
                  </span>
                </li>
              )
            })}
          </ul>
        </>
      )}
    </section>
  )
}
