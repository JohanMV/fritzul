import { ArrowUpRight, Camera, Mail, MessageCircle } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { shopConfig, whatsapp } from '../features/cart/shopConfig'
import { media } from '../features/catalog/catalog'

const policies = {
  envios: {
    title: 'Envíos y devoluciones',
    content: 'Los plazos, costos de envío y condiciones de cambio se publicarán cuando el servicio comercial esté disponible.',
  },
  privacidad: {
    title: 'Privacidad',
    content: 'El navegador guarda tu bolsa y tus favoritos en este dispositivo. Puedes borrar esos datos desde la configuración del navegador. Si abres un canal externo, se aplican las condiciones de ese servicio.',
  },
  terminos: {
    title: 'Términos y condiciones',
    content: 'Este sitio muestra un catálogo demostrativo. Los modelos, precios y existencias son de referencia. Las condiciones comerciales se publicarán antes de habilitar las ventas.',
  },
}

export function ContactPage() {
  const chat = whatsapp('Hola, Fritzúl. Tengo una consulta sobre el catálogo.')
  return <div className="wrap page-content info-page">
    <h1>Contacto</h1>
    {!chat && !shopConfig.email && !shopConfig.instagram && !shopConfig.tiktok && <p>Los canales de atención aparecerán aquí cuando Fritzúl los habilite.</p>}
    <div className="contact-links">
      {chat && <a className="button button-dark" href={chat} target="_blank" rel="noreferrer"><MessageCircle size={19}/> Abrir WhatsApp <ArrowUpRight size={17}/></a>}
      {shopConfig.email && <a className="button button-outline" href={`mailto:${shopConfig.email}`}><Mail size={19}/> Escribir por correo</a>}
      {shopConfig.instagram && <a className="button button-outline" href={shopConfig.instagram} target="_blank" rel="noreferrer"><Camera size={19}/> Ver Instagram</a>}
      {shopConfig.tiktok && <a className="button button-outline" href={shopConfig.tiktok} target="_blank" rel="noreferrer">Ver TikTok <ArrowUpRight size={17}/></a>}
    </div>
    <Link to="/catalogo" className="text-link">Volver al catálogo <ArrowUpRight size={18}/></Link>
  </div>
}

export function AboutPage() {
  return <div className="wrap page-content info-page">
    <div className="about-split">
      <div>
        <p className="eyebrow section-kicker">Fritzúl</p>
        <h1>Materiales y acabados</h1>
        <p>Explora calzado para mujer y hombre, carteras, billeteras y cinturones. La selección reúne cuero liso y gamuza, con costuras a la vista y herrajes que forman parte del diseño.</p>
        <p>En la ficha de cada modelo puedes acercarte a la puntera, las costuras o el cierre antes de elegir.</p>
        <Link to="/catalogo" className="button button-dark">Conocer los modelos <ArrowUpRight size={18}/></Link>
      </div>
      <img src={media('accesorios-editorial')} alt="Costuras y herrajes de una cartera de cuero color vino" width="1100" height="734"/>
    </div>
  </div>
}

export function PolicyPage() {
  const { topic } = useParams()
  if (!topic || !Object.hasOwn(policies, topic)) return <NotFoundPage />
  const policy = policies[topic as keyof typeof policies]
  return <div className="wrap page-content info-page"><h1>{policy.title}</h1><p>{policy.content}</p>
    <Link to="/contacto" className="text-link">Ver canales de atención <ArrowUpRight size={18}/></Link>
  </div>
}

export function NotFoundPage() {
  return <div className="wrap page-content info-page"><h1>Página no disponible</h1><p>Explora el catálogo para encontrar otro producto o colección.</p>
    <Link to="/catalogo" className="button button-dark">Volver al catálogo <ArrowUpRight size={18}/></Link>
  </div>
}
