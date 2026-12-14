import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-main mx-auto w-full max-w-[1280px] px-5 md:px-8">
        <div className="footer-brand">
          <Link className="wordmark wordmark-footer" to="/" aria-label="VAS Spectrometers home">
            <span className="wordmark-mark">VAS<span>®</span></span>
            <span className="wordmark-rule" />
            <span className="wordmark-sub">SPECTROMETERS</span>
          </Link>
          <p>Optical emission spectrometry for the people shaping what’s next.</p>
        </div>
        <div className="footer-column"><span className="footer-heading">EXPLORE</span><Link to="/products">Instruments <ArrowUpRight size={13} /></Link><Link to="/applications">Applications <ArrowUpRight size={13} /></Link><Link to="/about">Our story <ArrowUpRight size={13} /></Link></div>
        <div className="footer-column"><span className="footer-heading">GET IN TOUCH</span><Link to="/contact">Contact our team <ArrowUpRight size={13} /></Link><a href="mailto:sales@vasbharat.com">sales@vasbharat.com <ArrowUpRight size={13} /></a><span>Mumbai, India</span></div>
      </div>
      <div className="shell footer-bottom mx-auto w-full max-w-[1280px] px-5 md:px-8"><span>© {new Date().getFullYear()} VAS Spectrometers. Concept site for demonstration.</span><span>MADE FOR METAL · BUILT ON EXPERIENCE</span></div>
    </footer>
  )
}
