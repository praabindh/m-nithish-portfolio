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
    <section id="testimonials" className="theme-surface overflow-hidden py-28 md:py-40">
      <div className="mx-auto mb-14 max-w-7xl px-6"><Reveal variants={{ hidden: { opacity: 0, y: 35 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: .8 }}><p className="theme-accent mb-5 text-xs uppercase tracking-[.28em]">Client stories</p><h2 className="theme-text text-5xl tracking-tight md:text-7xl">Trust, <em className="font-instrument theme-text-45 italic">earned.</em></h2></Reveal></div>
      <div className="marquee-track flex w-max gap-5 px-3">
        {cards.map(([quote, name, role], index) => (
          <article key={`${name}-${index}`} className="liquid-glass w-[320px] shrink-0 rounded-3xl p-7 sm:w-[430px]">
            <div className="theme-accent mb-8 flex gap-1">{Array.from({ length: 5 }).map((_, star) => <Star key={star} size={14} fill="currentColor" />)}</div>
            <p className="theme-text-80 text-lg leading-relaxed">“{quote}”</p>
            <div className="theme-border mt-8 border-t pt-5"><p className="theme-text text-sm">{name}</p><p className="theme-text-35 mt-1 text-xs">{role}</p></div>
          </article>
        ))}
      </div>
    </section>
  )
}
