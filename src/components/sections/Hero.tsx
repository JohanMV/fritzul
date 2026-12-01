import { useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react'
import { AnimatePresence, m, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import { media } from '../../features/catalog/catalog'

const heroPhotos = [
  { image: 'hero', label: 'Mocasines de cuero color vino' },
  { image: 'hero-vera', label: 'Slingback Vera de cuero negro' },
  { image: 'hero-bruno', label: 'Botines Chelsea Bruno de cuero coñac' },
] as const

export function Hero() {
  const reduced = useReducedMotion()
  const [photoIndex, setPhotoIndex] = useState(0)
  const [pendingIndex, setPendingIndex] = useState<number | null>(null)
  const [photoError, setPhotoError] = useState(false)
  const visiblePhotos = pendingIndex === null ? [photoIndex] : [photoIndex, pendingIndex]
  const duration = reduced ? 0 : .42

  function nextPhoto() {
    if (pendingIndex !== null) return
    setPhotoError(false)
    setPendingIndex((photoIndex + 1) % heroPhotos.length)
  }

  return (
    <section className="hero" aria-labelledby="hero-title" data-enter>
      <AnimatePresence>
        {visiblePhotos.map((index) => {
          const { image } = heroPhotos[index]
          const isCurrent = index === photoIndex
          return (
            <m.picture key={image} className="hero-picture" aria-hidden="true"
              initial={index === 0 && isCurrent ? (reduced ? false : { scale: 1.055 }) : { opacity: 0 }}
              animate={{ scale: 1, opacity: isCurrent ? 1 : 0 }} exit={{ opacity: 0 }}
              transition={{ scale: { duration: 1.2, ease: [.22, 1, .36, 1] }, opacity: { duration, ease: 'easeOut' } }}
            >
              <source media="(max-width: 820px)" srcSet={media(`${image}-mobile`)}/>
              <img src={media(image)} width="1536" height="1024" fetchPriority={index === 0 ? 'high' : 'auto'} alt=""
                onLoad={() => {
                  if (index !== pendingIndex) return
                  setPhotoIndex(index)
                  setPendingIndex(null)
                }}
                onError={() => {
                  if (index !== pendingIndex) return
                  setPendingIndex(null)
                  setPhotoError(true)
                }}
              />
            </m.picture>
          )
        })}
      </AnimatePresence>
      <div className="wrap hero-wrap">
        <m.div className="hero-content"
          initial={reduced ? false : { opacity: .72, y: 18 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .75, ease: [.22, 1, .36, 1] }}
        >
          <p className="eyebrow hero-eyebrow"><span/> Calzado y accesorios de cuero</p>
          <h1 id="hero-title">Calzado con<br/> <em>carácter.</em></h1>
          <p className="hero-description">Mocasines, botines y zapatos para mujer y hombre. Carteras de cuero para completar el conjunto.</p>
          <div className="hero-actions">
            <Link className="button button-light" to="/catalogo">Explorar colección <ArrowUpRight size={18}/></Link>
            <a className="text-link hero-link" href="#categorias">Ver categorías <ArrowDown size={16}/></a>
          </div>
        </m.div>
        <button className="hero-photo-switch" type="button" aria-label={photoError ? 'Reintentar cargar la siguiente foto' : 'Ver siguiente foto'} aria-disabled={pendingIndex !== null} onClick={nextPhoto}>
          <ArrowRight size={20} aria-hidden="true"/>
        </button>
        <p className="sr-only" role="status">
          {photoError ? 'No se pudo cargar la siguiente foto.' : pendingIndex !== null ? 'Cargando la siguiente foto.' : `Foto ${photoIndex + 1} de ${heroPhotos.length}. ${heroPhotos[photoIndex].label}.`}
        </p>
      </div>
    </section>
  )
}
