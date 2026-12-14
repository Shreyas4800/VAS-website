import { createElement } from 'react'
import { ArrowRight, ArrowUpRight, Check, Factory, ScanLine, ShieldCheck, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { FeaturedProducts } from '../components/home/FeaturedProducts.jsx'
import { HeroSection } from '../components/home/HeroSection.jsx'
import { MetalExplorer } from '../components/home/MetalExplorer.jsx'
import { Reveal } from '../components/ui/Reveal.jsx'

const processSteps = [
  { number: '01', title: 'Prepare', copy: 'Prepare a representative metal sample for a clean, repeatable read.', icon: ScanLine },
  { number: '02', title: 'Measure', copy: 'A controlled spark excites the sample and reveals its spectral signature.', icon: Sparkles },
  { number: '03', title: 'Understand', copy: 'See the elemental composition and make your next move with confidence.', icon: Check },
]

const strengths = [
  { title: 'Built for repeatability', copy: 'Stable optics and thoughtful engineering help deliver consistent results shift after shift.', icon: ShieldCheck },
  { title: 'Designed for real production', copy: 'Practical workflows for foundries, steel plants, quality labs, and metal recyclers.', icon: Factory },
  { title: 'People behind the precision', copy: 'Guidance, training, and service help your instrument keep earning its place.', icon: Check },
]

export function HomePage() {
  return (
    <>
      <HeroSection />
      <section className="proof-strip" aria-label="Company highlights">
        <div className="shell proof-grid mx-auto w-full max-w-[1280px] px-5 md:px-8">
          <div className="proof-intro"><span className="proof-kicker">MADE FOR METAL. BUILT ON EXPERIENCE.</span><span>Precision that earns its place on your floor.</span></div>
          <div className="proof-stat"><strong>2012</strong><small>FIRST OES<br />INTRODUCED</small></div>
          <div className="proof-stat"><strong>40<span>+</span></strong><small>ELEMENTS<br />IN OUR RANGE</small></div>
          <div className="proof-stat"><strong>22<span>+</span></strong><small>COUNTRIES<br />SERVED*</small></div>
          <div className="proof-footnote">*Company booklet figures, confirm current approved numbers.</div>
        </div>
      </section>
      <div className="signal-marquee" aria-hidden="true">
        <div className="signal-marquee-track">
          {[0, 1].map((copy) => <div className="signal-marquee-copy" key={copy}>
            <span>SPARK</span><i>✳</i><span>ANALYZE</span><i>✳</i><span>VERIFY</span><i>✳</i><span>REPEAT</span><i>✳</i>
          </div>)}
        </div>
      </div>
      <FeaturedProducts />
      <MetalExplorer />
      <section id="how-it-works" className="section process-section">
        <div className="shell process-layout mx-auto grid w-full max-w-[1280px] px-5 md:px-8">
          <Reveal className="process-heading"><div className="eyebrow"><span className="eyebrow-line" /> THE OES ADVANTAGE</div><h2>One spark.<br /><span>A clearer picture.</span></h2><p>Optical emission spectroscopy turns a small sample into the elemental insight your team needs to make confident decisions.</p><Link to="/applications" className="button button-dark">Explore applications <ArrowRight size={16} /></Link></Reveal>
          <Reveal className="process-steps"><div className="process-line" />{processSteps.map(({ number, title, copy, icon }) => <article className="process-step" key={number}><span className="step-number">{number}</span><span className="step-icon">{createElement(icon, { size: 19 })}</span><div><h3>{title}</h3><p>{copy}</p></div></article>)}</Reveal>
        </div>
      </section>
      <section className="difference-section">
        <div className="shell difference-layout mx-auto grid w-full max-w-[1280px] px-5 md:px-8">
          <Reveal className="difference-title"><div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> THE VAS DIFFERENCE</div><h2>Good data.<br /><span>Better decisions.</span></h2></Reveal>
          <Reveal className="difference-points">{strengths.map(({ title, copy, icon }) => <article className="difference-point" key={title}><span className="difference-icon">{createElement(icon, { size: 20 })}</span><div><h3>{title}</h3><p>{copy}</p></div></article>)}</Reveal>
        </div>
        <div className="difference-stamp">VAS / INDIA<br /><span>BUILT FOR METALLURGY</span></div>
      </section>
      <section className="story-section">
        <div className="shell story-layout mx-auto grid w-full max-w-[1280px] px-5 md:px-8">
          <Reveal className="story-label"><span className="eyebrow"><span className="eyebrow-line" /> OUR STORY</span><span className="story-year">2012 <i>—</i> NOW</span></Reveal>
          <Reveal className="story-copy"><h2>Precision is a practice.<br /><span>We keep improving it.</span></h2><p>From our first OES instruments to a growing global footprint, our focus stays on useful innovation, dependable engineering, and the people behind every measurement.</p><Link to="/about" className="text-link">Get to know VAS <ArrowUpRight size={16} /></Link></Reveal>
          <Reveal className="story-mark" aria-hidden="true"><span>V</span><span>A</span><span>S</span><i>INSTRUMENTS FOR INDUSTRY</i></Reveal>
        </div>
      </section>
      <section className="contact-section">
        <div className="shell contact-inner mx-auto grid w-full max-w-[1280px] px-5 md:px-8">
          <div className="contact-copy"><div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> START A CONVERSATION</div><h2>Let’s make your<br /><span>next decision clearer.</span></h2><p>Tell us what you make. We’ll help you explore the right analysis setup.</p></div>
          <Link className="contact-button" to="/contact"><span>Talk to our team</span><span className="contact-button-icon"><ArrowUpRight size={22} /></span></Link>
        </div>
      </section>
    </>
  )
}
