import { ArrowUpRight, Heart, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useShop } from '../cart/shopContext'
import { price } from './catalog'
import type { Product } from './catalog'

export function FavoriteButton({ product, className = '' }: { product: Product; className?: string }) {
  const { favorites, toggleFavorite } = useShop()
  const selected = favorites.includes(product.id)
  return (
    <button type="button" className={`icon-button favorite-button ${className}`} aria-pressed={selected}
      aria-label={`${selected ? 'Quitar de' : 'Guardar en'} favoritos: ${product.name}`}
      onClick={() => toggleFavorite(product.id)}>
      <Heart size={20} fill={selected ? 'currentColor' : 'none'} />
    </button>
  )
}

export function ProductCard({ product }: { product: Product }) {
  const { setQuickProduct } = useShop()
  const soldOut = product.variants.every((variant) => variant.stock === 0)
  const badge = soldOut ? 'Agotado' : product.offer?.label ?? (product.isNew ? 'Novedad' : null)

  return (
    <article className="product-card">
      <div className="product-visual">
        <Link to={`/producto/${product.id}`} aria-label={`Ver ${product.name}`} className="product-image">
          <img src={product.image} alt={`${product.name} en ${product.color.name.toLowerCase()}`} width="504" height="504" loading="lazy" decoding="async"/>
        </Link>
        {badge && <span className="product-badge">{badge}</span>}
        <FavoriteButton product={product} />
        {soldOut
          ? <Link className="icon-button quick-button" to={`/producto/${product.id}`} aria-label={`Ver ${product.name}`}><ArrowUpRight size={19}/></Link>
          : <button className="icon-button quick-button" type="button" aria-label={`Compra rápida: ${product.name}`} onClick={() => setQuickProduct(product)}><Plus size={21}/></button>}
      </div>
      <div className="product-meta">
        <div>
          <h3><Link to={`/producto/${product.id}`}>{product.name}</Link></h3>
          <span className="product-type">{product.type}</span>
        </div>
        <div className="product-price">{product.offer && <del>{price(product.offer.previousPrice)}</del>}<span>{price(product.price)}</span></div>
      </div>
      <div className="product-color"><span className="swatch" style={{ backgroundColor: product.color.hex }} />{product.color.name}</div>
    </article>
  )
}
