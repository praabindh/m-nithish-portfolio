import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Reveal from './Reveal'

const steps = ['Discovery Call', 'Brand Research', 'Content Calendar Approval', 'Script Writing', 'Script Approval', 'Shoot Planning', 'Shoot Day', 'Professional Editing', 'Client Review', 'Revisions', 'Final Approval', 'Publishing', 'Performance Tracking', 'Growth Strategy']

export default function ProcessSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-120px' })
  return (
    <section id="process" className="theme-bg relative overflow-hidden px-6 py-28 md:py-40">
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28 lg:h-fit">
          <Reveal variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: .8 }}>
            <p className="theme-accent mb-5 text-xs uppercase tracking-[.28em]">The process</p>
            <h2 className="theme-text text-5xl leading-[.98] tracking-tight md:text-7xl">From first idea<br />to <em className="font-instrument theme-text-45 italic">real growth.</em></h2>
            <p className="theme-text-45 mt-7 max-w-md text-sm leading-relaxed">A transparent, considered workflow built to protect quality, remove guesswork and keep every project moving forward.</p>
          </Reveal>
        </div>
        <div ref={ref} className="relative pl-9 md:pl-14">
          <div className="theme-line-bg absolute bottom-0 left-[7px] top-0 w-px md:left-[11px]" />
          <motion.div initial={{ scaleY: 0 }} animate={isInView ? { scaleY: 1 } : {}} transition={{ duration: 2.2, ease: 'easeOut' }} className="absolute bottom-0 left-[7px] top-0 w-px origin-top bg-gradient-to-b from-[#e8b45e] via-[#e8b45e]/30 to-transparent md:left-[11px]" />
          {steps.map((step, index) => (
            <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: .5, delay: index * .08 }} className="theme-border relative border-b py-6 md:py-7">
              <span className="theme-dot-bg absolute -left-[38px] top-8 h-[15px] w-[15px] rounded-full border border-[#e8b45e]/70 md:-left-[58px] md:h-[23px] md:w-[23px]" />
              <div className="flex items-center justify-between"><h3 className="theme-text-80 text-lg md:text-xl">{step}</h3><span className="font-instrument theme-text-20 text-xl">{String(index + 1).padStart(2, '0')}</span></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
