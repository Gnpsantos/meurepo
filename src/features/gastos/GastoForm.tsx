import { useState, type FormEvent } from 'react'
import { CATEGORIAS, type Categoria, type NovoGasto } from './types'
import { dataISO, parseValor } from './utils'

interface Props {
  onAdicionar: (gasto: NovoGasto) => void
}

export function GastoForm({ onAdicionar }: Props) {
  const [valor, setValor] = useState('')
  const [data, setData] = useState(dataISO())
  const [categoria, setCategoria] = useState<Categoria>(CATEGORIAS[0])
  const [descricao, setDescricao] = useState('')
  const [erro, setErro] = useState<string | null>(null)

  function enviar(e: FormEvent) {
    e.preventDefault()
    const valorCentavos = parseValor(valor)
    if (valorCentavos === null) return setErro('Informe um valor maior que zero, por exemplo 12,50.')
    if (!data) return setErro('Informe a data.')
    onAdicionar({ valorCentavos, data, categoria, descricao: descricao.trim() })
    setValor('')
    setDescricao('')
    setErro(null)
  }

  return (
    <form className="gasto-form" onSubmit={enviar} noValidate>
      <h2>Novo gasto</h2>
      <label>
        Valor (R$)
        <input inputMode="decimal" placeholder="0,00" value={valor} onChange={(e) => setValor(e.target.value)} />
      </label>
      <label>
        Data
        <input type="date" value={data} onChange={(e) => setData(e.target.value)} />
      </label>
      <label>
        Categoria
        <select value={categoria} onChange={(e) => setCategoria(e.target.value as Categoria)}>
          {CATEGORIAS.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </label>
      <label>
        Descrição
        <input placeholder="Ex.: mercado" value={descricao} onChange={(e) => setDescricao(e.target.value)} />
      </label>
      {erro && (
        <p className="erro" role="alert">
          {erro}
        </p>
      )}
      <button type="submit">Adicionar</button>
    </form>
  )
}
