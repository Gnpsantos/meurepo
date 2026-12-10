import { useState } from 'react'
import { CategoriasPanel } from './CategoriasPanel'
import { GastoForm } from './GastoForm'
import { GastoLista } from './GastoLista'
import { IconeMais } from './Icones'
import { Resumo } from './Resumo'
import { TotaisPorCategoria } from './TotaisPorCategoria'
import { useGastos } from './useGastos'
import { filtrarPorMes, mesAtual, mesDe } from './utils'
import './gastos.css'

function irParaFormulario() {
  document.getElementById('gasto-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  document.getElementById('campo-valor')?.focus({ preventScroll: true })
}

export function GastosPage() {
  const g = useGastos()
  const [mes, setMes] = useState(mesAtual())
  const [editandoId, setEditandoId] = useState<string | null>(null)
  const doMes = filtrarPorMes(g.gastos, mes)
  const editando = g.gastos.find((x) => x.id === editandoId)

  return (
    <main className="gastos-page">
      <header className="topo">
        <h1>Controle de gastos</h1>
      </header>
      <Resumo mes={mes} gastosDoMes={doMes} todosGastos={g.gastos} onMudarMes={setMes} />
      <div className="coluna-form">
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
      </div>
      <div className="coluna-lista">
        <GastoLista
          gastos={doMes}
          categorias={g.categorias}
          editandoId={editando?.id}
          onEditar={(id) => {
            setEditandoId(id)
            setTimeout(irParaFormulario)
          }}
          onRemover={(id) => {
            if (id === editandoId) setEditandoId(null)
            g.remover(id)
          }}
        />
      </div>
      <div className="coluna-totais">
        <TotaisPorCategoria gastos={doMes} categorias={g.categorias} />
        <CategoriasPanel
          categorias={g.categorias}
          gastos={g.gastos}
          onCriar={g.criarCategoria}
          onRenomear={g.renomearCategoria}
          onRemover={g.removerCategoria}
        />
      </div>
      <button type="button" className="fab" onClick={irParaFormulario} aria-label="Novo gasto">
        <IconeMais />
      </button>
    </main>
  )
}
