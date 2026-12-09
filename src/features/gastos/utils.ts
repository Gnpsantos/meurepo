import { formatarMoeda } from '../../utils/moeda'
import type { Categoria, Gasto } from './types'

export function formatarBRL(centavos: number): string {
  return formatarMoeda(centavos / 100)
}

/** Converte "12,50", "12.50", "1.234,56" ou "R$ 10" em centavos. Retorna null se inválido. */
export function parseValor(texto: string): number | null {
  let s = texto.replace(/R\$\s?/i, '').replace(/\s/g, '')
  if (!s) return null
  if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.')
  if (!/^\d+(\.\d{1,2})?$/.test(s)) return null
  const centavos = Math.round(Number(s) * 100)
  return centavos > 0 ? centavos : null
}

/** "2026-12-09" -> "2026-12" */
export function mesDe(data: string): string {
  return data.slice(0, 7)
}

export function mesAtual(hoje = new Date()): string {
  return dataISO(hoje).slice(0, 7)
}

export function dataISO(d = new Date()): string {
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const dia = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${m}-${dia}`
}

export function formatarData(data: string): string {
  const [a, m, d] = data.split('-')
  return `${d}/${m}/${a}`
}

export function formatarMes(mes: string): string {
  const [a, m] = mes.split('-').map(Number)
  const nome = new Date(a, m - 1, 1).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })
  return nome.charAt(0).toUpperCase() + nome.slice(1)
}

export function filtrarPorMes(gastos: Gasto[], mes: string): Gasto[] {
  return gastos
    .filter((g) => mesDe(g.data) === mes)
    .sort((a, b) => b.data.localeCompare(a.data))
}

export function totaisPorCategoria(gastos: Gasto[]): { categoria: Categoria; totalCentavos: number }[] {
  const mapa = new Map<Categoria, number>()
  for (const g of gastos) mapa.set(g.categoria, (mapa.get(g.categoria) ?? 0) + g.valorCentavos)
  return [...mapa.entries()]
    .map(([categoria, totalCentavos]) => ({ categoria, totalCentavos }))
    .sort((a, b) => b.totalCentavos - a.totalCentavos)
}

/** Meses com gastos, mais o mês atual, do mais recente ao mais antigo. */
export function mesesDisponiveis(gastos: Gasto[], atual = mesAtual()): string[] {
  const set = new Set(gastos.map((g) => mesDe(g.data)))
  set.add(atual)
  return [...set].sort().reverse()
}
