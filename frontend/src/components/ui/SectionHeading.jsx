export function SectionHeading({ eyebrow, title, accent, description, action }) {
  return (
    <div className="section-heading">
      <div>
        <div className="eyebrow"><span className="eyebrow-line" /> {eyebrow}</div>
        <h2 className="section-title">{title}<br /><span>{accent}</span></h2>
      </div>
      {(description || action) && <div className="section-heading-aside">{description && <p>{description}</p>}{action}</div>}
    </div>
  )
}
