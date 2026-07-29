import { motion, useInView, type MotionProps } from 'framer-motion'
import { useRef, type ReactNode } from 'react'

type RevealProps = MotionProps & {
  children: ReactNode
  className?: string
}

export default function Reveal({ children, className, ...props }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <motion.div ref={ref} className={className} animate={isInView ? 'visible' : 'hidden'} {...props}>
      {children}
    </motion.div>
  )
}
