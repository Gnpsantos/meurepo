import { describe, expect, it } from 'vitest'
import { formatarMoeda } from './moeda'

describe('formatarMoeda', () => {
  it('formata valores em reais', () => {
    // Intl usa espaço não separável entre "R$" e o número.
    expect(formatarMoeda(12.5).replace(/\s/g, ' ')).toBe('R$ 12,50')
  })
})
