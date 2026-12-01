import { useId, useRef, useState } from 'react'
import { ArrowUpRight, Ruler, ShoppingBag, ZoomIn, ZoomOut } from 'lucide-react'
import { Link } from 'react-router-dom'
import { price } from '../catalog/catalog'
import type { Product } from '../catalog/catalog'
import { useShop } from '../cart/shopContext'
import { whatsapp } from '../cart/shopConfig'
import { FavoriteButton } from '../catalog/ProductCard'

export function ProductGallery({ product, image = product.image, color = product.color.name }: { product: Product; image?: string; color?: string }) {
  const [zoomed, setZoomed] = useState(false)
  const viewport = useRef<HTMLDivElement>(null)
  const drag = useRef<{ x: number; y: number; left: number; top: number } | null>(null)

  return (
    <div className="gallery">
      <div className="gallery-main">
        <div ref={viewport} className={`gallery-viewport ${zoomed ? 'is-zoomed' : ''}`}
          tabIndex={zoomed ? 0 : undefined}
          aria-label={zoomed ? 'Imagen ampliada. Desplázate para explorar los detalles.' : undefined}
          onPointerDown={(event) => {
            if (!zoomed || event.pointerType !== 'mouse' || event.button !== 0) return
            drag.current = { x: event.clientX, y: event.clientY, left: event.currentTarget.scrollLeft, top: event.currentTarget.scrollTop }
            event.currentTarget.setPointerCapture(event.pointerId)
          }}
          onPointerMove={(event) => {
            if (!drag.current) return
            event.currentTarget.scrollLeft = drag.current.left - (event.clientX - drag.current.x)
            event.currentTarget.scrollTop = drag.current.top - (event.clientY - drag.current.y)
          }}
          onPointerUp={() => { drag.current = null }}
          onPointerCancel={() => { drag.current = null }}
          onLostPointerCapture={() => { drag.current = null }}>
          <img src={image} alt={`${product.name}, color ${color.toLowerCase()}`} width="504" height="504" draggable={false}/>
        </div>
        <button type="button" className="gallery-zoom-button" aria-pressed={zoomed}
          aria-label={zoomed ? 'Reducir imagen' : 'Ampliar imagen'}
          onClick={() => {
            if (zoomed && viewport.current) viewport.current.scrollTo(0, 0)
            setZoomed(!zoomed)
            if (!zoomed) requestAnimationFrame(() => {
              const element = viewport.current
              if (element) element.scrollTo((element.scrollWidth - element.clientWidth) / 2, (element.scrollHeight - element.clientHeight) / 2)
            })
          }}>
          {zoomed ? <ZoomOut size={21}/> : <ZoomIn size={21}/>}
        </button>
      </div>
    </div>
  )
}

