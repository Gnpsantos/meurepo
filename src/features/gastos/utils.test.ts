import { describe, expect, it } from 'vitest'
import type { Gasto } from './types'
import { filtrarPorMes, formatarBRL, mesesDisponiveis, parseValor, totaisPorCategoria } from './utils'

const g = (id: string, data: string, categoria: Gasto['categoria'], valorCentavos: number): Gasto => ({
  id, data, categoria, valorCentavos, descricao: '',
})

describe('parseValor', () => {
  it.each([
    ['12,50', 1250], ['12.5', 1250], ['1.234,56', 123456], ['R$ 10', 1000], [' 7 ', 700],
  ])('%s -> %d centavos', (txt, esperado) => expect(parseValor(txt)).toBe(esperado))

  it.each(['', 'abc', '0', '-5', '1,234', '12,345'])('rejeita %j', (txt) => expect(parseValor(txt)).toBeNull())
})

describe('formatarBRL', () => {
  it('formata centavos em reais', () => expect(formatarBRL(123456).replace(/\s/g, ' ')).toBe('R$ 1.234,56'))
})

const gastos = [
  g('1', '2026-12-01', 'Alimentação', 1000),
  g('2', '2026-12-15', 'Transporte', 500),
  g('3', '2026-12-10', 'Alimentação', 2500),
  g('4', '2026-11-30', 'Lazer', 9999),
]

describe('filtrarPorMes', () => {
  it('mantém só o mês pedido, do mais recente ao mais antigo', () => {
    expect(filtrarPorMes(gastos, '2026-12').map((x) => x.id)).toEqual(['2', '3', '1'])
    expect(filtrarPorMes(gastos, '2026-10')).toEqual([])
  })
})

describe('totaisPorCategoria', () => {
  it('soma por categoria, maior primeiro', () => {
    expect(totaisPorCategoria(filtrarPorMes(gastos, '2026-12'))).toEqual([
      { categoria: 'Alimentação', totalCentavos: 3500 },
      { categoria: 'Transporte', totalCentavos: 500 },
    ])
  })
})

describe('mesesDisponiveis', () => {
  it('inclui o mês atual e ordena do mais recente', () => {
    expect(mesesDisponiveis(gastos, '2027-01')).toEqual(['2027-01', '2026-12', '2026-11'])
  })
})
