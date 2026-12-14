import { createElement, useEffect, useState } from 'react'
import { ArrowRight, ArrowUpRight, Check, Factory, FlaskConical, Recycle, Truck, Wrench } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHero } from '../components/ui/PageHero.jsx'
import { ProductCard } from '../components/products/ProductCard.jsx'
import { metalFamilies } from '../data/products.js'
import { apiRequest } from '../services/api.js'

const industryIcons = [Factory, Wrench, Recycle, Truck, FlaskConical]

export function ApplicationsPage() {
  const [applications, setApplications] = useState([])
  const [selectedMetal, setSelectedMetal] = useState('ferrous')
  const [form, setForm] = useState({ metalFamily: 'ferrous', operationScale: 'growing', priority: 'routine' })
  const [recommendations, setRecommendations] = useState([])
  const [recommendationNote, setRecommendationNote] = useState('')
  const [loading, setLoading] = useState(true)
  const [finding, setFinding] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    apiRequest('/applications')
      .then((response) => setApplications(response.data))
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false))
  }, [])

  async function findInstrument(event) {
    event.preventDefault()
    setFinding(true)
    setError('')
    try {
      const response = await apiRequest('/recommendations', { method: 'POST', body: form })
      setRecommendations(response.data)
      setRecommendationNote(response.note)
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setFinding(false)
    }
  }

  const activeApplication = applications.find((application) => application.metal === selectedMetal)
  const activeFamily = metalFamilies.find((family) => family.metal === selectedMetal)

  return (
    <>
      <PageHero eyebrow="APPLICATIONS" title="Analysis for" accent="every alloy story." description="Different metals, different production realities. Explore how optical emission spectroscopy supports quality and process control." />
      <section className="section applications-page-section">
        <div className="shell mx-auto w-full max-w-[1280px] px-5 md:px-8">
          <div className="eyebrow"><span className="eyebrow-line" /> MATERIALS & INDUSTRIES</div>
          <h2 className="section-title applications-page-title">Made to work<br /><span>where you work.</span></h2>
          {loading && <div className="empty-state" role="status">Loading applications...</div>}
          {!loading && !error && <div className="industry-grid">{applications.map((application, index) => {
            const Icon = industryIcons[index % industryIcons.length]
            return (
              <article className="industry-card" key={application._id}>
                <span className="industry-number">{String(index + 1).padStart(2, '0')}</span>
                <span className="industry-icon">{createElement(Icon, { size: 22 })}</span>
                <h3>{application.name}</h3>
                <p>{application.description}</p>
                <span className="industry-tags">{application.industries.join(' / ')}</span>
                <Link to="/contact" aria-label={`Discuss ${application.name}`}><ArrowUpRight size={17} /></Link>
              </article>
            )
          })}</div>}
          {error && <div className="empty-state" role="alert">{error}</div>}
        </div>
      </section>

      <section className="alloy-section">
        <div className="shell alloy-layout mx-auto grid w-full max-w-[1280px] px-5 md:px-8">
          <div>
            <div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> ALLOY FAMILIES</div>
            <h2>Start with<br /><span>your material.</span></h2>
            <p>Select a family to explore the analysis applications available for your team. Exact element coverage varies by model and configuration.</p>
            <div className="alloy-tabs" role="tablist" aria-label="Alloy family">
              {metalFamilies.map((family) => <button className={family.metal === selectedMetal ? 'alloy-tab alloy-tab-active' : 'alloy-tab'} key={family.symbol} onClick={() => setSelectedMetal(family.metal)} role="tab" aria-selected={selectedMetal === family.metal}><span>{family.symbol}</span>{family.name}</button>)}
            </div>
          </div>
          <div className="alloy-panel">
            <div className="alloy-symbol">{activeFamily?.symbol || 'Fe'}</div>
            <span className="alloy-panel-kicker">SELECTED MATERIAL FAMILY</span>
            <h3>{activeApplication?.name || activeFamily?.name}</h3>
            <p>{activeApplication?.description || 'Explore product options for this metal family with a VAS specialist.'}</p>
            <ul>{(activeApplication?.useCases || ['Grade verification', 'Process and melt checks', 'Repeatable quality records']).map((useCase) => <li key={useCase}><Check size={15} />{useCase}</li>)}</ul>
            <Link to="/contact" className="text-link text-link-light">Ask about your application <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="section finder-section">
        <div className="shell mx-auto w-full max-w-[1280px] px-5 md:px-8">
          <div className="finder-intro">
            <div className="eyebrow"><span className="eyebrow-line" /> VAS PRODUCT FINDER</div>
            <h2 className="section-title">A useful place<br /><span>to start comparing.</span></h2>
            <p className="body-copy">Choose what you analyze and what matters in your workflow. This guided shortlist is a starting point for a conversation with a VAS specialist.</p>
          </div>
          <form className="finder-form" onSubmit={findInstrument}>
            <label>Metal family<select value={form.metalFamily} onChange={(event) => setForm({ ...form, metalFamily: event.target.value })}>{metalFamilies.map((family) => <option key={family.symbol} value={family.metal}>{family.name}</option>)}</select></label>
            <label>Operation scale<select value={form.operationScale} onChange={(event) => setForm({ ...form, operationScale: event.target.value })}><option value="startup">Starting in-house</option><option value="growing">Growing operations</option><option value="industrial">High-throughput production</option></select></label>
            <label>Priority<select value={form.priority} onChange={(event) => setForm({ ...form, priority: event.target.value })}><option value="routine">Routine grade checks</option><option value="trace-elements">Trace element coverage</option><option value="low-cost">Cost-conscious setup</option></select></label>
            <button className="button button-dark" disabled={finding}>{finding ? 'Finding a shortlist...' : 'Find my shortlist'} <ArrowRight size={16} /></button>
          </form>
          {error && <p className="form-error" role="alert">{error}</p>}
          {recommendations.length > 0 && <div className="finder-results"><div className="finder-results-heading"><div><span className="finder-results-kicker">YOUR STARTING SHORTLIST</span><h3>Recommended instruments</h3></div><span>{recommendations.length} MATCHES</span></div><div className="product-grid">{recommendations.map(({ product }) => <ProductCard key={product._id} product={product} />)}</div><p className="finder-disclaimer">{recommendationNote}</p></div>}
        </div>
      </section>
    </>
  )
}
