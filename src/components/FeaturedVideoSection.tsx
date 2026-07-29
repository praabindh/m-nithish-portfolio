import { motion } from 'framer-motion'
import Reveal from './Reveal'

const FEATURED_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260402_054547_9875cfc5-155a-4229-8ec8-b7ba7125cbf8.mp4'

export default function FeaturedVideoSection() {
  return (
    <section id="features" className="overflow-hidden bg-black px-6 pb-20 pt-6 md:pb-32 md:pt-10">
      <Reveal
        className="relative mx-auto aspect-[4/5] max-w-6xl overflow-hidden rounded-3xl sm:aspect-video"
        variants={{ hidden: { opacity: 0, y: 60 }, visible: { opacity: 1, y: 0 } }}
        transition={{ duration: 0.9 }}
      >
        <video className="h-full w-full object-cover" src={FEATURED_VIDEO} muted autoPlay loop playsInline preload="auto" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" aria-hidden="true" />
        <div className="absolute inset-x-0 bottom-0 flex flex-col items-start justify-between gap-5 p-4 sm:p-6 md:flex-row md:items-end md:p-10">
          <div className="liquid-glass max-w-md rounded-2xl p-5 md:p-8">
            <p className="mb-3 text-xs uppercase tracking-widest text-white/50">Our Approach</p>
            <p className="text-sm leading-relaxed text-white md:text-base">
              We believe in the power of curiosity-driven exploration. Every project starts with a question, and every answer opens a new door to innovation.
            </p>
          </div>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="liquid-glass shrink-0 rounded-full px-8 py-3 text-sm font-medium text-white">
            Explore more
          </motion.button>
        </div>
      </Reveal>
    </section>
  )
}
