import { ArrowUpRight, FlaskConical, MoveUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { metalFamilies } from '../../data/products.js'
import { Reveal } from '../ui/Reveal.jsx'

export function MetalExplorer() {
  const [activeMetal, setActiveMetal] = useState(0)

  return (
    <section className="applications-section">
      <div className="shell applications-layout mx-auto grid w-full max-w-[1280px] px-5 md:px-8">
        <Reveal className="applications-copy">
          <div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> APPLICATIONS</div>
          <h2>Every alloy has<br />a <span>story to tell.</span></h2>
          <p>Make the chemistry visible. Explore the metal families that keep modern industry moving.</p>
          <Link to="/applications" className="text-link text-link-light">Find your application <ArrowUpRight size={16} /></Link>
          <div className="application-feature"><FlaskConical size={18} /><span>From incoming inspection to final melt control</span></div>
        </Reveal>
        <Reveal className="metal-explorer-reveal"><div className="metal-explorer">
          <div className="explorer-top"><span>METAL FAMILY EXPLORER</span><span>SELECT AN ELEMENT <MoveUpRight size={13} /></span></div>
          <div className="metal-list" role="tablist" aria-label="Metal family">
            {metalFamilies.map((metal, index) => (
              <button className={activeMetal === index ? 'metal-row metal-row-active' : 'metal-row'} key={metal.symbol} onClick={() => setActiveMetal(index)} role="tab" aria-selected={activeMetal === index}>
                <span className="metal-symbol">{metal.symbol}</span><span className="metal-name">{metal.name}<small>{metal.detail}</small></span><span className="metal-count">{metal.count}</span><ArrowUpRight className="metal-arrow" size={18} />
              </button>
            ))}
          </div>
          <div className="explorer-bottom"><span><i className="live-dot" /> APPLICATION LIBRARY</span><span>{String(activeMetal + 1).padStart(2, '0')} / {String(metalFamilies.length).padStart(2, '0')}</span></div>
        </div></Reveal>
      </div>
    </section>
  )
}
