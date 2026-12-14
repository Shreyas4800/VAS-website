import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ProductCard } from '../products/ProductCard.jsx'
import { Reveal } from '../ui/Reveal.jsx'
import { SectionHeading } from '../ui/SectionHeading.jsx'
import { apiRequest } from '../../services/api.js'

export function FeaturedProducts() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    apiRequest('/products?limit=3')
      .then((response) => setProducts(response.data))
      .catch(() => setProducts([]))
  }, [])

  return (
    <section className="section products-section">
      <div className="shell mx-auto w-full max-w-[1280px] px-5 md:px-8">
        <SectionHeading
          eyebrow="THE INSTRUMENTS"
          title="Purpose-built."
          accent="Production-proven."
          description="From growing foundries to high-throughput labs, find the right level of precision for your process."
          action={<Link className="text-link" to="/products">Compare the range <ArrowUpRight size={16} /></Link>}
        />
        {products.length > 0 ? <div className="product-grid">{products.map((product, index) => <Reveal key={product._id} delay={index * 0.08}><ProductCard product={product} /></Reveal>)}</div> : <div className="home-products-empty">Instruments will appear here when the catalog is available.</div>}
        <div className="range-note"><span className="range-mark">i</span> Product specifications vary by model and configuration. Contact us to confirm the right fit for your application.</div>
      </div>
    </section>
  )
}
