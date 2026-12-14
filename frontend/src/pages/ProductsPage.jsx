import { useEffect, useState } from 'react'
import { ArrowUpRight, Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHero } from '../components/ui/PageHero.jsx'
import { ProductCard } from '../components/products/ProductCard.jsx'
import { apiRequest } from '../services/api.js'

export function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState('')
  const [query, setQuery] = useState('')
  const [products, setProducts] = useState([])
  const [availableCategories, setAvailableCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    apiRequest('/products?limit=50')
      .then((response) => setAvailableCategories([...new Set(response.data.map((product) => product.category))]))
      .catch(() => {})
  }, [])

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const params = new URLSearchParams()
      if (activeCategory) params.set('category', activeCategory)
      if (query.trim()) params.set('q', query.trim())
      setLoading(true)
      setError('')
      apiRequest(`/products?${params.toString()}`)
        .then((response) => setProducts(response.data))
        .catch((requestError) => setError(requestError.message))
        .finally(() => setLoading(false))
    }, 220)
    return () => window.clearTimeout(timer)
  }, [activeCategory, query])

  return (
    <>
      <PageHero eyebrow="INSTRUMENTS" title="The right read." accent="For what you make." description="Explore stationary optical emission spectrometers for metal analysis, from growing operations to demanding production environments." />
      <section className="section products-section">
        <div className="shell mx-auto w-full max-w-[1280px] px-5 md:px-8">
          <div className="catalog-toolbar">
            <div className="filter-list" role="group" aria-label="Filter instruments">
              <button className={activeCategory === '' ? 'filter-chip filter-chip-active' : 'filter-chip'} onClick={() => setActiveCategory('')}>All instruments</button>
              {availableCategories.map((category) => <button key={category} className={activeCategory === category ? 'filter-chip filter-chip-active' : 'filter-chip'} onClick={() => setActiveCategory(category)}>{category}</button>)}
            </div>
            <label className="catalog-search"><Search size={16} /><span className="sr-only">Search products</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search instruments" /></label>
          </div>
          {error && <div className="empty-state" role="alert">{error}</div>}
          {!error && loading && <div className="empty-state" role="status">Finding instruments…</div>}
          {!error && !loading && products.length > 0 && <div className="product-grid">{products.map((product) => <ProductCard key={product._id} product={product} />)}</div>}
          {!error && !loading && products.length === 0 && <div className="empty-state">No instruments match that search. Try another model name or category.</div>}
          <div className="catalog-note"><span>NEED A HAND CHOOSING?</span><p>Our team can help you match an instrument to your alloy mix, throughput, and lab workflow.</p><Link className="text-link" to="/contact">Talk with a specialist <ArrowUpRight size={16} /></Link></div>
        </div>
      </section>
    </>
  )
}
