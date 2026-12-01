import { Link, useParams } from 'react-router-dom'
import { categories } from '../features/catalog/catalog'
import { catalog } from '../features/catalog/catalogService'
import { ProductCard } from '../features/catalog/ProductCard'
import { ProductGallery, ProductOptions } from '../features/product/ProductOptions'
import { NotFoundPage } from './InfoPages'

export function ProductPage() {
  const { id } = useParams()
  const product = id ? catalog.get(id) : undefined
  if (!product) return <NotFoundPage />

  const category = categories.find((item) => item.id === product.category)
  const related = [...catalog.list({ collection: product.category }), ...catalog.list({ collection: 'accesorios' }), ...catalog.list()]
    .filter((item, index, items) => item.id !== product.id && items.findIndex((candidate) => candidate.id === item.id) === index)
    .slice(0, 4)
  const structuredProduct = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: `${product.description} Modelo del catálogo de muestra.`,
    image: new URL(product.image, window.location.origin).href,
    color: product.color.name,
    category: product.type,
  }

  return (
    <div className="wrap page-content">
      <script type="application/ld+json">{JSON.stringify(structuredProduct).replace(/</g, '\\u003c')}</script>
      <nav className="breadcrumbs" aria-label="Ruta de navegación"><Link to="/">Inicio</Link><span>/</span><Link to={`/coleccion/${product.category}`}>{category?.name}</Link><span>/</span><span>{product.name}</span></nav>
      <div className="product-detail">
        <ProductGallery key={product.id} product={product}/>
        <section aria-labelledby="product-title" className="detail-copy">
          <p className="eyebrow section-kicker">{category?.name} · {product.type}</p>
          <h1 id="product-title">{product.name}</h1>
          <ProductOptions key={product.id} product={product}/>
          <p className="detail-note">Fotografías, precios y disponibilidad de muestra.</p>
        </section>
      </div>
      <section className="detail-related">
        <div className="section-heading"><h2>Completa el conjunto.</h2></div>
        <div className="product-grid">{related.map((item) => <ProductCard key={item.id} product={item}/>)}</div>
      </section>
    </div>
  )
}
