import { useState, type FormEvent } from 'react'
import type { Categoria, Gasto, NovoGasto } from './types'
import { centavosParaTexto, dataISO, parseValor } from './utils'

interface Props {
  categorias: Categoria[]
  /** Gasto em edição. Sem ele, o formulário cadastra um novo gasto. */
  editando?: Gasto
  onSalvar: (gasto: NovoGasto) => void
  onCancelar?: () => void
}

/** Use `key` com o id do gasto em edição para reiniciar os campos ao trocar de gasto. */
export function GastoForm({ categorias, editando, onSalvar, onCancelar }: Props) {
  const [valor, setValor] = useState(editando ? centavosParaTexto(editando.valorCentavos) : '')
  const [data, setData] = useState(editando?.data ?? dataISO())
  const [categoriaId, setCategoriaId] = useState(editando?.categoriaId ?? categorias[0]?.id ?? '')
  const [descricao, setDescricao] = useState(editando?.descricao ?? '')
  const [erro, setErro] = useState<string | null>(null)

  // Se a categoria escolhida foi removida, cai para a primeira disponível.
  const categoriaValida = categorias.some((c) => c.id === categoriaId) ? categoriaId : (categorias[0]?.id ?? '')

  function enviar(e: FormEvent) {
    e.preventDefault()
    const valorCentavos = parseValor(valor)
    if (valorCentavos === null) return setErro('Informe um valor maior que zero, por exemplo 12,50.')
    if (!data) return setErro('Informe a data.')
    onSalvar({ valorCentavos, data, categoriaId: categoriaValida, descricao: descricao.trim() })
    if (!editando) {
      setValor('')
      setDescricao('')
    }
    setErro(null)
  }

  return (
    <form id="gasto-form" className={`cartao gasto-form${editando ? ' editando' : ''}`} onSubmit={enviar} noValidate>
      <h2>{editando ? 'Editar gasto' : 'Novo gasto'}</h2>
      <label className="campo-valor">
        Valor
        <span className="com-prefixo">
          <span aria-hidden>R$</span>
          <input id="campo-valor" inputMode="decimal" placeholder="0,00" value={valor} onChange={(e) => setValor(e.target.value)} />
        </span>
      </label>
      <label>
        Data
        <input type="date" value={data} onChange={(e) => setData(e.target.value)} />
      </label>
      <label>
        Categoria
        <select value={categoriaValida} onChange={(e) => setCategoriaId(e.target.value)}>
          {categorias.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nome}
            </option>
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
      <div className="acoes">
        <button type="submit" className="primario">{editando ? 'Salvar alterações' : 'Adicionar'}</button>
        {editando && onCancelar && (
          <button type="button" className="secundario" onClick={onCancelar}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  )
}
