import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { Pause, Play } from 'lucide-react'
import { ProductCard } from './ProductCard.jsx'

export function ProductMarquee({ products }) {
  const trackRef = useRef(null)
  const groupRef = useRef(null)
  const tweenRef = useRef(null)
  const hoverRef = useRef(false)
  const focusRef = useRef(false)
  const [userPaused, setUserPaused] = useState(false)
  const [interactionPaused, setInteractionPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(() => (
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ))
  const playbackRef = useRef({ userPaused, interactionPaused, reducedMotion })

  useEffect(() => {
    playbackRef.current = { userPaused, interactionPaused, reducedMotion }
  }, [userPaused, interactionPaused, reducedMotion])

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updatePreference = () => setReducedMotion(preference.matches)
    preference.addEventListener('change', updatePreference)
    return () => preference.removeEventListener('change', updatePreference)
  }, [])

  useLayoutEffect(() => {
    const track = trackRef.current
    const group = groupRef.current
    if (!track || !group || !products.length) return undefined

    const createLoop = () => {
      tweenRef.current?.kill()
      const distance = group.getBoundingClientRect().width
      if (!distance || reducedMotion) {
        gsap.set(track, { x: 0 })
        tweenRef.current = null
        return
      }

      const duration = Math.max(distance / 28, 20)
      tweenRef.current = gsap.fromTo(
        track,
        { x: -distance },
        { x: 0, duration, ease: 'none', repeat: -1 },
      )
    }

    createLoop()
    const resizeObserver = new ResizeObserver(createLoop)
    resizeObserver.observe(group)

    const handleVisibility = () => {
      if (document.hidden) tweenRef.current?.pause()
      else {
        const playback = playbackRef.current
        if (!playback.userPaused && !playback.interactionPaused && !playback.reducedMotion) tweenRef.current?.play()
      }
    }
    document.addEventListener('visibilitychange', handleVisibility)

    return () => {
      resizeObserver.disconnect()
      document.removeEventListener('visibilitychange', handleVisibility)
      tweenRef.current?.kill()
      tweenRef.current = null
      gsap.set(track, { clearProps: 'transform' })
    }
  }, [products, reducedMotion])

  useEffect(() => {
    if (reducedMotion || userPaused || interactionPaused || document.hidden) tweenRef.current?.pause()
    else tweenRef.current?.play()
  }, [reducedMotion, userPaused, interactionPaused])

  const syncInteractionPause = () => {
    setInteractionPaused(hoverRef.current || focusRef.current)
  }

  if (!products.length) return null

  if (reducedMotion || products.length < 3) {
    return <div className="product-grid">{products.map((product) => <ProductCard key={product._id} product={product} />)}</div>
  }

  const toggleLabel = userPaused ? 'Resume automatic product movement' : 'Pause automatic product movement'

  return (
    <div className="product-marquee-shell">
      <div className="product-marquee-toolbar">
        <p>A CLOSER LOOK AT THE RANGE</p>
        <button
          className="product-marquee-toggle"
          type="button"
          onClick={() => setUserPaused((paused) => !paused)}
          aria-label={toggleLabel}
          aria-pressed={userPaused}
        >
          {userPaused ? <Play size={15} /> : <Pause size={15} />}
          <span>{userPaused ? 'Resume motion' : 'Pause motion'}</span>
        </button>
      </div>
      <div
        className="product-marquee"
        role="region"
        aria-label="Instruments"
        onMouseEnter={() => { hoverRef.current = true; syncInteractionPause() }}
        onMouseLeave={() => { hoverRef.current = false; syncInteractionPause() }}
        onFocusCapture={() => { focusRef.current = true; syncInteractionPause() }}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            focusRef.current = false
            syncInteractionPause()
          }
        }}
      >
        <div ref={trackRef} className="product-marquee-track">
          <div ref={groupRef} className="product-marquee-group">
            {products.map((product) => <ProductCard key={product._id} product={product} />)}
          </div>
          <div className="product-marquee-group" aria-hidden="true" inert>
            {products.map((product) => <ProductCard key={`copy-${product._id}`} product={product} />)}
          </div>
        </div>
      </div>
    </div>
  )
}
