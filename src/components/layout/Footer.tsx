import { ArrowUpRight, Camera, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { shopConfig, whatsapp } from '../../features/cart/shopConfig'
import { shopLinks } from './navigation'

export function Footer() {
  const chat = whatsapp('Hola, Fritzúl. Tengo una consulta sobre el catálogo.')
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Link to="/" className="wordmark" aria-label="Fritzúl, inicio">fritzúl<span>.</span></Link>
          <p>Calzado para mujer y hombre.<br />Carteras y accesorios de cuero.</p>
        </div>
        <div>
          <h2>Tienda</h2>
          {shopLinks.map((link) => <Link to={link.to} key={link.to}>{link.label}</Link>)}
        </div>
        <div>
          <h2>Atención</h2>
          <Link to="/contacto">Contacto <ArrowUpRight size={14}/></Link>
          <Link to="/ayuda/envios">Envíos y devoluciones</Link>
          <Link to="/ayuda/privacidad">Privacidad</Link>
          <Link to="/ayuda/terminos">Términos y condiciones</Link>
        </div>
        <div>
          <h2>Fritzúl</h2>
          <Link to="/nosotros">Sobre la tienda</Link>
          {shopConfig.email && <a href={`mailto:${shopConfig.email}`}>Correo electrónico</a>}
          {chat && <a href={chat} target="_blank" rel="noreferrer"><MessageCircle size={16}/>WhatsApp</a>}
          {shopConfig.instagram && <a href={shopConfig.instagram} target="_blank" rel="noreferrer"><Camera size={16}/>Instagram</a>}
          {shopConfig.tiktok && <a href={shopConfig.tiktok} target="_blank" rel="noreferrer">TikTok <ArrowUpRight size={14}/></a>}
        </div>
      </div>
      <div className="wrap footer-bottom"><span>© {new Date().getFullYear()} Fritzúl</span><span>Perú · PEN</span></div>
    </footer>
  )
}
