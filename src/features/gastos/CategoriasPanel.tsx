import { useState, type FormEvent } from 'react'
import { IconeEditar, IconeLixeira } from './Icones'
import { corDaCategoria, LIMITE_NOME, validarNome } from './categorias'
import { CATEGORIA_OUTROS, type Categoria, type Gasto } from './types'

interface Props {
  categorias: Categoria[]
  gastos: Gasto[]
  onCriar: (nome: string) => void
  onRenomear: (id: string, nome: string) => void
  onRemover: (id: string) => void
}

function ItemCategoria({
  categoria,
  categorias,
  emUso,
  onRenomear,
  onRemover,
}: {
  categoria: Categoria
  categorias: Categoria[]
  emUso: number
  onRenomear: (nome: string) => void
  onRemover: () => void
}) {
  const [editando, setEditando] = useState(false)
  const [nome, setNome] = useState(categoria.nome)
  const [erro, setErro] = useState<string | null>(null)
  const protegida = categoria.id === CATEGORIA_OUTROS

  function salvar(e: FormEvent) {
    e.preventDefault()
    const problema = validarNome(nome, categorias, categoria.id)
    if (problema) return setErro(problema)
    onRenomear(nome)
    setEditando(false)
    setErro(null)
  }

  function remover() {
    const aviso =
      emUso > 0
        ? `Remover "${categoria.nome}"? ${emUso} gasto(s) dessa categoria vão para "Outros".`
        : `Remover "${categoria.nome}"?`
    if (window.confirm(aviso)) onRemover()
  }

  if (editando)
    return (
      <li>
        <form className="categoria-edicao" onSubmit={salvar} noValidate>
          <input
            aria-label={`Novo nome para ${categoria.nome}`}
            value={nome}
            maxLength={LIMITE_NOME}
            autoFocus
            onChange={(e) => setNome(e.target.value)}
          />
          <button type="submit" className="primario">Salvar</button>
          <button
            type="button"
            className="secundario"
            onClick={() => {
              setEditando(false)
              setNome(categoria.nome)
              setErro(null)
            }}
          >
            Cancelar
          </button>
          {erro && (
            <p className="erro" role="alert">
              {erro}
            </p>
          )}
        </form>
      </li>
    )

  return (
    <li>
      <span className="nome-categoria">
        <span className="ponto" style={{ background: corDaCategoria(categorias, categoria.id) }} aria-hidden />
        {categoria.nome}
        {emUso > 0 && <small> · {emUso} gasto(s)</small>}
      </span>
      <span className="acoes-linha">
        <button type="button" className="icone" onClick={() => setEditando(true)} aria-label={`Renomear ${categoria.nome}`} title="Renomear">
          <IconeEditar />
        </button>
        {!protegida && (
          <button type="button" className="icone perigo" onClick={remover} aria-label={`Remover categoria ${categoria.nome}`} title="Remover">
            <IconeLixeira />
          </button>
        )}
      </span>
    </li>
  )
}

export function CategoriasPanel({ categorias, gastos, onCriar, onRenomear, onRemover }: Props) {
  const [nome, setNome] = useState('')
  const [erro, setErro] = useState<string | null>(null)

  const usoPorId = new Map<string, number>()
  for (const g of gastos) usoPorId.set(g.categoriaId, (usoPorId.get(g.categoriaId) ?? 0) + 1)

  function criar(e: FormEvent) {
    e.preventDefault()
    const problema = validarNome(nome, categorias)
    if (problema) return setErro(problema)
    onCriar(nome)
    setNome('')
    setErro(null)
  }

  return (
    <section className="cartao categorias" aria-label="Categorias">
      <details>
        <summary>
          <h2>Gerenciar categorias</h2>
        </summary>
        <ul>
          {categorias.map((c) => (
            <ItemCategoria
              key={c.id}
              categoria={c}
              categorias={categorias}
              emUso={usoPorId.get(c.id) ?? 0}
              onRenomear={(n) => onRenomear(c.id, n)}
              onRemover={() => onRemover(c.id)}
            />
          ))}
        </ul>
        <form className="categoria-nova" onSubmit={criar} noValidate>
          <label>
            Nova categoria
            <input placeholder="Ex.: Pets" value={nome} maxLength={LIMITE_NOME} onChange={(e) => setNome(e.target.value)} />
          </label>
          <button type="submit" className="primario">Criar</button>
          {erro && (
            <p className="erro" role="alert">
              {erro}
            </p>
          )}
        </form>
        <p className="dica">Ao remover uma categoria, os gastos dela passam para "Outros", que não pode ser removida.</p>
      </details>
    </section>
  )
}
