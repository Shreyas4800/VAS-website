import { createElement } from 'react'
import { motion, useReducedMotion } from 'motion/react'

export function PageTransition({ children }) {
  const shouldReduceMotion = useReducedMotion()

  return createElement(motion.main, {
    className: 'page-transition',
    initial: shouldReduceMotion ? false : { opacity: 0, x: 18 },
    animate: { opacity: 1, x: 0 },
    exit: shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: -14 },
    transition: { duration: shouldReduceMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] },
    children,
  })
}
