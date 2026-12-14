import { useState } from 'react'
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { PageHero } from '../components/ui/PageHero.jsx'
import { apiRequest } from '../services/api.js'

export function ContactPage() {
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    setSubmitting(true)
    setNotice('')
    setError('')
    try {
      await apiRequest('/inquiries', {
        method: 'POST',
        body: {
          name: formData.get('name'),
          email: formData.get('email'),
          company: formData.get('company'),
          productName: formData.get('product'),
          message: formData.get('message'),
          source: 'website',
        },
      })
      form.reset()
      setNotice('Thanks. Your enquiry has been received by the VAS team.')
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <PageHero eyebrow="CONTACT" title="Letâ€™s make your" accent="next decision clearer." description="Tell us about your metal analysis needs. Our team can help you explore instruments, applications, and support." />
      <section className="section contact-page-section"><div className="shell contact-page-layout mx-auto grid w-full max-w-[1280px] px-5 md:px-8">
        <div className="contact-details"><div className="eyebrow"><span className="eyebrow-line" /> GET IN TOUCH</div><h2>Talk to a specialist.</h2><p className="body-copy">Share what you make and what you need to measure. Weâ€™ll help you find a useful next step.</p>
          <a className="contact-detail" href="mailto:sales@vasbharat.com"><span><Mail size={19} /></span><div><small>EMAIL OUR TEAM</small><strong>sales@vasbharat.com</strong></div><ArrowUpRight size={17} /></a>
          <a className="contact-detail" href="tel:+912267413962"><span><Phone size={19} /></span><div><small>CALL HEAD OFFICE</small><strong>+91 (022) 6741 3962</strong></div><ArrowUpRight size={17} /></a>
          <div className="contact-detail"><span><MapPin size={19} /></span><div><small>HEADQUARTERS</small><strong>Sakinaka, Andheri East<br />Mumbai 400 072, India</strong></div></div>
          
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-heading"><span>YOUR ENQUIRY</span></div>
          <label>Your name<input name="name" autoComplete="name" required placeholder="e.g. Aditi Sharma" /></label>
          <label>Work email<input name="email" type="email" autoComplete="email" required placeholder="you@company.com" /></label>
          <div className="form-two-col"><label>Company<input name="company" autoComplete="organization" placeholder="Company name" /></label><label>Interested in<select name="product" defaultValue=""><option value="">Choose an instrument</option><option>eMission 2</option><option>Not sure yet</option></select></label></div>
          <label>How can we help?<textarea name="message" required rows="4" placeholder="Tell us about your alloys, application, or questionsâ€¦" /></label>
          <button className="button button-dark form-submit" type="submit" disabled={submitting}>{submitting ? 'Sending enquiryâ€¦' : 'Send enquiry'} <ArrowUpRight size={17} /></button>
          {notice && <p className="form-notice" role="status">{notice}</p>}
          {error && <p className="form-error" role="alert">{error}</p>}
          <p className="form-privacy">Your enquiry is securely submitted to our team for follow-up.</p>
        </form>
      </div></section>
    </>
  )
}

