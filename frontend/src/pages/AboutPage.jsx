import { createElement } from 'react'
import { ArrowUpRight, Award, Compass, Lightbulb, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHero } from '../components/ui/PageHero.jsx'

const values = [
  { title: 'Expertise', description: 'A team shaped by years of hands-on spectroscopy and metallurgy experience.', icon: Award },
  { title: 'Innovation', description: 'Practical advances that help make accurate analysis more accessible.', icon: Lightbulb },
  { title: 'Reliability', description: 'Careful engineering and testing for consistent results in real workflows.', icon: ShieldCheck },
  { title: 'Partnership', description: 'Support and guidance that stay close to the customer’s work.', icon: Compass },
]

const milestones = [
  { year: '2012', title: 'First instrument', description: 'VAS introduced its first spectrometer and began building a dedicated OES range.' },
  { year: '2018', title: 'CCD innovation', description: 'A new generation of CCD OES technology expanded the product portfolio.' },
  { year: '2020', title: 'More accessible analysis', description: 'The range grew with a focus on practical, economical metal analysis.' },
  { year: '2023+', title: 'A broader portfolio', description: 'New analyzer models brought more choice across performance and application needs.' },
]

export function AboutPage() {
  return (
    <>
      <PageHero eyebrow="ABOUT VAS" title="Precision is a practice." accent="We keep improving it." description="VAS Spectrometers develops optical emission spectroscopy solutions for metal producers and laboratories." />
      <section className="section about-intro"><div className="shell about-intro-layout mx-auto grid w-full max-w-[1280px] px-5 md:px-8"><div><div className="eyebrow"><span className="eyebrow-line" /> OUR APPROACH</div><h2 className="section-title">Useful innovation.<br /><span>Dependable engineering.</span></h2></div><div><p className="body-copy">Every instrument is designed around the realities of metal analysis: reliable measurements, clear workflows, and responsive support. Our aim is to give teams the information they need to make confident decisions in production and in the lab.</p><Link to="/contact" className="text-link">Meet our team <ArrowUpRight size={16} /></Link></div></div></section>
      <section className="values-section"><div className="shell mx-auto w-full max-w-[1280px] px-5 md:px-8"><div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> WHAT GUIDES US</div><div className="values-grid">{values.map(({ title, description, icon }) => <article className="value-card" key={title}>{createElement(icon, { size: 21 })}<h3>{title}</h3><p>{description}</p></article>)}</div></div></section>
      <section className="section timeline-section"><div className="shell mx-auto w-full max-w-[1280px] px-5 md:px-8"><div className="eyebrow"><span className="eyebrow-line" /> OUR JOURNEY</div><h2 className="section-title">A timeline of<br /><span>steady progress.</span></h2><div className="timeline-grid">{milestones.map((milestone) => <article className="timeline-item" key={milestone.year}><span className="timeline-year">{milestone.year}</span><span className="timeline-dot" /><h3>{milestone.title}</h3><p>{milestone.description}</p></article>)}</div><p className="timeline-note">Milestones summarized from the company booklet; confirm wording and dates before publication.</p></div></section>
    </>
  )
}
