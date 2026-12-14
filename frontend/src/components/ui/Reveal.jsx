import { createElement } from 'react'
import { motion, useReducedMotion } from 'motion/react'

export function Reveal({ children, className, delay = 0, ...props }) {
  const shouldReduceMotion = useReducedMotion()

  return createElement(motion.div, {
    className,
    ...props,
    initial: shouldReduceMotion ? false : { opacity: 0, y: 32, scale: 0.975, filter: 'blur(8px)' },
    whileInView: shouldReduceMotion ? undefined : { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' },
    viewport: { once: true, margin: '-72px' },
    transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] },
    children,
  })
}
