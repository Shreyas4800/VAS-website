import { createElement } from 'react'
import { motion, useReducedMotion } from 'motion/react'

export function PageTransition({ children }) {
  const shouldReduceMotion = useReducedMotion()

  return createElement(motion.main, {
    className: 'page-transition',
    initial: shouldReduceMotion ? false : { opacity: 0, x: 24, scale: 0.985, filter: 'blur(7px)' },
    animate: { opacity: 1, x: 0, scale: 1, filter: 'blur(0px)' },
    exit: shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: -18, scale: 0.992, filter: 'blur(5px)' },
    transition: { duration: shouldReduceMotion ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] },
    children,
  })
}
