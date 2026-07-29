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
    <section id="services" className="theme-surface relative px-6 py-28 md:py-40">
      <div className="mx-auto max-w-7xl">
        <Reveal variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: .7 }} className="mb-14 flex items-end justify-between">
          <div><p className="theme-accent mb-5 text-xs uppercase tracking-[.28em]">Capabilities</p><h2 className="theme-text text-4xl tracking-tight md:text-6xl">What I <em className="font-instrument theme-text-45 italic">do.</em></h2></div>
          <p className="theme-text-45 hidden max-w-sm text-right text-sm leading-relaxed md:block">Strategy, craft and distribution—connected into one cohesive brand system.</p>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(([title, description, Icon], index) => (
            <Reveal key={String(title)} variants={{ hidden: { opacity: 0, y: 35 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: .65, delay: index * .06 }} className="liquid-glass group min-h-[280px] rounded-3xl p-6 transition-transform duration-500 hover:-translate-y-2 md:p-7">
              <div className="flex items-start justify-between"><span className="theme-soft-bg theme-accent rounded-full p-3">{typeof Icon !== 'string' && <Icon size={20} />}</span><ArrowUpRight size={18} className="theme-text-20 transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[var(--text)]" /></div>
              <div className="mt-20"><p className="theme-text mb-3 text-lg font-medium">{String(title)}</p><p className="theme-text-45 text-sm leading-relaxed">{String(description)}</p></div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
