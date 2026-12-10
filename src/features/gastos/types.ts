export interface Categoria {
  id: string
  nome: string
}

/** Id da categoria que não pode ser removida e recebe os gastos de categorias removidas. */
export const CATEGORIA_OUTROS = 'outros'

export const CATEGORIAS_PADRAO: readonly Categoria[] = [
  { id: 'alimentacao', nome: 'Alimentação' },
  { id: 'transporte', nome: 'Transporte' },
  { id: 'moradia', nome: 'Moradia' },
  { id: 'saude', nome: 'Saúde' },
  { id: 'lazer', nome: 'Lazer' },
  { id: 'educacao', nome: 'Educação' },
  { id: CATEGORIA_OUTROS, nome: 'Outros' },
]

export interface Gasto {
  id: string
  /** Valor em centavos, para evitar erros de arredondamento. */
  valorCentavos: number
  /** Data no formato AAAA-MM-DD. */
  data: string
  categoriaId: string
  descricao: string
}

export type NovoGasto = Omit<Gasto, 'id'>
