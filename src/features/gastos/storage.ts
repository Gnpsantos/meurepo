import { CATEGORIAS, type Gasto } from './types'

export const STORAGE_KEY = 'controle-gastos:gastos'

function ehGasto(x: unknown): x is Gasto {
  if (typeof x !== 'object' || x === null) return false
  const g = x as Record<string, unknown>
  return (
    typeof g.id === 'string' &&
    typeof g.valorCentavos === 'number' &&
    typeof g.data === 'string' &&
    typeof g.descricao === 'string' &&
    (CATEGORIAS as readonly unknown[]).includes(g.categoria)
  )
}

export function carregarGastos(storage: Storage = localStorage): Gasto[] {
  try {
    const bruto = storage.getItem(STORAGE_KEY)
    if (!bruto) return []
    const dados: unknown = JSON.parse(bruto)
    return Array.isArray(dados) ? dados.filter(ehGasto) : []
  } catch {
    return []
  }
}

export function salvarGastos(gastos: Gasto[], storage: Storage = localStorage): void {
  storage.setItem(STORAGE_KEY, JSON.stringify(gastos))
}
