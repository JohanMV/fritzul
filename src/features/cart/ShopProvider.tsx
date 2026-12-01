import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { catalog } from '../catalog/catalogService'
import type { Product } from '../catalog/catalog'
import { ShopContext } from './shopContext'
import type { CartLine, Panel } from './shopContext'

const CART_KEY = 'fritzul-cart-v1'
const FAVORITES_KEY = 'fritzul-favorites-v1'

function readEntries(key: string): unknown[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(key) ?? '[]')
    return Array.isArray(value) ? value : []
  } catch {
    return []
  }
}

function updateLine(lines: CartLine[], productId: string, variantId: string, quantity: number) {
  const variant = catalog.get(productId)?.variants.find((item) => item.id === variantId)
  if (!variant || !Number.isSafeInteger(quantity)) return lines
  const nextQuantity = Math.min(variant.stock, quantity)
  const index = lines.findIndex((line) => line.productId === productId && line.variantId === variantId)
  if (nextQuantity < 1) return index < 0 ? lines : lines.filter((_, lineIndex) => lineIndex !== index)
  const next = { productId, variantId, quantity: nextQuantity }
  return index < 0 ? [...lines, next] : lines.map((line, lineIndex) => lineIndex === index ? next : line)
}

function initialCart() {
  return readEntries(CART_KEY).reduce<CartLine[]>((lines, entry) => {
    if (typeof entry !== 'object' || entry === null || !('productId' in entry) || !('variantId' in entry)
      || !('quantity' in entry) || typeof entry.productId !== 'string' || typeof entry.variantId !== 'string'
      || typeof entry.quantity !== 'number' || entry.quantity < 1) return lines
    return updateLine(lines, entry.productId, entry.variantId, entry.quantity)
  }, [])
}

function initialFavorites() {
  const ids = readEntries(FAVORITES_KEY).filter((id): id is string => typeof id === 'string' && !!catalog.get(id))
  return [...new Set(ids)]
}

function saveEntries(key: string, entries: unknown[]) {
  try {
    localStorage.setItem(key, JSON.stringify(entries))
  } catch {
    // La tienda sigue funcionando en memoria cuando el navegador bloquea el almacenamiento.
  }
}

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState(initialCart)
  const [favorites, setFavorites] = useState(initialFavorites)
  const [panel, setPanel] = useState<Panel>(null)
  const [quickProduct, setQuickProduct] = useState<Product | null>(null)

  useEffect(() => saveEntries(CART_KEY, cart), [cart])
  useEffect(() => saveEntries(FAVORITES_KEY, favorites), [favorites])

  function toggleFavorite(id: string) {
    setFavorites((ids) => ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id])
  }

  function setQuantity(productId: string, variantId: string, quantity: number) {
    setCart((lines) => updateLine(lines, productId, variantId, quantity))
  }

  function addItem(productId: string, variantId: string) {
    setCart((lines) => {
      const current = lines.find((line) => line.productId === productId && line.variantId === variantId)
      return updateLine(lines, productId, variantId, (current?.quantity ?? 0) + 1)
    })
    setQuickProduct(null)
    setPanel('cart')
  }

  return <ShopContext.Provider value={{
    cart, favorites, panel, setPanel, quickProduct, setQuickProduct, toggleFavorite, setQuantity, addItem,
  }}>{children}</ShopContext.Provider>
}
