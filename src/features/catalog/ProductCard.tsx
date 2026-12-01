import { ArrowUpRight, Heart, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useState } from 'react'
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

export function ProductCard({ product, initialColor }: { product: Product; initialColor?: string }) {
  const { setQuickProduct } = useShop()
  const [colorId, setColorId] = useState(() => product.colors?.find((color) => color.name === initialColor)?.id ?? product.colors?.[0]?.id)
  const color = product.colors?.find((item) => item.id === colorId) ?? { ...product.color, image: product.image }
  const productLink = `/producto/${product.id}${colorId ? `?color=${encodeURIComponent(colorId)}` : ''}`
  const soldOut = product.variants.every((variant) => variant.stock === 0)
  const badge = soldOut ? 'Agotado' : product.offer?.label ?? (product.isNew ? 'Novedad' : null)

  return (
    <article className="product-card">
      <div className="product-visual">
        <Link to={productLink} aria-label={`Ver ${product.name}`} className="product-image">
          <img src={color.image} alt={`${product.name} en ${color.name.toLowerCase()}`} width="504" height="504" loading="lazy" decoding="async"/>
        </Link>
        {badge && <span className="product-badge">{badge}</span>}
        <FavoriteButton product={product} />
        {soldOut
          ? <Link className="icon-button quick-button" to={productLink} aria-label={`Ver ${product.name}`}><ArrowUpRight size={19}/></Link>
          : <button className="icon-button quick-button" type="button" aria-label={`Compra rápida: ${product.name}`} onClick={() => setQuickProduct({ ...product, color, image: color.image })}><Plus size={21}/></button>}
      </div>
      <div className="product-meta">
        <div>
          <h3><Link to={productLink}>{product.name}</Link></h3>
          <span className="product-type">{product.type}</span>
        </div>
        <div className="product-price">{product.offer && <del>{price(product.offer.previousPrice)}</del>}<span>{price(product.price)}</span></div>
      </div>
      <div className="product-color">
        {product.colors ? product.colors.map((item) => <button key={item.id} type="button" className="color-choice" aria-label={`${product.name}, color ${item.name}`} aria-pressed={color.name === item.name} onClick={() => setColorId(item.id)}><span className="swatch" style={{ backgroundColor: item.hex }}/></button>) : <span className="swatch" style={{ backgroundColor: color.hex }}/>}
        {color.name}
      </div>
    </article>
  )
}
