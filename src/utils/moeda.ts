const formatador = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

/** Formata um valor numérico como moeda brasileira (ex.: R$ 12,50). */
export function formatarMoeda(valor: number): string {
  return formatador.format(valor)
}
