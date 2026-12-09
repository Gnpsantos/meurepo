import { useState } from 'react'
import { GastoForm } from './GastoForm'
import { GastoLista } from './GastoLista'
import { TotaisPorCategoria } from './TotaisPorCategoria'
import { useGastos } from './useGastos'
import { filtrarPorMes, formatarMes, mesAtual, mesDe, mesesDisponiveis } from './utils'
import './gastos.css'

export function GastosPage() {
  const { gastos, adicionar, remover } = useGastos()
  const [mes, setMes] = useState(mesAtual())
  const doMes = filtrarPorMes(gastos, mes)

  return (
    <main className="gastos-page">
      <h1>Controle de gastos</h1>
      <GastoForm
        onAdicionar={(g) => {
          adicionar(g)
          setMes(mesDe(g.data))
        }}
      />
      <section className="mes">
        <label>
          Mês
          <select value={mes} onChange={(e) => setMes(e.target.value)}>
            {mesesDisponiveis(gastos).map((m) => (
              <option key={m} value={m}>
                {formatarMes(m)}
              </option>
            ))}
          </select>
        </label>
        <GastoLista gastos={doMes} onRemover={remover} />
      </section>
      <TotaisPorCategoria gastos={doMes} />
    </main>
  )
}
