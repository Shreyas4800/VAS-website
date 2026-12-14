export function ProductArtwork({ product }) {
  return (
    <div className={`product-art product-art-${product.color}`}>
      <img className="product-photo" src={product.image} alt={`${product.name} optical emission spectrometer in an industrial setting`} loading="lazy" decoding="async" />
      <span className="product-photo-shade" />
      <span className="product-photo-ring product-photo-ring-one" />
      <span className="product-photo-ring product-photo-ring-two" />
      <span className="product-art-label">VAS / OES <i /> {product.tag}</span>
      <span className="product-art-coordinate">INSTRUMENT / {product.color === 'amber' ? '01' : product.color === 'silver' ? '02' : '03'}</span>
    </div>
  )
}
