import { formatarMoeda } from './utils/moeda'

function App() {
  // Placeholder: as telas de cadastro e lista entram em src/features/gastos/.
  return (
    <main className="app">
      <header>
        <h1>Controle de Gastos</h1>
        <p>Total do mês: {formatarMoeda(0)}</p>
      </header>
      <section>
        <p>Nenhum gasto cadastrado ainda.</p>
      </section>
    </main>
  )
}

export default App
