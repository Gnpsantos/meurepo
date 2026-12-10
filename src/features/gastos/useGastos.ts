import { useEffect, useState } from 'react'
import { adicionarCategoria, removerCategoria, renomearCategoria } from './categorias'
import { carregarCategorias, carregarGastos, salvarCategorias, salvarGastos } from './storage'
import type { Categoria, Gasto, NovoGasto } from './types'

function novoId(): string {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

interface Estado {
  categorias: Categoria[]
  gastos: Gasto[]
}

function carregar(): Estado {
  const categorias = carregarCategorias()
  return { categorias, gastos: carregarGastos(categorias) }
}

export function useGastos() {
  const [{ categorias, gastos }, setEstado] = useState<Estado>(carregar)

  useEffect(() => salvarCategorias(categorias), [categorias])
  useEffect(() => salvarGastos(gastos), [gastos])

  const setGastos = (f: (g: Gasto[]) => Gasto[]) => setEstado((e) => ({ ...e, gastos: f(e.gastos) }))
  const setCategorias = (f: (c: Categoria[]) => Categoria[]) => setEstado((e) => ({ ...e, categorias: f(e.categorias) }))

  return {
    gastos,
    categorias,
    adicionar: (novo: NovoGasto) => setGastos((atual) => [...atual, { ...novo, id: novoId() }]),
    atualizar: (id: string, dados: NovoGasto) =>
      setGastos((atual) => atual.map((g) => (g.id === id ? { ...dados, id } : g))),
    remover: (id: string) => setGastos((atual) => atual.filter((g) => g.id !== id)),
    criarCategoria: (nome: string) => setCategorias((atual) => adicionarCategoria(atual, nome, novoId())),
    renomearCategoria: (id: string, nome: string) => setCategorias((atual) => renomearCategoria(atual, id, nome)),
    removerCategoria: (id: string) => setEstado((e) => removerCategoria(e.categorias, e.gastos, id)),
  }
}
