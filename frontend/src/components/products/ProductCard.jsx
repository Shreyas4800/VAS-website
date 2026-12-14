import { ArrowUpRight, Atom } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ProductArtwork } from './ProductArtwork.jsx'
import { ProductSaveButton } from '../auth/ProductSaveButton.jsx'

export function ProductCard({ product }) {
  return (
    <article className="product-card surface-card transition duration-300 hover:-translate-y-1">
      <div className="product-card-art-wrap"><ProductArtwork product={product} /><ProductSaveButton product={product} compact /></div>
      <div className="product-card-body">
        <div className="product-meta"><span>{product.series}</span><span className="product-tag">{product.tag}</span></div>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="product-card-foot">
          <span><Atom size={15} /> {product.range}</span>
          <Link to={`/products/${product.slug}`} aria-label={`View ${product.name}`}><ArrowUpRight size={19} /></Link>
        </div>
      </div>
    </article>
  )
}
