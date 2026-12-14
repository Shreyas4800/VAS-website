import { useEffect, useState } from 'react'
import { ArrowUpRight, Heart } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/useAuth.js'
import { ProductCard } from '../components/products/ProductCard.jsx'
import { PageHero } from '../components/ui/PageHero.jsx'
import { apiRequest } from '../services/api.js'

export function SavedProductsPage() {
  const { user } = useAuth()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    apiRequest('/users/me/saved-products')
      .then((response) => setProducts(response.data))
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false))
  }, [])

  const savedIds = new Set(user?.savedProductIds || [])
  const visibleProducts = products.filter((product) => savedIds.has(product._id))

  return (
    <>
      <PageHero eyebrow="MY INSTRUMENTS" title="Your shortlist." accent="All in one place." description={`Welcome, ${user?.name || 'metal analysis explorer'}. Save instruments you want to compare or discuss with our team.`} />
      <section className="section saved-products-section"><div className="shell mx-auto w-full max-w-[1280px] px-5 md:px-8">
        <div className="saved-heading"><span><Heart size={17} /> {visibleProducts.length} SAVED {visibleProducts.length === 1 ? 'INSTRUMENT' : 'INSTRUMENTS'}</span><Link to="/products" className="text-link">Explore all instruments <ArrowUpRight size={16} /></Link></div>
        {loading && <div className="empty-state" role="status">Loading your shortlist…</div>}
        {error && <div className="empty-state" role="alert">{error}</div>}
        {!loading && !error && visibleProducts.length > 0 && <div className="product-grid">{visibleProducts.map((product) => <ProductCard key={product._id} product={product} />)}</div>}
        {!loading && !error && visibleProducts.length === 0 && <div className="saved-empty"><Heart size={25} /><h2>Your shortlist is ready.</h2><p>Save an instrument while browsing and it will be waiting here next time you sign in.</p><Link className="button button-dark" to="/products">Browse instruments <ArrowUpRight size={16} /></Link></div>}
      </div></section>
    </>
  )
}
