import { ArrowUpRight, Clipboard, MessageCircle } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CartItems, EmptyShop } from '../features/cart/CartItems'
import { cartTotal } from '../features/cart/cartTotal'
import { useShop } from '../features/cart/shopContext'
import { whatsapp } from '../features/cart/shopConfig'
import { price, variantColor } from '../features/catalog/catalog'
import { catalog } from '../features/catalog/catalogService'
import { ProductCard } from '../features/catalog/ProductCard'

export function FavoritesPage() {
  const { favorites } = useShop()
  const products = catalog.list().filter((product) => favorites.includes(product.id))

  return <div className="wrap page-content">
    <div className="page-banner"><div><h1>Tus favoritos</h1><p>Guarda los modelos que quieras volver a ver.</p></div></div>
    {products.length ? <section aria-labelledby="saved-title">
      <h2 className="sr-only" id="saved-title">Productos guardados</h2>
      <div className="product-grid">{products.map((product) => <ProductCard key={product.id} product={product}/>)}</div>
    </section> : <EmptyShop favorites/>}
  </div>
}

export function CheckoutPage({ cartPage = false }: { cartPage?: boolean }) {
  const { cart } = useShop()
  const [copyResult, setCopyResult] = useState<{ summary: string; state: 'copied' | 'failed' }>()
  const total = price(cartTotal(cart))
  const summary = ['Hola, Fritzúl. Quisiera consultar por esta selección:', ...cart.flatMap((line) => {
    const product = catalog.get(line.productId)
    const variant = product?.variants.find((item) => item.id === line.variantId)
    return product && variant ? [`• ${line.quantity} × ${product.name} · ${variantColor(product, variant).name}${variant.size !== 'Única' ? ` (EU ${variant.size})` : ''}`] : []
  }), `Subtotal de referencia: ${total}.`].join('\n')
  const chat = whatsapp(summary)
  const copyState = copyResult?.summary === summary ? copyResult.state : 'idle'

  async function copyOrder() {
    try {
      await navigator.clipboard.writeText(summary)
      setCopyResult({ summary, state: 'copied' })
    } catch {
      setCopyResult({ summary, state: 'failed' })
    }
  }

  return <div className="wrap page-content">
    <div className="page-banner">
      <div><h1>{cartPage ? 'Tu bolsa' : 'Revisa tu pedido'}</h1><p>Verifica los productos, las tallas y las cantidades de tu selección.</p></div>
    </div>
    {cart.length ? <div className="checkout-grid">
      <section><h2>Productos</h2><CartItems /></section>
      <section className="order-summary">
        <h2>Resumen</h2>
        <div className="total-row"><span>Subtotal de referencia</span><strong>{total}</strong></div>
        {cartPage ? <Link to="/checkout" className="button button-dark">Revisar pedido <ArrowUpRight size={18}/></Link> : <>
          <p>{chat ? 'Consulta la disponibilidad, el envío y el importe final por WhatsApp.' : 'El catálogo está en modo demostración. Puedes copiar tu selección.'}</p>
          {chat && <a className="button button-dark" href={chat} target="_blank" rel="noreferrer"><MessageCircle size={18}/> Consultar pedido por WhatsApp</a>}
          <button type="button" className="button button-outline" onClick={() => { void copyOrder() }}><Clipboard size={18}/> Copiar selección</button>
          {copyState === 'copied' && <p role="status">Selección copiada.</p>}
          {copyState === 'failed' && <label className="summary-fallback">Copia este resumen <textarea readOnly value={summary}/></label>}
        </>}
      </section>
    </div> : <EmptyShop />}
  </div>
}
