import { createContext, useContext } from 'react'
import type { Product } from '../catalog/catalog'

export type CartLine = { productId: string; variantId: string; quantity: number }
export type Panel = 'cart' | 'favorites' | 'search' | 'menu' | null
export type Shop = {
  cart: CartLine[]
  favorites: string[]
  panel: Panel
  setPanel: (panel: Panel) => void
  quickProduct: Product | null
  setQuickProduct: (product: Product | null) => void
  toggleFavorite: (id: string) => void
  addItem: (productId: string, variantId: string) => void
  setQuantity: (productId: string, variantId: string, quantity: number) => void
}

export const ShopContext = createContext<Shop | null>(null)

export function useShop() {
  const shop = useContext(ShopContext)
  if (!shop) throw new Error('ShopProvider es necesario para usar la tienda.')
  return shop
}
