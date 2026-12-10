import { CATEGORIA_OUTROS, type Categoria, type Gasto } from './types'

export const LIMITE_NOME = 40

const normalizar = (nome: string) => nome.trim().toLocaleLowerCase('pt-BR')

/** Retorna uma mensagem de erro, ou null se o nome serve. `ignorarId` permite manter o próprio nome ao renomear. */
export function validarNome(nome: string, categorias: Categoria[], ignorarId?: string): string | null {
  const limpo = nome.trim()
  if (!limpo) return 'Informe o nome da categoria.'
  if (limpo.length > LIMITE_NOME) return `Use no máximo ${LIMITE_NOME} caracteres.`
  if (categorias.some((c) => c.id !== ignorarId && normalizar(c.nome) === normalizar(limpo)))
    return 'Já existe uma categoria com esse nome.'
  return null
}

export function adicionarCategoria(categorias: Categoria[], nome: string, id: string): Categoria[] {
  return [...categorias, { id, nome: nome.trim() }]
}

export function renomearCategoria(categorias: Categoria[], id: string, nome: string): Categoria[] {
  return categorias.map((c) => (c.id === id ? { ...c, nome: nome.trim() } : c))
}

/** Remove a categoria e move os gastos dela para "Outros". "Outros" não pode ser removida. */
export function removerCategoria(
  categorias: Categoria[],
  gastos: Gasto[],
  id: string,
): { categorias: Categoria[]; gastos: Gasto[] } {
  if (id === CATEGORIA_OUTROS) return { categorias, gastos }
  return {
    categorias: categorias.filter((c) => c.id !== id),
    gastos: gastos.map((g) => (g.categoriaId === id ? { ...g, categoriaId: CATEGORIA_OUTROS } : g)),
  }
}

export function nomeDaCategoria(categorias: Categoria[], id: string): string {
  return categorias.find((c) => c.id === id)?.nome ?? 'Outros'
}

/** Cores das categorias, na ordem em que aparecem. "Outros" é sempre cinza. */
export const CORES_CATEGORIA = ['#6366f1', '#f59e0b', '#10b981', '#ef4444', '#ec4899', '#06b6d4', '#8b5cf6', '#84cc16']
export const COR_OUTROS = '#94a3b8'

export function corDaCategoria(categorias: Categoria[], id: string): string {
  if (id === CATEGORIA_OUTROS) return COR_OUTROS
  const i = categorias.filter((c) => c.id !== CATEGORIA_OUTROS).findIndex((c) => c.id === id)
  return i < 0 ? COR_OUTROS : CORES_CATEGORIA[i % CORES_CATEGORIA.length]
}
