import { ArrowUpRight, Bot, Clapperboard, Film, Lightbulb, Megaphone, PenTool, Smartphone, UserRound } from 'lucide-react'
import Reveal from './Reveal'

const services = [
  ['Personal Branding', 'Build authority, trust and a distinct presence that stays with your audience.', UserRound],
  ['Instagram Reels', 'Scroll-stopping short-form stories engineered for attention and retention.', Smartphone],
  ['YouTube Editing', 'Long-form edits with strong pacing, narrative clarity and watch-time in mind.', Film],
  ['Commercial Ads', 'Cinematic campaigns that turn products and services into desire.', Megaphone],
  ['Motion Graphics', 'Elegant visual systems that make complex ideas instantly understandable.', PenTool],
  ['Content Strategy', 'A focused roadmap that connects every post to a measurable growth goal.', Lightbulb],
  ['Social Media', 'Consistent publishing, community management and performance optimisation.', Clapperboard],
  ['AI Creative Solutions', 'Next-generation production workflows that expand what your brand can create.', Bot],
]

export default function ServicesSection() {
  return (
    <section id="services" className="relative bg-[#050505] px-6 py-28 md:py-40">
      <div className="mx-auto max-w-7xl">
        <Reveal variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: .7 }} className="mb-14 flex items-end justify-between">
          <div><p className="mb-5 text-xs uppercase tracking-[.28em] text-[#e8b45e]">Capabilities</p><h2 className="text-4xl tracking-tight text-white md:text-6xl">What I <em className="font-instrument italic text-white/45">do.</em></h2></div>
          <p className="hidden max-w-sm text-right text-sm leading-relaxed text-white/40 md:block">Strategy, craft and distribution—connected into one cohesive brand system.</p>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(([title, description, Icon], index) => (
            <Reveal key={String(title)} variants={{ hidden: { opacity: 0, y: 35 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: .65, delay: index * .06 }} className="liquid-glass group min-h-[280px] rounded-3xl p-6 transition-transform duration-500 hover:-translate-y-2 md:p-7">
              <div className="flex items-start justify-between"><span className="rounded-full bg-white/5 p-3 text-[#e8b45e]">{typeof Icon !== 'string' && <Icon size={20} />}</span><ArrowUpRight size={18} className="text-white/25 transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-white" /></div>
              <div className="mt-20"><p className="mb-3 text-lg font-medium text-white">{String(title)}</p><p className="text-sm leading-relaxed text-white/45">{String(description)}</p></div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
