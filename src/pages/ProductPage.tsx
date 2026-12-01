import { Link, useParams, useSearchParams } from 'react-router-dom'
import { useState } from 'react'
import { m, useReducedMotion } from 'motion/react'
import { categories } from '../features/catalog/catalog'
import { catalog } from '../features/catalog/catalogService'
import { ProductCard } from '../features/catalog/ProductCard'
import { ProductGallery, ProductOptions } from '../features/product/ProductOptions'
import { NotFoundPage } from './InfoPages'

export function ProductPage() {
  const { id } = useParams()
  const [params] = useSearchParams()
  const [selection, setSelection] = useState<{ productId: string; image: string; color: string }>()
  const reducedMotion = useReducedMotion()
  const entry = id ? catalog.get(id) : undefined
  if (!entry) return <NotFoundPage />
  const chosenColor = entry.colors?.find((color) => color.id === params.get('color'))
  const product = chosenColor ? { ...entry, color: chosenColor, image: chosenColor.image } : entry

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
        <m.div initial={reducedMotion ? false : { opacity: .35, y: 28, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: .85, ease: [.22, 1, .36, 1] }}>
          <ProductGallery key={product.id} product={product} image={selection?.productId === product.id ? selection.image : product.image} color={selection?.productId === product.id ? selection.color : product.color.name}/>
        </m.div>
        <m.section aria-labelledby="product-title" className="detail-copy" initial={reducedMotion ? false : { opacity: .35, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: reducedMotion ? 0 : .16, ease: [.22, 1, .36, 1] }}>
          <p className="eyebrow section-kicker">{category?.name} · {product.type}</p>
          <h1 id="product-title">{product.name}</h1>
          <ProductOptions key={`${product.id}-${params.get('color') ?? ''}`} product={product} onColorChange={(image, color) => setSelection({ productId: product.id, image, color })}/>
        </m.section>
      </div>
      <section className="detail-related">
        <div className="section-heading"><h2>Completa el conjunto.</h2></div>
        <div className="product-grid">{related.map((item) => <ProductCard key={item.id} product={item}/>)}</div>
      </section>
    </div>
  )
}
