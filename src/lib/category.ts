import type { Product } from '../types'

/** Perfumes do segmento "Unissex" aparecem nas duas categorias de perfume com um único cadastro (estoque único). */
export const UNISSEX = 'Unissex'
const isPerfumeCat = (id: string) => id.startsWith('perfumes-')

export const inCategory = (p: Pick<Product, 'category_id' | 'segment'>, cat: string) =>
  p.category_id === cat || (p.segment === UNISSEX && isPerfumeCat(cat) && isPerfumeCat(p.category_id))
