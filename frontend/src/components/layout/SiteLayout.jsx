import { useEffect } from 'react'
import { createElement } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'motion/react'
import { SiteHeader } from './SiteHeader.jsx'
import { SiteFooter } from './SiteFooter.jsx'
import { PageTransition } from './PageTransition.jsx'

export function SiteLayout() {
  const location = useLocation()

  useEffect(() => {
    const titles = {
      '/': 'VAS Spectrometers — Metal Analysis, Made Clear',
      '/products': 'Optical Emission Spectrometers | VAS',
      '/applications': 'Metal Analysis Applications | VAS',
      '/about': 'About VAS Spectrometers',
      '/contact': 'Contact VAS Spectrometers',
    }
    document.title = titles[location.pathname] ?? 'VAS Spectrometers'
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [location.pathname])

  return (
    <>
      <SiteHeader />
      {createElement(AnimatePresence, { mode: 'wait', initial: false }, createElement(PageTransition, { key: location.pathname }, createElement(Outlet)))}
      <SiteFooter />
    </>
  )
}