export function ProductOptions({ product, quick = false, onColorChange }: { product: Product; quick?: boolean; onColorChange?: (image: string, color: string) => void }) {
  const { cart, addItem, setQuickProduct } = useShop()
  const [colorId, setColorId] = useState(() => product.colors?.find((color) => color.name === product.color.name)?.id)
  const color = product.colors?.find((item) => item.id === colorId) ?? { ...product.color, image: product.image }
  const variants = product.variants.filter((variant) => !variant.colorId || variant.colorId === colorId)
  const [size, setSize] = useState(() => variants.length === 1 ? variants[0].id : '')
  const [error, setError] = useState(false)
  const errorId = useId()
  const selected = product.variants.find((variant) => variant.id === size)
  const inCart = cart.find((line) => line.productId === product.id && line.variantId === size)?.quantity ?? 0
  const soldOut = variants.every((variant) => variant.stock < 1)
  const limitReached = !!selected && inCart >= selected.stock
  const chat = whatsapp(`Hola, Fritzúl. Quisiera comprar ${product.name}, color ${color.name}${selected && selected.size !== 'Única' ? `, talla EU ${selected.size}` : ''}.`)

  return (
    <form className="product-options" onSubmit={(event) => {
      event.preventDefault()
      if (selected && selected.stock > inCart) addItem(product.id, selected.id)
      else setError(true)
    }}>
      {quick && <p className="quick-title">{product.name}</p>}
      <div className="detail-price">{product.offer && <del>{price(product.offer.previousPrice)}</del>}<span>{price(product.price)}</span></div>
      {!quick && <p className="product-description">{product.description}</p>}
      <div className="product-color detail-color">
        {product.colors ? product.colors.map((item) => <button key={item.id} type="button" className="color-choice" aria-label={`Color ${item.name}`} aria-pressed={colorId === item.id} onClick={() => { const nextVariants = product.variants.filter((variant) => !variant.colorId || variant.colorId === item.id); setColorId(item.id); setSize(nextVariants.length === 1 ? nextVariants[0].id : ''); setError(false); onColorChange?.(item.image, item.name) }}><span className="swatch" style={{ backgroundColor: item.hex }}/></button>) : <span className="swatch" style={{ backgroundColor: color.hex }}/>} 
        {color.name}
      </div>
      {variants.length > 1 && (
        <>
          <fieldset className="size-set" aria-describedby={error ? errorId : undefined}>
            <legend>Talla EU</legend>
            <div className="size-list">
              {variants.map((variant) => (
                <label key={variant.id}>
                  <input type="radio" name="size" value={variant.id} checked={size === variant.id} disabled={variant.stock === 0}
                    aria-label={`Talla ${variant.size}${variant.stock === 0 ? ', agotada' : ''}`}
                    onChange={() => { setSize(variant.id); setError(false) }} />
                  <span>{variant.size}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <details className="size-guide">
            <summary><Ruler size={17}/>Guía de tallas</summary>
            <p>Mide ambos pies de pie y con las medias que usarías con el calzado. Apoya el talón contra una pared y mide hasta el dedo más largo. Usa la medida mayor al consultar por tu talla EU.</p>
          </details>
        </>
      )}
      {error && <p className="field-error" role="alert" id={errorId}>Selecciona una talla para agregar el producto.</p>}
      {!soldOut && selected && <p className="stock-status" aria-live="polite">{limitReached ? 'Ya agregaste todas las unidades disponibles de esta variante.' : 'Disponible en este catálogo de muestra.'}</p>}
      <div className="buy-actions">
        <button type="submit" className="button button-dark" disabled={soldOut || limitReached}><ShoppingBag size={19}/>{soldOut ? 'Agotado' : limitReached ? 'Límite alcanzado' : 'Agregar a la bolsa'}</button>
        {!quick && <FavoriteButton product={product}/>}
      </div>
      {chat && (
        <a href={chat} className="button whatsapp-button" target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon /> Comprar por WhatsApp
        </a>
      )}
      {quick && <Link to={`/producto/${product.id}${colorId ? `?color=${encodeURIComponent(colorId)}` : ''}`} className="text-link" onClick={() => setQuickProduct(null)}>Ver detalles <ArrowUpRight size={16}/></Link>}
    </form>
  )
}

function WhatsAppIcon() {
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.52 3.48A11.9 11.9 0 0 0 12.04 0C5.43 0 .05 5.38.05 11.99c0 2.11.55 4.17 1.6 5.99L0 24l6.17-1.62a12 12 0 0 0 5.86 1.49h.01C18.65 23.87 24 18.49 24 11.88c0-3.2-1.24-6.21-3.48-8.4Zm-8.48 18.37a9.95 9.95 0 0 1-5.07-1.39l-.36-.21-3.66.96.98-3.57-.23-.37a9.93 9.93 0 0 1-1.52-5.28c0-5.48 4.46-9.94 9.95-9.94 2.65 0 5.15 1.03 7.02 2.91a9.85 9.85 0 0 1 2.91 7.02c0 5.48-4.46 9.87-9.94 9.87Zm5.45-7.45c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.86 1.21 3.06c.15.2 2.08 3.17 5.04 4.44.7.3 1.25.48 1.68.61.7.22 1.35.19 1.86.11.57-.08 1.76-.72 2.01-1.41.25-.69.25-1.28.17-1.41-.07-.12-.27-.2-.57-.35Z"/>
  </svg>
}
