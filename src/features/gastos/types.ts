export const CATEGORIAS = [
  'Alimentação',
  'Transporte',
  'Moradia',
  'Saúde',
  'Lazer',
  'Educação',
  'Outros',
] as const

export type Categoria = (typeof CATEGORIAS)[number]

export interface Gasto {
  id: string
  /** Valor em centavos, para evitar erros de arredondamento. */
  valorCentavos: number
  /** Data no formato AAAA-MM-DD. */
  data: string
  categoria: Categoria
  descricao: string
}

export type NovoGasto = Omit<Gasto, 'id'>
