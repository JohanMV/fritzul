export type Category = 'mujer' | 'hombre' | 'accesorios'
export type Collection = Category | 'novedades' | 'ofertas'
export type Variant = { id: string; size: string; stock: number; colorId?: string }
export type ProductColor = { id: string; name: string; hex: string; image: string }
export type Product = {
  id: string
  name: string
  category: Category
  type: string
  description: string
  price: number
  color: { name: string; hex: string }
  colors?: ProductColor[]
  image: string
  detailImage?: string
  variants: Variant[]
  featured?: boolean
  isNew?: boolean
  offer?: { label: string; previousPrice: number }
}

export function variantColor(product: Product, variant: Variant) {
  return product.colors?.find((color) => color.id === variant.colorId) ?? { ...product.color, image: product.image }
}

export const media = (name: string) => `/media/${name}.webp`
export const price = (amount: number) => new Intl.NumberFormat('es-PE', {
  style: 'currency', currency: 'PEN',
}).format(amount)

export const categories = [
  { id: 'mujer', name: 'Mujer', image: 'mujer', alt: 'Mocasines negros con medias marfil sobre escalones de piedra' },
  { id: 'hombre', name: 'Hombre', image: 'hombre', alt: 'Zapatos Derby de cuero castaño y pantalón de vestir' },
  { id: 'accesorios', name: 'Accesorios', image: 'accesorios', alt: 'Cartera de cuero vino sobre un pedestal rosa' },
] as const

export type CatalogFilters = {
  collection?: Collection
  query?: string
  size?: string
  color?: string
  maxPrice?: number
}

export interface CatalogService {
  list(filters?: CatalogFilters): readonly Product[]
  get(id: string): Product | undefined
}
