import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, CircleHelp } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { PageHero } from '../components/ui/PageHero.jsx'
import { ProductArtwork } from '../components/products/ProductArtwork.jsx'
import { NotFoundPage } from './NotFoundPage.jsx'
import { ProductSaveButton } from '../components/auth/ProductSaveButton.jsx'
import { apiRequest } from '../services/api.js'

export function ProductDetailPage() {
  const { slug } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    Promise.resolve().then(() => {
      if (active) setLoading(true)
      return apiRequest(`/products/${slug}`)
    })
      .then((response) => { if (active) setProduct(response.data) })
      .catch(() => { if (active) setProduct(null) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [slug])

  if (loading) return <div className="auth-loading" role="status">Loading instrument details…</div>
  if (!product) return <NotFoundPage />

  return (
    <>
      <PageHero eyebrow={product.series} title={product.name} accent="Made for metal." description={product.description} />
      <section className="section product-detail-section">
        <div className="shell product-detail-layout mx-auto grid w-full max-w-[1280px] px-5 md:px-8">
          <div className="product-detail-art"><ProductArtwork product={product} /></div>
          <div className="product-detail-copy"><span className="product-tag">{product.tag}</span><h2>Precision that fits<br />your process.</h2><p className="body-copy">A VAS optical emission spectrometer configured for the needs of metal producers and analytical laboratories. Talk with our team about sample types, element coverage, and workflow requirements.</p><div className="detail-range"><span className="detail-range-value">{product.range}</span><span className="detail-range-label">CONFIGURATION DEPENDENT</span></div><ul className="detail-list">{product.details.map((detail) => <li key={detail}><Check size={16} />{detail}</li>)}</ul><div className="detail-actions"><Link to="/contact" className="button button-dark">Discuss this instrument <ArrowRight size={16} /></Link><ProductSaveButton product={product} /></div></div>
        </div>
      </section>
      <section className="detail-support"><div className="shell detail-support-inner mx-auto w-full max-w-[1280px] px-5 md:px-8"><CircleHelp size={19} /><span>Need exact specifications for your alloy or market?</span><Link to="/contact">Ask our team <ArrowUpRight size={15} /></Link></div></section>
      <div className="shell back-link mx-auto w-full max-w-[1280px] px-5 md:px-8"><Link to="/products"><ArrowLeft size={15} /> All instruments</Link></div>
    </>
  )
}
