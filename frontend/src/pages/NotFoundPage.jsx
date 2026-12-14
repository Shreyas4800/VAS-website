import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <section className="not-found-page">
      <div className="shell not-found-inner mx-auto w-full max-w-[1280px] px-5 md:px-8">
        <span className="not-found-code">404 / OUT OF RANGE</span>
        <h1>This page isn’t<br /><span>in the spectrum.</span></h1>
        <p>That address may have moved. Head back to the homepage or explore our instruments.</p>
        <div><Link className="button button-dark" to="/"><ArrowLeft size={16} /> Back home</Link><Link className="text-link" to="/products">View instruments <ArrowUpRight size={16} /></Link></div>
      </div>
    </section>
  )
}
