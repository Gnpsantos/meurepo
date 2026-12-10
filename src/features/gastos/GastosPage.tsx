import { useState } from 'react'
import { CategoriasPanel } from './CategoriasPanel'
import { GastoForm } from './GastoForm'
import { GastoLista } from './GastoLista'
import { TotaisPorCategoria } from './TotaisPorCategoria'
import { useGastos } from './useGastos'
import { filtrarPorMes, formatarMes, mesAtual, mesDe, mesesDisponiveis } from './utils'
import './gastos.css'

export function GastosPage() {
  const g = useGastos()
  const [mes, setMes] = useState(mesAtual())
  const [editandoId, setEditandoId] = useState<string | null>(null)
  const doMes = filtrarPorMes(g.gastos, mes)
  const editando = g.gastos.find((x) => x.id === editandoId)

  return (
    <main className="gastos-page">
      <h1>Controle de gastos</h1>
      <GastoForm
        key={editando?.id ?? 'novo'}
        categorias={g.categorias}
        editando={editando}
        onSalvar={(dados) => {
          if (editando) {
            g.atualizar(editando.id, dados)
            setEditandoId(null)
          } else g.adicionar(dados)
          setMes(mesDe(dados.data))
        }}
        onCancelar={() => setEditandoId(null)}
      />
      <section className="mes">
        <label>
          Mês
          <select value={mes} onChange={(e) => setMes(e.target.value)}>
            {mesesDisponiveis(g.gastos).map((m) => (
              <option key={m} value={m}>
                {formatarMes(m)}
              </option>
            ))}
          </select>
        </label>
        <GastoLista
          gastos={doMes}
          categorias={g.categorias}
          editandoId={editando?.id}
          onEditar={(id) => {
            setEditandoId(id)
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          onRemover={(id) => {
            if (id === editandoId) setEditandoId(null)
            g.remover(id)
          }}
        />
      </section>
      <TotaisPorCategoria gastos={doMes} categorias={g.categorias} />
      <CategoriasPanel
        categorias={g.categorias}
        gastos={g.gastos}
        onCriar={g.criarCategoria}
        onRenomear={g.renomearCategoria}
        onRemover={g.removerCategoria}
      />
    </main>
  )
}
