import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Hero } from '../components/sections/Hero'
import { Accessories, Campaign, Categories, Featured, Lookbook, Reviews, ShoppingHelp } from '../components/sections/HomeSections'

export function HomePage() {
  return (
    <>
      <Hero />
      <Categories />
      <Featured />
      <Lookbook />
      <Accessories />
      <ShoppingHelp />
      <div className="wrap home-section status-grid"><Campaign /><Reviews reviews={[]}/></div>
      <section className="closing">
        <div className="wrap">
          <h2>Los próximos<br/> pasos son tuyos.</h2>
          <Link to="/catalogo" className="button button-light">Ver todo el catálogo <ArrowUpRight size={18}/></Link>
        </div>
      </section>
    </>
  )
}
