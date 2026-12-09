import type { Gasto } from './types'
import { formatarBRL, totaisPorCategoria } from './utils'

export function TotaisPorCategoria({ gastos }: { gastos: Gasto[] }) {
  const totais = totaisPorCategoria(gastos)
  const geral = totais.reduce((s, t) => s + t.totalCentavos, 0)
  return (
    <section className="totais" aria-label="Total por categoria">
      <h2>Total por categoria</h2>
      {totais.length === 0 ? (
        <p className="vazio">Sem gastos para somar.</p>
      ) : (
        <ul>
          {totais.map((t) => (
            <li key={t.categoria}>
              <span>{t.categoria}</span>
              <span className="barra" style={{ width: `${(t.totalCentavos / geral) * 100}%` }} />
              <strong>{formatarBRL(t.totalCentavos)}</strong>
            </li>
          ))}
        </ul>
      )}
      <p className="total-geral">
        Total do mês: <strong>{formatarBRL(geral)}</strong>
      </p>
    </section>
  )
}
