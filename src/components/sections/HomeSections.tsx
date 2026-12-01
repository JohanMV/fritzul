import { ArrowRight, ArrowUpRight, Fingerprint, Ruler, ShoppingBag, Star, Tag } from 'lucide-react'
import { Link } from 'react-router-dom'
import { categories, media } from '../../features/catalog/catalog'
import { catalog } from '../../features/catalog/catalogService'
import { ProductCard } from '../../features/catalog/ProductCard'

export function Categories() {
  return (
    <section className="wrap home-section" id="categorias">
      <div className="section-heading">
        <div><p className="eyebrow section-kicker">La tienda</p><h2>Calzado y accesorios.</h2></div>
        <Link className="text-link" to="/catalogo">Ver todo el catálogo <ArrowUpRight size={18}/></Link>
      </div>
      <div className="category-grid">
        {categories.map((category) => (
          <Link to={`/coleccion/${category.id}`} className="category-card" key={category.id}>
            <img src={media(category.image)} alt={category.alt} width="506" height="800" loading="lazy" decoding="async"/>
            <div className="category-label"><h3>{category.name}</h3><span><ArrowUpRight size={21}/></span></div>
          </Link>
        ))}
      </div>
    </section>
  )
}

export function Featured() {
  const products = catalog.list().filter((product) => product.featured)
  return (
    <section className="home-section featured-section">
      <div className="wrap">
        <div className="section-heading">
          <div><p className="eyebrow section-kicker">Selección Fritzúl</p><h2>Los destacados.</h2></div>
          <Link className="text-link" to="/catalogo">Explorar productos <ArrowUpRight size={18}/></Link>
        </div>
        <div className="product-grid">{products.map((product) => <ProductCard key={product.id} product={product}/>)}</div>
      </div>
    </section>
  )
}

export function Lookbook() {
  return (
    <section className="lookbook" aria-labelledby="lookbook-title">
      <div className="lookbook-photo">
        <img src={media('editorial')} alt="Dos personas con mocasines y zapatos de cuero sobre escalones de terracota"
          width="1550" height="794" loading="lazy" decoding="async"/>
      </div>
      <div className="lookbook-copy">
        <p className="eyebrow">Novedades</p>
        <h2 id="lookbook-title">Vestir empieza<br/> por los pies.</h2>
        <p>Mocasines, botines y zapatos de vestir para cambiar el tono de un conjunto.</p>
        <Link className="button button-light" to="/coleccion/novedades">Descubrir novedades <ArrowUpRight size={18}/></Link>
      </div>
    </section>
  )
}

export function Accessories() {
  return (
    <section className="wrap home-section accessories-split">
      <div className="accessories-copy">
        <p className="eyebrow section-kicker">Marroquinería</p>
        <h2>Detalles que<br/> visten.</h2>
        <p>Una cartera color vino, una billetera castaña o un cinturón con hebilla de metal. Elige el acabado que acompañe tu calzado.</p>
        <Link to="/coleccion/accesorios" className="button button-dark">Explorar accesorios <ArrowUpRight size={18}/></Link>
        <Link to="/nosotros" className="text-link">Ver materiales y acabados <ArrowRight size={17}/></Link>
      </div>
      <img src={media('accesorios-editorial')} alt="Cartera vino, billetera y cinturón dispuestos sobre piedra clara" width="1100" height="734" loading="lazy" decoding="async"/>
    </section>
  )
}

export function ShoppingHelp() {
  return (
    <section className="help-band" aria-labelledby="help-title">
      <div className="wrap">
        <h2 id="help-title" className="sr-only">Ayuda para elegir y comprar</h2>
        <div className="help-grid">
          <div><Ruler size={28}/><div><h3>Guía de tallas</h3><p>Mide tu pie y consulta la talla EU de cada modelo.</p></div></div>
          <div><Fingerprint size={28}/><div><h3>Cuero y acabados</h3><p>Acércate a las costuras, el grano y los herrajes en la galería.</p></div></div>
          <div><ShoppingBag size={28}/><div><h3>Tu pedido a la vista</h3><p>Revisa cantidades y tallas en la bolsa antes de consultar.</p></div></div>
        </div>
      </div>
    </section>
  )
}

export function Campaign() {
  const offers = catalog.list({ collection: 'ofertas' })

  return (
    <section className="campaign" aria-labelledby="campaign-title">
      <Tag size={25}/>
      <h2 id="campaign-title">Ofertas</h2>
      <p>{offers.length ? 'Explora los precios promocionales de este catálogo de muestra.' : 'Por ahora no hay promociones activas.'}</p>
      <Link to={offers.length ? '/coleccion/ofertas' : '/coleccion/novedades'} className="text-link">
        {offers.length ? 'Explorar ofertas' : 'Ver novedades'} <ArrowUpRight size={17}/>
      </Link>
    </section>
  )
}

type Review = { id: string; author: string; text: string; rating: 1 | 2 | 3 | 4 | 5 }

export function Reviews({ reviews }: { reviews: readonly Review[] }) {
  return (
    <section className="reviews" aria-labelledby="reviews-title">
      <Star size={25}/>
      <h2 id="reviews-title">Opiniones de clientes</h2>
      {reviews.length ? <ul>{reviews.map((review) => <li key={review.id}>
        <blockquote><p>{review.text}</p><cite>{review.author} · {review.rating}/5</cite></blockquote>
      </li>)}</ul> : <p>Aún no hay reseñas publicadas.</p>}
      <Link to="/contacto" className="text-link">Consultar sobre un producto <ArrowUpRight size={17}/></Link>
    </section>
  )
}
