import { Star } from 'lucide-react'
import Reveal from './Reveal'

const testimonials = [
  ['The content finally feels as premium as the care we provide. Nithish understood our voice from the first call.', 'Dr. A. Kumar', 'Healthcare Founder'],
  ['Strategy and execution are rarely this aligned. Every reel now has a clear reason to exist—and it shows.', 'Priya S.', 'Brand Director'],
  ['We stopped chasing trends and started building authority. The difference in audience quality has been remarkable.', 'Arjun Menon', 'Entrepreneur'],
  ['Fast, thoughtful and exceptionally detail-oriented. The final work feels more like cinema than social content.', 'Dr. Neha R.', 'Medical Professional'],
]

export default function TestimonialsSection() {
  const cards = [...testimonials, ...testimonials]
  return (
    <section id="testimonials" className="overflow-hidden bg-[#050505] py-28 md:py-40">
      <div className="mx-auto mb-14 max-w-7xl px-6"><Reveal variants={{ hidden: { opacity: 0, y: 35 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: .8 }}><p className="mb-5 text-xs uppercase tracking-[.28em] text-[#e8b45e]">Client stories</p><h2 className="text-5xl tracking-tight text-white md:text-7xl">Trust, <em className="font-instrument italic text-white/45">earned.</em></h2></Reveal></div>
      <div className="marquee-track flex w-max gap-5 px-3">
        {cards.map(([quote, name, role], index) => (
          <article key={`${name}-${index}`} className="liquid-glass w-[320px] shrink-0 rounded-3xl p-7 sm:w-[430px]">
            <div className="mb-8 flex gap-1 text-[#e8b45e]">{Array.from({ length: 5 }).map((_, star) => <Star key={star} size={14} fill="currentColor" />)}</div>
            <p className="text-lg leading-relaxed text-white/80">“{quote}”</p>
            <div className="mt-8 border-t border-white/10 pt-5"><p className="text-sm text-white">{name}</p><p className="mt-1 text-xs text-white/35">{role}</p></div>
          </article>
        ))}
      </div>
    </section>
  )
}
