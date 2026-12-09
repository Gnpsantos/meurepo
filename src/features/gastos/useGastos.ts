import { useEffect, useState } from 'react'
import { carregarGastos, salvarGastos } from './storage'
import type { Gasto, NovoGasto } from './types'

function novoId(): string {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

export function useGastos() {
  const [gastos, setGastos] = useState<Gasto[]>(() => carregarGastos())

  useEffect(() => {
    salvarGastos(gastos)
  }, [gastos])

  const adicionar = (novo: NovoGasto) => setGastos((atual) => [...atual, { ...novo, id: novoId() }])
  const remover = (id: string) => setGastos((atual) => atual.filter((g) => g.id !== id))

  return { gastos, adicionar, remover }
}
