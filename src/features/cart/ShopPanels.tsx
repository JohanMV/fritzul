import { ArrowRight, ArrowUpRight, Heart, Search, ShoppingBag } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { AnimatePresence } from 'motion/react'
import { Dialog } from '../../components/ui/Dialog'
import { shopLinks } from '../../components/layout/navigation'
import { ProductOptions } from '../product/ProductOptions'
import { catalog } from '../catalog/catalogService'
import { price } from '../catalog/catalog'
import { FavoriteButton } from '../catalog/ProductCard'
import { CartItems, EmptyShop } from './CartItems'
import { cartTotal } from './cartTotal'
import { useShop } from './shopContext'

function SearchPanel() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const { setPanel } = useShop()
  const term = query.trim()
  const results = term ? catalog.list({ query: term }) : []

  return (
    <div className="search-panel">
      <form onSubmit={(event) => {
        event.preventDefault()
        if (!term) return
        navigate({ pathname: '/catalogo', search: new URLSearchParams({ q: term }).toString() })
        setPanel(null)
      }}>
        <label htmlFor="shop-search">Buscar por producto, categoría o color</label>
        <div className="search-field">
          <input id="shop-search" data-dialog-focus type="search" placeholder="Ej. mocasines vino" value={query} onChange={(event) => setQuery(event.target.value)}/>
          <button type="submit" className="icon-button" aria-label="Ver resultados" disabled={!term}><Search size={22}/></button>
        </div>
      </form>
      {!term && <div className="search-suggestions">
        {['Mocasines', 'Carteras', 'Botines'].map((item) => <button type="button" key={item} onClick={() => setQuery(item)}>{item}</button>)}
      </div>}
      {term && <>
        <p className="results-count" aria-live="polite">{results.length ? `${results.length} ${results.length === 1 ? 'resultado' : 'resultados'}` : 'No encontramos productos para esta búsqueda.'}</p>
        <ul className="item-list">
          {results.slice(0, 4).map((product) => <li key={product.id}>
            <Link className="search-result" to={`/producto/${product.id}`} onClick={() => setPanel(null)}>
              <img src={product.image} width="68" height="68" alt=""/>
              <span>{product.name}<small>{price(product.price)}</small></span><ArrowUpRight size={17}/>
            </Link>
          </li>)}
        </ul>
      </>}
    </div>
  )
}

function QuickView({ product }: { product: import('../catalog/catalog').Product }) {
  const [image, setImage] = useState(product.image)
  const [color, setColor] = useState(product.color.name)
  return <div className="quick-view">
    <img src={image} alt={`${product.name}, color ${color}`} width="504" height="504"/>
    <ProductOptions product={product} quick onColorChange={(nextImage, nextColor) => { setImage(nextImage); setColor(nextColor) }}/>
  </div>
}

const titles = { search: 'Buscar en la tienda', cart: 'Tu bolsa', favorites: 'Tus favoritos', menu: 'Menú' }

export function ShopPanels() {
  const { panel, setPanel, quickProduct, setQuickProduct, cart, favorites } = useShop()
  const close = () => setPanel(null)
  const saved = catalog.list().filter((product) => favorites.includes(product.id))

  return <AnimatePresence mode="wait">{quickProduct ? (
    <Dialog key={quickProduct.id} title="Compra rápida" onClose={() => setQuickProduct(null)}>
      <QuickView product={quickProduct}/>
    </Dialog>
  ) : panel ? (
    <Dialog key={panel} title={titles[panel]} onClose={close} drawer={panel !== 'search'}>
      {panel === 'search' && <SearchPanel />}
      {panel === 'menu' && <nav className="mobile-links" aria-label="Categorías">
        {shopLinks.map((item) => <Link to={item.to} key={item.to} onClick={close}>{item.label} <ArrowUpRight size={22}/></Link>)}
        <button type="button" onClick={() => setPanel('favorites')}><Heart size={19}/> Favoritos</button>
        <button type="button" onClick={() => setPanel('cart')}><ShoppingBag size={19}/> Tu bolsa</button>
        <Link to="/contacto" onClick={close}>Contacto <ArrowUpRight size={22}/></Link>
      </nav>}
      {panel === 'cart' && (cart.length === 0 ? <EmptyShop /> : <div className="cart-drawer">
        <CartItems />
        <div className="drawer-end">
          <div className="total-row"><span>Subtotal</span><strong>{price(cartTotal(cart))}</strong></div>
          <p>Precios de referencia en soles.</p>
          <Link to="/checkout" className="button button-dark" onClick={close}>Revisar pedido <ArrowRight size={18}/></Link>
          <Link to="/carrito" className="text-link" onClick={close}>Ver bolsa completa</Link>
        </div>
      </div>)}
      {panel === 'favorites' && (saved.length === 0 ? <EmptyShop favorites/> : <>
        <ul className="item-list">
          {saved.map((product) => <li className="line-item" key={product.id}>
            <Link className="line-image" to={`/producto/${product.id}`} onClick={close}><img src={product.image} width="92" height="92" alt={product.name}/></Link>
            <div className="line-details"><Link to={`/producto/${product.id}`} onClick={close}>{product.name}</Link><p>{price(product.price)}</p></div>
            <FavoriteButton product={product}/>
          </li>)}
        </ul>
        <Link className="text-link drawer-link" to="/favoritos" onClick={close}>Ver todos mis favoritos <ArrowRight size={18}/></Link>
      </>)}
    </Dialog>
  ) : null}</AnimatePresence>
}
