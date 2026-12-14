import { createElement } from 'react'
import { motion, useReducedMotion } from 'motion/react'

export function Reveal({ children, className, delay = 0, ...props }) {
  const shouldReduceMotion = useReducedMotion()

  return createElement(motion.div, {
    className,
    ...props,
    initial: shouldReduceMotion ? false : { opacity: 0, y: 18 },
    whileInView: shouldReduceMotion ? undefined : { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-50px' },
    transition: { duration: 0.5, delay },
    children,
  })
}
