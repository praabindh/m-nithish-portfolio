import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Reveal from './Reveal'

const steps = ['Discovery Call', 'Brand Research', 'Content Calendar Approval', 'Script Writing', 'Script Approval', 'Shoot Planning', 'Shoot Day', 'Professional Editing', 'Client Review', 'Revisions', 'Final Approval', 'Publishing', 'Performance Tracking', 'Growth Strategy']

export default function ProcessSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-120px' })
  return (
    <section id="process" className="relative overflow-hidden bg-black px-6 py-28 md:py-40">
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28 lg:h-fit">
          <Reveal variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: .8 }}>
            <p className="mb-5 text-xs uppercase tracking-[.28em] text-[#e8b45e]">The process</p>
            <h2 className="text-5xl leading-[.98] tracking-tight text-white md:text-7xl">From first idea<br />to <em className="font-instrument italic text-white/45">real growth.</em></h2>
            <p className="mt-7 max-w-md text-sm leading-relaxed text-white/45">A transparent, considered workflow built to protect quality, remove guesswork and keep every project moving forward.</p>
          </Reveal>
        </div>
        <div ref={ref} className="relative pl-9 md:pl-14">
          <div className="absolute bottom-0 left-[7px] top-0 w-px bg-white/10 md:left-[11px]" />
          <motion.div initial={{ scaleY: 0 }} animate={isInView ? { scaleY: 1 } : {}} transition={{ duration: 2.2, ease: 'easeOut' }} className="absolute bottom-0 left-[7px] top-0 w-px origin-top bg-gradient-to-b from-[#e8b45e] via-white/30 to-transparent md:left-[11px]" />
          {steps.map((step, index) => (
            <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: .5, delay: index * .08 }} className="relative border-b border-white/10 py-6 md:py-7">
              <span className="absolute -left-[38px] top-8 h-[15px] w-[15px] rounded-full border border-[#e8b45e]/70 bg-black md:-left-[58px] md:h-[23px] md:w-[23px]" />
              <div className="flex items-center justify-between"><h3 className="text-lg text-white/80 md:text-xl">{step}</h3><span className="font-instrument text-xl text-white/20">{String(index + 1).padStart(2, '0')}</span></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
