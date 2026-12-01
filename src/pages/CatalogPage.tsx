import { ArrowUpRight, SearchX } from 'lucide-react'
import { Link, NavLink, useParams, useSearchParams } from 'react-router-dom'
import { categories, media } from '../features/catalog/catalog'
import type { Collection } from '../features/catalog/catalog'
import { catalog } from '../features/catalog/catalogService'
import { ProductCard } from '../features/catalog/ProductCard'
import { shopLinks } from '../components/layout/navigation'
import { NotFoundPage } from './InfoPages'

const collections = {
  mujer: { title: 'Calzado para mujer', description: 'Mocasines, bailarinas y botines para cada ocasión.', image: 'mujer' },
  hombre: { title: 'Calzado para hombre', description: 'Zapatos y botines de cuero para llevar a tu manera.', image: 'hombre' },
  accesorios: { title: 'Accesorios de cuero', description: 'Carteras, billeteras y cinturones para completar tu look.', image: 'accesorios' },
  novedades: { title: 'Novedades', description: 'Descubre los últimos modelos de la colección.', image: 'editorial' },
  ofertas: { title: 'Ofertas', description: 'Selección con precios promocionales de muestra.', image: 'hero-vera' },
}

function isCollection(value: string): value is Collection {
  return Object.hasOwn(collections, value)
}

const catalogFilters = ['talla', 'color', 'precio', 'orden'] as const

export function CatalogPage() {
  const { collection: slug } = useParams()
  const [params, setParams] = useSearchParams()
  const collection = slug && isCollection(slug) ? slug : undefined
  if (slug && !collection) return <NotFoundPage />

  const active = collection ? collections[collection] : undefined
  const query = params.get('q') ?? ''
  const size = params.get('talla') ?? ''
  const color = params.get('color') ?? ''
  const maxPrice = params.get('precio') ?? ''
  const sort = params.get('orden') ?? ''
  const available = catalog.list({ collection, query })
  const sizes = [...new Set(available.flatMap((product) => product.variants.filter((variant) => variant.stock > 0 && variant.size !== 'Única').map((variant) => variant.size)))].sort((a, b) => Number(a) - Number(b))
  const colors = [...new Set(available.flatMap((product) => product.colors?.map((color) => color.name) ?? [product.color.name]))].sort((a, b) => a.localeCompare(b, 'es'))
  const parsed = Number(maxPrice)
  const products = [...catalog.list({ collection, query, size, color, maxPrice: maxPrice && Number.isFinite(parsed) && parsed > 0 ? parsed : undefined })]
  if (sort === 'asc' || sort === 'desc') products.sort((a, b) => sort === 'asc' ? a.price - b.price : b.price - a.price)

  function update(key: string, value: string) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  const hasFilters = catalogFilters.some((filter) => params.has(filter))
  const clear = () => setParams(query ? { q: query } : {}, { replace: true })
  const image = active?.image ?? 'editorial'
  const imageAlt = categories.find((item) => item.id === collection)?.alt
    ?? (collection === 'ofertas' ? 'Zapatos negros de tacón sobre un pedestal color vino' : 'Calzado de cuero sobre escalones de terracota')

  return (
    <div className="wrap page-content catalog-page">
      <nav className="breadcrumbs" aria-label="Ruta de navegación"><Link to="/">Inicio</Link><span>/</span><span>{active?.title ?? 'Catálogo'}</span></nav>
      <div className={`catalog-banner catalog-banner--${collection ?? 'todo'}`}>
        <div className="catalog-banner-copy">
          <h1>{query ? `Resultados para «${query}»` : active?.title ?? 'Catálogo'}</h1>
          <p>{query ? 'Refina tu búsqueda con los filtros del catálogo.' : active?.description ?? 'Encuentra calzado para mujer y hombre, carteras y otros accesorios de cuero.'}</p>
        </div>
        <img src={media(image)} alt={imageAlt} width="800" height="420" />
      </div>
      <nav className="collection-nav" aria-label="Colecciones">
        <NavLink to="/catalogo" end>Todo</NavLink>
        {shopLinks.map((link) => <NavLink to={link.to} key={link.to}>{link.label}</NavLink>)}
      </nav>
      {available.length > 0 && <div className="filters" aria-label="Filtros de catálogo">
        {sizes.length > 0 && <label>Talla EU <select value={size} onChange={(event) => update('talla', event.target.value)}>
          <option value="">Todas</option>
          {sizes.map((item) => <option key={item}>{item}</option>)}
        </select></label>}
        <label>Color <select value={color} onChange={(event) => update('color', event.target.value)}>
          <option value="">Todos</option>
          {colors.map((item) => <option key={item}>{item}</option>)}
        </select></label>
        <label>Precio <select value={maxPrice} onChange={(event) => update('precio', event.target.value)}>
          <option value="">Cualquiera</option><option value="200">Hasta S/ 200</option><option value="250">Hasta S/ 250</option><option value="300">Hasta S/ 300</option>
        </select></label>
        <label>Ordenar <select value={sort} onChange={(event) => update('orden', event.target.value)}>
          <option value="">Relevancia</option><option value="asc">Menor precio</option><option value="desc">Mayor precio</option>
        </select></label>
        {hasFilters && <button type="button" className="text-link" onClick={clear}>Limpiar filtros</button>}
      </div>}
      <p className="results-count" aria-live="polite">{products.length} {products.length === 1 ? 'producto' : 'productos'}</p>
      {products.length > 0 ? <section aria-labelledby="catalog-results">
        <h2 id="catalog-results" className="sr-only">Productos del catálogo</h2>
        <div className="product-grid">{products.map((product) => <ProductCard key={`${product.id}-${color}`} product={product} initialColor={color}/>)}</div>
      </section> : <div className="route-empty">
        <SearchX size={32}/><h2>{collection === 'ofertas' && !query ? 'Sin promociones activas' : 'No hay coincidencias'}</h2>
        <p>{collection === 'ofertas' && !query ? 'Puedes explorar los últimos modelos de la colección.' : 'Cambia los filtros o prueba con otra búsqueda.'}</p>
        {hasFilters ? <button type="button" className="button button-dark" onClick={clear}>Limpiar filtros</button>
          : <Link to={collection === 'ofertas' ? '/coleccion/novedades' : '/catalogo'} className="button button-dark">
            {collection === 'ofertas' ? 'Ver novedades' : 'Ver todo el catálogo'} <ArrowUpRight size={18}/>
          </Link>}
      </div>}
    </div>
  )
}
