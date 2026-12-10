import type { Gasto } from './types'
import { formatarBRL, formatarMes, mesesDisponiveis, somarMeses } from './utils'
import { IconeAnterior, IconeProximo } from './Icones'

interface Props {
  mes: string
  gastosDoMes: Gasto[]
  todosGastos: Gasto[]
  onMudarMes: (mes: string) => void
}

/** Cabeçalho com o mês escolhido (setas para navegar) e o total gasto nele. */
export function Resumo({ mes, gastosDoMes, todosGastos, onMudarMes }: Props) {
  const total = gastosDoMes.reduce((s, g) => s + g.valorCentavos, 0)
  const meses = [...new Set([mes, ...mesesDisponiveis(todosGastos)])].sort().reverse()
  const qtd = gastosDoMes.length
  return (
    <section className="resumo" aria-label="Resumo do mês">
      <div className="seletor-mes">
        <button type="button" className="icone" onClick={() => onMudarMes(somarMeses(mes, -1))} aria-label="Mês anterior">
          <IconeAnterior />
        </button>
        <select value={mes} onChange={(e) => onMudarMes(e.target.value)} aria-label="Mês">
          {meses.map((m) => (
            <option key={m} value={m}>
              {formatarMes(m)}
            </option>
          ))}
        </select>
        <button type="button" className="icone" onClick={() => onMudarMes(somarMeses(mes, 1))} aria-label="Próximo mês">
          <IconeProximo />
        </button>
      </div>
      <p className="resumo-rotulo">Total gasto no mês</p>
      <p className="resumo-total">{formatarBRL(total)}</p>
      <p className="resumo-qtd">{qtd === 0 ? 'Nenhum gasto ainda' : qtd === 1 ? '1 gasto' : `${qtd} gastos`}</p>
    </section>
  )
}
