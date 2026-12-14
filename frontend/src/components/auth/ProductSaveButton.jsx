import { useState } from 'react'
import { Heart } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/useAuth.js'

export function ProductSaveButton({ product, compact = false }) {
  const { user, isProductSaved, toggleSavedProduct } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const saved = isProductSaved(product?._id)

  async function handleClick() {
    if (!user) {
      navigate(`/login?returnTo=${encodeURIComponent(location.pathname)}`)
      return
    }
    setBusy(true)
    setError('')
    try {
      await toggleSavedProduct(product)
    } catch (error) {
      setError(error.message)
    } finally {
      setBusy(false)
    }
  }

  return <div className="save-product-wrap">
    <button className={`save-product ${compact ? 'save-product-compact' : ''} ${saved ? 'is-saved' : ''}`} type="button" onClick={handleClick} disabled={busy} aria-pressed={saved} aria-label={saved ? `Remove ${product.name} from saved instruments` : `Save ${product.name}`}>
      <Heart size={compact ? 16 : 17} fill={saved ? 'currentColor' : 'none'} />
      {!compact && <span>{saved ? 'Saved' : 'Save'}</span>}
    </button>
    {error && <span className="save-error" role="status">{error}</span>}
  </div>
}
