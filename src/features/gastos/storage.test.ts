import { describe, expect, it } from 'vitest'
import { CATEGORIAS_KEY, carregarCategorias, carregarGastos, salvarCategorias, salvarGastos, STORAGE_KEY } from './storage'
import { CATEGORIAS_PADRAO, type Categoria, type Gasto } from './types'

function memoria(): Storage {
  const m = new Map<string, string>()
  return {
    get length() { return m.size },
    clear: () => m.clear(),
    getItem: (k) => m.get(k) ?? null,
    key: (i) => [...m.keys()][i] ?? null,
    removeItem: (k) => void m.delete(k),
    setItem: (k, v) => void m.set(k, v),
  }
}

const padrao = [...CATEGORIAS_PADRAO]
const gasto: Gasto = { id: 'a', valorCentavos: 1250, data: '2026-12-09', categoriaId: 'saude', descricao: 'farmácia' }

describe('categorias no storage', () => {
  it('usa as padrão quando não há nada salvo ou o JSON é inválido', () => {
    const s = memoria()
    expect(carregarCategorias(s)).toEqual(padrao)
    s.setItem(CATEGORIAS_KEY, '{quebrado')
    expect(carregarCategorias(s)).toEqual(padrao)
  })

  it('salva e carrega categorias personalizadas', () => {
    const s = memoria()
    const cats: Categoria[] = [...padrao, { id: 'x1', nome: 'Pets' }]
    salvarCategorias(cats, s)
    expect(carregarCategorias(s)).toEqual(cats)
  })

  it('garante "Outros" e descarta itens malformados ou repetidos', () => {
    const s = memoria()
    s.setItem(CATEGORIAS_KEY, JSON.stringify([{ id: 'a', nome: 'A' }, { id: 'a', nome: 'B' }, { id: 'b' }, { id: 'c', nome: ' ' }]))
    expect(carregarCategorias(s)).toEqual([{ id: 'a', nome: 'A' }, { id: 'outros', nome: 'Outros' }])
  })
})

describe('gastos no storage', () => {
  it('salva e carrega', () => {
    const s = memoria()
    salvarGastos([gasto], s)
    expect(carregarGastos(padrao, s)).toEqual([gasto])
  })

  it('retorna lista vazia sem dados ou com JSON inválido', () => {
    const s = memoria()
    expect(carregarGastos(padrao, s)).toEqual([])
    s.setItem(STORAGE_KEY, '{quebrado')
    expect(carregarGastos(padrao, s)).toEqual([])
  })

  it('descarta itens malformados', () => {
    const s = memoria()
    s.setItem(STORAGE_KEY, JSON.stringify([gasto, { id: 'b' }, { ...gasto, id: 'c', data: 'ontem' }]))
    expect(carregarGastos(padrao, s)).toEqual([gasto])
  })

  it('migra gastos do formato do MVP (nome da categoria) sem perder nenhum', () => {
    const s = memoria()
    const antigos = [
      { id: '1', valorCentavos: 1000, data: '2026-12-01', categoria: 'Alimentação', descricao: 'mercado' },
      { id: '2', valorCentavos: 500, data: '2026-12-02', categoria: 'Saúde', descricao: '' },
      { id: '3', valorCentavos: 700, data: '2026-12-03', categoria: 'Desconhecida', descricao: 'x' },
    ]
    s.setItem(STORAGE_KEY, JSON.stringify(antigos))
    expect(carregarGastos(padrao, s).map((g) => [g.id, g.categoriaId])).toEqual([
      ['1', 'alimentacao'],
      ['2', 'saude'],
      ['3', 'outros'],
    ])
    expect(carregarGastos(padrao, s)[0]).not.toHaveProperty('categoria')
  })

  it('migra pelo nome mesmo se a categoria padrão foi renomeada', () => {
    const s = memoria()
    const cats = padrao.map((c) => (c.id === 'saude' ? { ...c, nome: 'Saúde e farmácia' } : c))
    s.setItem(STORAGE_KEY, JSON.stringify([{ id: '1', valorCentavos: 1, data: '2026-12-01', categoria: 'Saúde', descricao: '' }]))
    expect(carregarGastos(cats, s)[0].categoriaId).toBe('saude')
  })

  it('manda para "Outros" gasto cuja categoria não existe mais', () => {
    const s = memoria()
    salvarGastos([{ ...gasto, categoriaId: 'sumiu' }], s)
    expect(carregarGastos(padrao, s)[0].categoriaId).toBe('outros')
  })
})
