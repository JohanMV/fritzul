import { useEffect, useRef } from 'react'
import { m, useReducedMotion } from 'motion/react'
import { Route, Routes, useLocation, useNavigationType } from 'react-router-dom'
import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { ShopProvider } from './features/cart/ShopProvider'
import { ShopPanels } from './features/cart/ShopPanels'
import { catalog } from './features/catalog/catalogService'
import { HomePage } from './pages/HomePage'
import { CatalogPage } from './pages/CatalogPage'
import { ProductPage } from './pages/ProductPage'
import { CheckoutPage, FavoritesPage } from './pages/ShopPages'
import { AboutPage, ContactPage, NotFoundPage, PolicyPage } from './pages/InfoPages'

const defaultTitle = 'Fritzúl | Calzado y accesorios de cuero'
const defaultDescription = 'Explora Fritzúl: calzado para mujer y hombre, carteras y accesorios de cuero. Descubre la colección y elige tus favoritos.'
const pageTitles: Record<string, string> = {
  '/catalogo': 'Catálogo', '/coleccion/mujer': 'Calzado para mujer', '/coleccion/hombre': 'Calzado para hombre',
  '/coleccion/accesorios': 'Accesorios de cuero', '/coleccion/novedades': 'Novedades', '/coleccion/ofertas': 'Ofertas',
  '/favoritos': 'Tus favoritos', '/carrito': 'Tu bolsa', '/checkout': 'Revisa tu pedido',
  '/nosotros': 'Materiales y acabados', '/contacto': 'Contacto',
  '/ayuda/envios': 'Envíos y devoluciones', '/ayuda/privacidad': 'Privacidad', '/ayuda/terminos': 'Términos y condiciones',
}

function Storefront() {
  const { pathname } = useLocation()
  const navigationType = useNavigationType()
  const reducedMotion = useReducedMotion()
  const main = useRef<HTMLElement>(null)
  const previousPath = useRef(pathname)

  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/'
    const product = path.startsWith('/producto/') ? catalog.get(path.split('/')[2]) : undefined
    const title = product?.name ?? pageTitles[path]
    document.title = path === '/' ? defaultTitle : `${title ?? 'Página no disponible'} | Fritzúl`
    document.querySelector('meta[name="description"]')?.setAttribute('content', product?.description ?? defaultDescription)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', document.title)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', product?.description ?? defaultDescription)
    const shareImage = new URL(product?.image ?? '/media/hero.webp', window.location.origin)
    document.querySelector('meta[property="og:image"]')?.setAttribute('content', shareImage.href)
    if (pathname !== previousPath.current && navigationType !== 'POP') {
      window.scrollTo({ top: 0, behavior: 'instant' })
      main.current?.focus({ preventScroll: true })
    }
    previousPath.current = pathname
  }, [pathname, navigationType])

  return (
    <>
      <Header />
      <main id="contenido" ref={main} tabIndex={-1}>
        <m.div key={pathname}
          initial={reducedMotion ? false : { opacity: 0.88, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: 'easeOut' }}
        >
        <Routes>
          <Route path="/" element={<HomePage/>}/>
          <Route path="/catalogo" element={<CatalogPage/>}/>
          <Route path="/coleccion/:collection" element={<CatalogPage/>}/>
          <Route path="/producto/:id" element={<ProductPage/>}/>
          <Route path="/favoritos" element={<FavoritesPage/>}/>
          <Route path="/carrito" element={<CheckoutPage cartPage/>}/>
          <Route path="/checkout" element={<CheckoutPage/>}/>
          <Route path="/nosotros" element={<AboutPage/>}/>
          <Route path="/contacto" element={<ContactPage/>}/>
          <Route path="/ayuda/:topic" element={<PolicyPage/>}/>
          <Route path="*" element={<NotFoundPage/>}/>
        </Routes>
        </m.div>
      </main>
      <Footer />
      <ShopPanels />
    </>
  )
}

export default function App() {
  return <ShopProvider><Storefront/></ShopProvider>
}
