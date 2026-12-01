import { Heart, Menu, Search, ShoppingBag } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { useShop } from '../../features/cart/shopContext'
import { shopLinks } from './navigation'

export function Header() {
  const { setPanel, panel, cart, favorites } = useShop()
  const cartCount = cart.reduce((sum, line) => sum + line.quantity, 0)

  return (
    <>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <header className="site-header">
        <div className="header-inner">
          <button type="button" className="icon-button menu-toggle" onClick={() => setPanel('menu')} aria-label="Abrir menú" aria-expanded={panel === 'menu'}><Menu size={24}/></button>
          <Link to="/" className="wordmark" aria-label="Fritzúl, inicio">fritzúl<span>.</span></Link>
          <nav className="main-nav" aria-label="Navegación principal">
            {shopLinks.map(({ to, label }) => <NavLink key={to} to={to}>{label}</NavLink>)}
          </nav>
          <div className="header-actions">
            <button type="button" className="icon-button" aria-label="Buscar productos" onClick={() => setPanel('search')}><Search size={21}/></button>
            <button type="button" className="icon-button header-favorites" aria-label={`Favoritos (${favorites.length})`} onClick={() => setPanel('favorites')}><Heart size={21}/></button>
            <button type="button" className="icon-button bag-button" aria-label={`Bolsa de compras (${cartCount})`} onClick={() => setPanel('cart')}><ShoppingBag size={21}/><span aria-hidden="true">{cartCount}</span></button>
          </div>
        </div>
      </header>
    </>
  )
}
