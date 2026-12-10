import { CATEGORIA_OUTROS, CATEGORIAS_PADRAO, type Categoria, type Gasto } from './types'

export const STORAGE_KEY = 'controle-gastos:gastos'
export const CATEGORIAS_KEY = 'controle-gastos:categorias'

function lerJSON(storage: Storage, chave: string): unknown {
  try {
    const bruto = storage.getItem(chave)
    return bruto ? JSON.parse(bruto) : null
  } catch {
    return null
  }
}

function ehCategoria(x: unknown): x is Categoria {
  if (typeof x !== 'object' || x === null) return false
  const c = x as Record<string, unknown>
  return typeof c.id === 'string' && typeof c.nome === 'string' && c.nome.trim() !== ''
}

/** Carrega as categorias salvas. Sem dados, usa as padrão. "Outros" sempre existe. */
export function carregarCategorias(storage: Storage = localStorage): Categoria[] {
  const dados = lerJSON(storage, CATEGORIAS_KEY)
  if (!Array.isArray(dados)) return [...CATEGORIAS_PADRAO]
  const vistos = new Set<string>()
  const categorias = dados.filter((c): c is Categoria => ehCategoria(c) && !vistos.has(c.id) && !!vistos.add(c.id))
  if (!vistos.has(CATEGORIA_OUTROS)) categorias.push({ id: CATEGORIA_OUTROS, nome: 'Outros' })
  return categorias
}

export function salvarCategorias(categorias: Categoria[], storage: Storage = localStorage): void {
  storage.setItem(CATEGORIAS_KEY, JSON.stringify(categorias))
}

/**
 * Lê um gasto salvo. Aceita o formato atual (categoriaId) e o do MVP, que guardava
 * o nome da categoria (ex.: categoria: 'Saúde'). Categoria desconhecida vira "Outros",
 * para não perder o gasto.
 */
function lerGasto(x: unknown, categorias: Categoria[]): Gasto | null {
  if (typeof x !== 'object' || x === null) return null
  const g = x as Record<string, unknown>
  if (
    typeof g.id !== 'string' ||
    typeof g.valorCentavos !== 'number' ||
    !Number.isFinite(g.valorCentavos) ||
    typeof g.data !== 'string' ||
    !/^\d{4}-\d{2}-\d{2}$/.test(g.data)
  )
    return null
  const ids = new Set(categorias.map((c) => c.id))
  let categoriaId = CATEGORIA_OUTROS
  if (typeof g.categoriaId === 'string' && ids.has(g.categoriaId)) categoriaId = g.categoriaId
  else if (typeof g.categoria === 'string') {
    const nome = g.categoria
    const achada = categorias.find((c) => c.nome === nome) ?? CATEGORIAS_PADRAO.find((c) => c.nome === nome)
    if (achada && ids.has(achada.id)) categoriaId = achada.id
  }
  return {
    id: g.id,
    valorCentavos: Math.round(g.valorCentavos),
    data: g.data,
    categoriaId,
    descricao: typeof g.descricao === 'string' ? g.descricao : '',
  }
}

export function carregarGastos(categorias: Categoria[], storage: Storage = localStorage): Gasto[] {
  const dados = lerJSON(storage, STORAGE_KEY)
  if (!Array.isArray(dados)) return []
  return dados.map((x) => lerGasto(x, categorias)).filter((g): g is Gasto => g !== null)
}

export function salvarGastos(gastos: Gasto[], storage: Storage = localStorage): void {
  storage.setItem(STORAGE_KEY, JSON.stringify(gastos))
}
