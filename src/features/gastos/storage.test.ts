import { describe, expect, it } from 'vitest'
import { carregarGastos, salvarGastos, STORAGE_KEY } from './storage'
import type { Gasto } from './types'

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

const gasto: Gasto = { id: 'a', valorCentavos: 1250, data: '2026-12-09', categoria: 'Saúde', descricao: 'farmácia' }

describe('storage', () => {
  it('salva e carrega', () => {
    const s = memoria()
    salvarGastos([gasto], s)
    expect(carregarGastos(s)).toEqual([gasto])
  })

  it('retorna lista vazia sem dados ou com JSON inválido', () => {
    const s = memoria()
    expect(carregarGastos(s)).toEqual([])
    s.setItem(STORAGE_KEY, '{quebrado')
    expect(carregarGastos(s)).toEqual([])
  })

  it('descarta itens malformados', () => {
    const s = memoria()
    s.setItem(STORAGE_KEY, JSON.stringify([gasto, { id: 'b' }, { ...gasto, id: 'c', categoria: 'Xyz' }]))
    expect(carregarGastos(s)).toEqual([gasto])
  })
})
