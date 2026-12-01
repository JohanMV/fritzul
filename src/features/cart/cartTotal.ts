import { catalog } from '../catalog/catalogService'
import type { CartLine } from './shopContext'

export function cartTotal(cart: CartLine[]) {
  return cart.reduce((sum, line) => sum + (catalog.get(line.productId)?.price ?? 0) * line.quantity, 0)
}
