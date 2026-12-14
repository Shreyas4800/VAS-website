import { useCallback, useEffect, useState } from 'react'
import { ArrowUpRight, Box, ClipboardList, Layers3, Plus, Save, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHero } from '../components/ui/PageHero.jsx'
import { apiRequest } from '../services/api.js'

const emptyProduct = {
  name: '', slug: '', series: 'CORE SERIES', description: '', range: '', color: 'amber', image: '',
  tag: 'NEW MODEL', category: '', details: '', metals: 'ferrous,aluminum,copper,zinc,nickel', targetScale: 'growing',
  featured: false, published: true, order: 0,
}

const emptyApplication = { name: '', slug: '', metal: 'ferrous', industries: '', description: '', useCases: '', relatedProducts: [], published: true, order: 0 }

function splitList(value) {
  return value.split(',').map((item) => item.trim()).filter(Boolean)
}

export function AdminPage() {
  const [summary, setSummary] = useState(null)
  const [products, setProducts] = useState([])
  const [applications, setApplications] = useState([])
  const [inquiries, setInquiries] = useState([])
  const [section, setSection] = useState('products')
  const [productForm, setProductForm] = useState(emptyProduct)
  const [applicationForm, setApplicationForm] = useState(emptyApplication)
  const [editingProductId, setEditingProductId] = useState('')
  const [editingApplicationId, setEditingApplicationId] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const loadDashboard = useCallback(async () => {
    setLoading(true)
    try {
      const [summaryResponse, productResponse, applicationResponse, inquiryResponse] = await Promise.all([
        apiRequest('/admin/dashboard'),
        apiRequest('/admin/products?limit=100'),
        apiRequest('/admin/applications'),
        apiRequest('/admin/inquiries?limit=100'),
      ])
      setSummary(summaryResponse.data)
      setProducts(productResponse.data)
      setApplications(applicationResponse.data)
      setInquiries(inquiryResponse.data)
      setError('')
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { Promise.resolve().then(loadDashboard) }, [loadDashboard])

  async function submitProduct(event) {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    const body = {
      name: formData.get('name'), slug: formData.get('slug'), series: formData.get('series'),
      description: formData.get('description'), range: formData.get('range'), color: formData.get('color'),
      image: formData.get('image'), tag: formData.get('tag'), category: formData.get('category'),
      details: String(formData.get('details')).split('\n').map((item) => item.trim()).filter(Boolean),
      metals: splitList(String(formData.get('metals'))), targetScale: formData.get('targetScale'),
      featured: formData.get('featured') === 'on', published: formData.get('published') === 'on',
      order: Number(formData.get('order')) || 0,
    }
    setSaving(true)
    setError('')
    try {
      await apiRequest(editingProductId ? `/admin/products/${editingProductId}` : '/admin/products', { method: editingProductId ? 'PATCH' : 'POST', body })
      setProductForm(emptyProduct)
      setEditingProductId('')
      setMessage('Instrument saved.')
      await loadDashboard()
    } catch (requestError) { setError(requestError.message) } finally { setSaving(false) }
  }

  async function archiveProduct(product) {
    try {
      if (product.published) await apiRequest(`/admin/products/${product._id}`, { method: 'DELETE' })
      else await apiRequest(`/admin/products/${product._id}`, { method: 'PATCH', body: { published: true } })
      setMessage(product.published ? 'Instrument archived.' : 'Instrument published.')
      await loadDashboard()
    } catch (requestError) { setError(requestError.message) }
  }

  async function submitApplication(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const body = {
      name: formData.get('name'), slug: formData.get('slug'), metal: formData.get('metal'),
      industries: splitList(String(formData.get('industries'))), description: formData.get('description'),
      useCases: splitList(String(formData.get('useCases'))), relatedProducts: applicationForm.relatedProducts,
      published: formData.get('published') === 'on', order: Number(formData.get('order')) || 0,
    }
    setSaving(true)
    setError('')
    try {
      await apiRequest(editingApplicationId ? `/admin/applications/${editingApplicationId}` : '/admin/applications', { method: editingApplicationId ? 'PATCH' : 'POST', body })
      setApplicationForm(emptyApplication)
      setEditingApplicationId('')
      setMessage('Application saved.')
      await loadDashboard()
    } catch (requestError) { setError(requestError.message) } finally { setSaving(false) }
  }

  async function archiveApplication(application) {
    try {
      if (application.published) await apiRequest(`/admin/applications/${application._id}`, { method: 'DELETE' })
      else await apiRequest(`/admin/applications/${application._id}`, { method: 'PATCH', body: { published: true } })
      setMessage(application.published ? 'Application archived.' : 'Application published.')
      await loadDashboard()
    } catch (requestError) { setError(requestError.message) }
  }

  async function updateInquiryStatus(inquiryId, status) {
    try {
      const previousStatus = inquiries.find((item) => item._id === inquiryId)?.status
      await apiRequest(`/admin/inquiries/${inquiryId}/status`, { method: 'PATCH', body: { status } })
      setInquiries((current) => current.map((item) => item._id === inquiryId ? { ...item, status } : item))
      setSummary((current) => current ? { ...current, newInquiries: Math.max(0, current.newInquiries + Number(status === 'new') - Number(previousStatus === 'new')) } : current)
      setMessage('Enquiry status updated.')
    } catch (requestError) { setError(requestError.message) }
  }

  function editProduct(product) {
    setEditingProductId(product._id)
    setProductForm({ ...product, details: product.details.join('\n'), metals: product.metals.join(', ') })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function editApplication(application) {
    setEditingApplicationId(application._id)
    setApplicationForm({ ...application, industries: application.industries.join(', '), useCases: application.useCases.join(', '), relatedProducts: application.relatedProducts.map((item) => item._id) })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <PageHero eyebrow="ADMINISTRATION" title="The control room." accent="Manage the catalog." description="Update the product library, applications, and incoming enquiries from one secure workspace." />
      <section className="section admin-section"><div className="shell mx-auto w-full max-w-[1280px] px-5 md:px-8">
        {error && <div className="admin-alert admin-alert-error" role="alert">{error}</div>}
        {message && <div className="admin-alert admin-alert-success" role="status">{message}<button onClick={() => setMessage('')} aria-label="Dismiss notification"><X size={15} /></button></div>}
        {summary && <div className="admin-stats"><article><Box size={18} /><strong>{summary.products}</strong><span>PUBLISHED INSTRUMENTS</span></article><article><Layers3 size={18} /><strong>{summary.applications}</strong><span>APPLICATIONS</span></article><article><ClipboardList size={18} /><strong>{summary.newInquiries}</strong><span>NEW ENQUIRIES</span></article><article><ClipboardList size={18} /><strong>{summary.allInquiries}</strong><span>TOTAL ENQUIRIES</span></article></div>}
        <div className="admin-tabs" role="tablist" aria-label="Admin sections">
          <button className={section === 'products' ? 'admin-tab admin-tab-active' : 'admin-tab'} onClick={() => setSection('products')}><Box size={15} /> Instruments</button>
          <button className={section === 'applications' ? 'admin-tab admin-tab-active' : 'admin-tab'} onClick={() => setSection('applications')}><Layers3 size={15} /> Applications</button>
          <button className={section === 'inquiries' ? 'admin-tab admin-tab-active' : 'admin-tab'} onClick={() => setSection('inquiries')}><ClipboardList size={15} /> Enquiries <span>{summary?.newInquiries || 0}</span></button>
        </div>
        {loading && <div className="empty-state" role="status">Loading admin workspace…</div>}
        {!loading && section === 'products' && <div className="admin-content">
          <form className="admin-form" onSubmit={submitProduct}>
            <div className="admin-form-title"><div><span>{editingProductId ? 'EDIT INSTRUMENT' : 'ADD AN INSTRUMENT'}</span><h2>{editingProductId ? 'Update product details' : 'Create product'}</h2></div>{editingProductId && <button className="text-link" type="button" onClick={() => { setEditingProductId(''); setProductForm(emptyProduct) }}>Cancel edit <X size={15} /></button>}</div>
            <div className="admin-form-grid"><label>Product name<input name="name" required maxLength="120" value={productForm.name} onChange={(event) => setProductForm({ ...productForm, name: event.target.value })} /></label><label>URL slug<input name="slug" required pattern="[a-z0-9]+(?:-[a-z0-9]+)*" value={productForm.slug} onChange={(event) => setProductForm({ ...productForm, slug: event.target.value })} /></label>
              <label>Series<input name="series" required value={productForm.series} onChange={(event) => setProductForm({ ...productForm, series: event.target.value })} /></label><label>Category<input name="category" required value={productForm.category} onChange={(event) => setProductForm({ ...productForm, category: event.target.value })} /></label>
              <label>Element range<input name="range" required value={productForm.range} onChange={(event) => setProductForm({ ...productForm, range: event.target.value })} /></label><label>Card tag<input name="tag" required value={productForm.tag} onChange={(event) => setProductForm({ ...productForm, tag: event.target.value })} /></label>
              <label>Image path<input name="image" required value={productForm.image} onChange={(event) => setProductForm({ ...productForm, image: event.target.value })} /></label><label>Visual theme<select name="color" value={productForm.color} onChange={(event) => setProductForm({ ...productForm, color: event.target.value })}><option value="amber">Amber</option><option value="silver">Silver</option><option value="ruby">Ruby</option></select></label>
              <label>Target operation scale<select name="targetScale" value={productForm.targetScale} onChange={(event) => setProductForm({ ...productForm, targetScale: event.target.value })}><option value="startup">Startup</option><option value="growing">Growing</option><option value="industrial">Industrial</option></select></label><label>Sort order<input name="order" type="number" min="0" max="10000" value={productForm.order} onChange={(event) => setProductForm({ ...productForm, order: Number(event.target.value) })} /></label>
              <label className="admin-span-all">Short description<textarea name="description" required minLength="10" maxLength="500" rows="2" value={productForm.description} onChange={(event) => setProductForm({ ...productForm, description: event.target.value })} /></label>
              <label className="admin-span-all">Feature lines (one per line)<textarea name="details" rows="3" value={productForm.details} onChange={(event) => setProductForm({ ...productForm, details: event.target.value })} /></label>
              <label className="admin-span-all">Metal families (comma separated)<input name="metals" value={productForm.metals} onChange={(event) => setProductForm({ ...productForm, metals: event.target.value })} /></label>
            </div>
            <div className="admin-form-options"><label><input name="featured" type="checkbox" checked={productForm.featured} onChange={(event) => setProductForm({ ...productForm, featured: event.target.checked })} /> Featured</label><label><input name="published" type="checkbox" checked={productForm.published} onChange={(event) => setProductForm({ ...productForm, published: event.target.checked })} /> Published</label><button className="button button-dark" disabled={saving}>{saving ? 'Saving…' : 'Save instrument'} <Save size={15} /></button></div>
          </form>
          <div className="admin-record-list">{products.map((product) => <article className="admin-record" key={product._id}><div><strong>{product.name}</strong><small>{product.slug} · {product.category}</small><span className={product.published ? 'record-status' : 'record-status record-status-off'}>{product.published ? 'Published' : 'Archived'}</span></div><div><button className="text-link" onClick={() => editProduct(product)}>Edit</button><button className="text-link" onClick={() => archiveProduct(product)}>{product.published ? 'Remove from site' : 'Restore to site'}</button></div></article>)}</div>
        </div>}
        {!loading && section === 'applications' && <div className="admin-content">
          <form className="admin-form" onSubmit={submitApplication}>
            <div className="admin-form-title"><div><span>{editingApplicationId ? 'EDIT APPLICATION' : 'ADD AN APPLICATION'}</span><h2>{editingApplicationId ? 'Update application' : 'Create application'}</h2></div>{editingApplicationId && <button className="text-link" type="button" onClick={() => { setEditingApplicationId(''); setApplicationForm(emptyApplication) }}>Cancel edit <X size={15} /></button>}</div>
            <div className="admin-form-grid"><label>Name<input name="name" required value={applicationForm.name} onChange={(event) => setApplicationForm({ ...applicationForm, name: event.target.value })} /></label><label>URL slug<input name="slug" required value={applicationForm.slug} onChange={(event) => setApplicationForm({ ...applicationForm, slug: event.target.value })} /></label><label>Metal family<select name="metal" value={applicationForm.metal} onChange={(event) => setApplicationForm({ ...applicationForm, metal: event.target.value })}>{['ferrous', 'aluminum', 'copper', 'zinc', 'nickel', 'other'].map((metal) => <option key={metal}>{metal}</option>)}</select></label><label>Industries (comma separated)<input name="industries" required value={applicationForm.industries} onChange={(event) => setApplicationForm({ ...applicationForm, industries: event.target.value })} /></label><label className="admin-span-all">Description<textarea name="description" required minLength="10" maxLength="800" rows="3" value={applicationForm.description} onChange={(event) => setApplicationForm({ ...applicationForm, description: event.target.value })} /></label><label className="admin-span-all">Use cases (comma separated)<input name="useCases" value={applicationForm.useCases} onChange={(event) => setApplicationForm({ ...applicationForm, useCases: event.target.value })} /></label><div className="admin-span-all admin-product-checks"><span>Related instruments</span>{products.filter((product) => product.published).map((product) => <label key={product._id}><input type="checkbox" checked={applicationForm.relatedProducts.includes(product._id)} onChange={(event) => setApplicationForm((current) => ({ ...current, relatedProducts: event.target.checked ? [...current.relatedProducts, product._id] : current.relatedProducts.filter((id) => id !== product._id) }))} /> {product.name}</label>)}</div></div>
            <div className="admin-form-options"><label><input name="published" type="checkbox" checked={applicationForm.published} onChange={(event) => setApplicationForm({ ...applicationForm, published: event.target.checked })} /> Published</label><button className="button button-dark" disabled={saving}>{saving ? 'Saving…' : 'Save application'} <Save size={15} /></button></div>
          </form>
          <div className="admin-record-list">{applications.map((application) => <article className="admin-record" key={application._id}><div><strong>{application.name}</strong><small>{application.slug} · {application.metal}</small><span className={application.published ? 'record-status' : 'record-status record-status-off'}>{application.published ? 'Published' : 'Archived'}</span></div><div><button className="text-link" onClick={() => editApplication(application)}>Edit</button><button className="text-link" onClick={() => archiveApplication(application)}>{application.published ? 'Remove from site' : 'Restore to site'}</button></div></article>)}</div>
        </div>}
        {!loading && section === 'inquiries' && <div className="admin-inquiries">{inquiries.map((inquiry) => <article className="inquiry-record" key={inquiry._id}><div className="inquiry-head"><div><span className="inquiry-date">{new Date(inquiry.createdAt).toLocaleString()}</span><h3>{inquiry.name}</h3></div><select value={inquiry.status} onChange={(event) => updateInquiryStatus(inquiry._id, event.target.value)} aria-label={`Update enquiry status for ${inquiry.name}`}><option value="new">New</option><option value="contacted">Contacted</option><option value="qualified">Qualified</option><option value="closed">Closed</option></select></div><p className="inquiry-contact">{inquiry.email}{inquiry.company && ` · ${inquiry.company}`}{inquiry.productName && ` · ${inquiry.productName}`}</p><p>{inquiry.message}</p></article>)}{inquiries.length === 0 && <div className="empty-state">No enquiries have arrived yet.</div>}</div>}
        <div className="admin-footer"><span>ADMINISTRATOR WORKSPACE</span><Link to="/" className="text-link">Back to website <ArrowUpRight size={15} /></Link></div>
      </div></section>
    </>
  )
}
