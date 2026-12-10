import { describe, expect, it } from 'vitest'
import { adicionarCategoria, COR_OUTROS, corDaCategoria, CORES_CATEGORIA, nomeDaCategoria, removerCategoria, renomearCategoria, validarNome } from './categorias'
import { CATEGORIAS_PADRAO, type Gasto } from './types'

const padrao = [...CATEGORIAS_PADRAO]
const g = (id: string, categoriaId: string): Gasto => ({ id, categoriaId, valorCentavos: 100, data: '2026-12-01', descricao: '' })

describe('validarNome', () => {
  it('aceita nome novo', () => expect(validarNome('Pets', padrao)).toBeNull())
  it('rejeita vazio e muito longo', () => {
    expect(validarNome('   ', padrao)).toMatch(/Informe/)
    expect(validarNome('x'.repeat(41), padrao)).toMatch(/40/)
  })
  it('rejeita nome repetido, ignorando maiúsculas e espaços', () => {
    expect(validarNome(' lazer ', padrao)).toMatch(/Já existe/)
  })
  it('permite manter o próprio nome ao renomear', () => {
    expect(validarNome('LAZER', padrao, 'lazer')).toBeNull()
  })
})

describe('operações de categoria', () => {
  it('cria com nome sem espaços nas pontas', () => {
    expect(adicionarCategoria(padrao, ' Pets ', 'p1').at(-1)).toEqual({ id: 'p1', nome: 'Pets' })
  })

  it('renomeia mantendo o id', () => {
    const r = renomearCategoria(padrao, 'lazer', 'Diversão')
    expect(r.find((c) => c.id === 'lazer')?.nome).toBe('Diversão')
    expect(nomeDaCategoria(r, 'lazer')).toBe('Diversão')
  })

  it('remove e move os gastos dela para "Outros"', () => {
    const gastos = [g('1', 'lazer'), g('2', 'saude')]
    const r = removerCategoria(padrao, gastos, 'lazer')
    expect(r.categorias.some((c) => c.id === 'lazer')).toBe(false)
    expect(r.gastos.map((x) => x.categoriaId)).toEqual(['outros', 'saude'])
  })

  it('não remove "Outros"', () => {
    const gastos = [g('1', 'outros')]
    const r = removerCategoria(padrao, gastos, 'outros')
    expect(r.categorias).toBe(padrao)
    expect(r.gastos).toBe(gastos)
  })
})

describe('corDaCategoria', () => {
  it('dá cores diferentes às primeiras categorias e cinza a "Outros"', () => {
    expect(corDaCategoria(padrao, 'alimentacao')).toBe(CORES_CATEGORIA[0])
    expect(corDaCategoria(padrao, 'transporte')).toBe(CORES_CATEGORIA[1])
    expect(corDaCategoria(padrao, 'outros')).toBe(COR_OUTROS)
    expect(corDaCategoria(padrao, 'nao-existe')).toBe(COR_OUTROS)
  })
  it('repete as cores quando há mais categorias que cores', () => {
    const muitas = Array.from({ length: 10 }, (_, i) => ({ id: `c${i}`, nome: `C${i}` }))
    expect(corDaCategoria(muitas, 'c8')).toBe(CORES_CATEGORIA[0])
  })
})
