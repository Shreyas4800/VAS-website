import { ArrowDownRight, ArrowRight, ArrowUpRight, ScanLine } from 'lucide-react'
import { Link } from 'react-router-dom'

export function HeroSection() {
  return (
    <section className="home-hero">
      <div className="hero-grain" />
      <div className="shell hero-layout mx-auto grid w-full max-w-[1280px] px-5 md:px-8">
        <div className="hero-copy animate-in">
          <div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> OPTICAL EMISSION SPECTROMETRY <span className="eyebrow-index">01 / 04</span></div>
          <h1>Know your metal.<br /><span>Own your edge.</span></h1>
          <p className="hero-lead">A better read on every melt. Discover reliable metal analysis, built around the way your world works.</p>
          <div className="hero-actions"><Link className="button button-accent" to="/products">Explore instruments <ArrowRight size={17} /></Link><a className="text-link text-link-light" href="#how-it-works">See how it works <ArrowDownRight size={16} /></a></div>
          <div className="hero-note"><span className="note-rule" /> Engineered for the people who make things matter.</div>
        </div>
        <div className="hero-visual">
          <div className="visual-halo" />
          <div className="visual-index">VAS / INSTRUMENT 001</div>
          <div className="hero-photo-frame"><img className="hero-product-photo" src="/assets/products/gold-plus-x.jpg" alt="Gold Plus X spectrometer in a foundry" fetchPriority="high" /><span className="hero-photo-scan" /><span className="hero-photo-glow" /><span className="hero-sparks" /></div>
          <div className="visual-caption"><span className="caption-dot" /> GOLD PLUS X <span>HIGH PERFORMANCE OES</span></div>
          <div className="visual-callout callout-top"><ScanLine size={15} /><span>Optical precision</span><i /></div>
          <div className="visual-callout callout-bottom"><span className="callout-pulse" /> 5-AXIS <small>ADVANCED OPTICAL PLATFORM</small></div>
          <div className="visual-coordinates">19° 04′ N<br />72° 52′ E</div>
        </div>
        <div className="hero-scroll"><span /> SCROLL TO EXPLORE <ArrowUpRight size={12} /></div>
      </div>
    </section>
  )
}
