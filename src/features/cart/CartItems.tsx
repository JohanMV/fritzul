import { ArrowRight, Heart, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { catalog } from '../catalog/catalogService'
import { price, variantColor } from '../catalog/catalog'
import { useShop } from './shopContext'

export function CartItems() {
  const { cart, setQuantity, setPanel } = useShop()

  return (
    <ul className="item-list">
      {cart.map((line) => {
        const product = catalog.get(line.productId)
        const variant = product?.variants.find((item) => item.id === line.variantId)
        if (!product || !variant) return null
        const color = variantColor(product, variant)
        return (
          <li className="line-item" key={line.variantId}>
            <Link to={`/producto/${product.id}`} onClick={() => setPanel(null)} className="line-image">
              <img src={color.image} alt={`${product.name}, ${color.name}`} width="92" height="92"/>
            </Link>
            <div className="line-details">
              <Link to={`/producto/${product.id}`} onClick={() => setPanel(null)}>{product.name}</Link>
              <p>{color.name}{variant.size !== 'Única' && ` · EU ${variant.size}`}</p>
              <div className="quantity" aria-label="Cantidad">
                <button className="icon-button" type="button" onClick={() => setQuantity(line.productId, line.variantId, line.quantity - 1)} aria-label={`Reducir cantidad: ${product.name}`}><Minus size={15}/></button>
                <output aria-live="polite">{line.quantity}</output>
                <button className="icon-button" type="button" disabled={line.quantity >= variant.stock} onClick={() => setQuantity(line.productId, line.variantId, line.quantity + 1)} aria-label={`Aumentar cantidad: ${product.name}`}><Plus size={15}/></button>
              </div>
            </div>
            <div className="line-end">
              <strong>{price(product.price * line.quantity)}</strong>
              <button className="icon-button" type="button" onClick={() => setQuantity(line.productId, line.variantId, 0)} aria-label={`Quitar ${product.name} de la bolsa`}><Trash2 size={17}/></button>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

export function EmptyShop({ favorites = false }: { favorites?: boolean }) {
  const { setPanel } = useShop()
  return (
    <div className="shop-empty">
      {favorites ? <Heart size={30}/> : <ShoppingBag size={30}/>}
      <p>{favorites ? 'Aún no has guardado favoritos.' : 'Tu bolsa está vacía.'}</p>
      <Link to="/catalogo" className="button button-dark" onClick={() => setPanel(null)}>Explorar catálogo <ArrowRight size={17}/></Link>
    </div>
  )
}
