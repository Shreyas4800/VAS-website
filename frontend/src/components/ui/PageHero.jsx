export function PageHero({ eyebrow, title, accent, description }) {
  return (
    <section className="page-hero">
      <div className="shell page-hero-inner mx-auto w-full max-w-[1280px] px-5 md:px-8">
        <div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> {eyebrow}</div>
        <h1>{title}<br /><span>{accent}</span></h1>
        {description && <p>{description}</p>}
      </div>
    </section>
  )
}
