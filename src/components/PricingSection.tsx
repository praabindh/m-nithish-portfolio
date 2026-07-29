import { ArrowRight, Check } from 'lucide-react'
import Reveal from './Reveal'

const plans = [
  { name: 'Starter', price: '₹9,999', description: 'For professionals building a consistent, credible presence.', features: ['4 Premium Reels', 'Basic Strategy', 'Caption Writing', 'Monthly Report', 'One Shoot Day'] },
  { name: 'Growth', price: '₹15,999', popular: true, description: 'A complete content engine for brands ready to accelerate.', features: ['12 Premium Reels', '16 Social Media Posts', 'Full Content Strategy', 'Monthly Content Calendar', 'Script Writing', 'One Shoot Day (4 Hours)', 'Instagram Management', 'Caption Writing', 'Priority Support', 'Monthly Analytics'] },
  { name: 'Premium', price: '₹27,999', description: 'End-to-end creative partnership with maximum momentum.', features: ['Everything in Growth', '16+ Premium Reels', '20+ Creative Posts', '2 Long-form YouTube Videos', 'Complete Social Management', 'Advanced Brand Strategy', '2 Shoot Days', 'Custom Motion Graphics', 'Priority Revisions', 'WhatsApp Priority Support', 'Monthly Growth Consultation'] },
]

export default function PricingSection() {
  return (
    <section id="pricing" className="theme-bg relative overflow-hidden px-6 py-28 md:py-40">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(232,180,94,.07),_transparent_60%)]" />
      <div className="relative mx-auto max-w-7xl">
        <Reveal variants={{ hidden: { opacity: 0, y: 35 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: .8 }} className="mx-auto mb-16 max-w-3xl text-center"><p className="theme-accent mb-5 text-xs uppercase tracking-[.28em]">Monthly partnerships</p><h2 className="theme-text text-5xl tracking-tight md:text-7xl">Choose your <em className="font-instrument theme-text-45 italic">momentum.</em></h2></Reveal>
        <div className="grid items-start gap-5 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <Reveal key={plan.name} variants={{ hidden: { opacity: 0, y: 45 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: .75, delay: index * .1 }} className={`relative rounded-3xl p-7 md:p-8 ${plan.popular ? 'bg-[var(--popular-bg)] text-[var(--popular-text)] lg:-translate-y-4' : 'liquid-glass theme-text'}`}>
              {plan.popular && <span className="absolute right-6 top-6 rounded-full bg-[var(--popular-button-bg)] px-3 py-1.5 text-[10px] uppercase tracking-widest text-[var(--popular-button-text)]">Most popular</span>}
              <p className={`text-xs uppercase tracking-[.2em] ${plan.popular ? 'text-[var(--popular-faint)]' : 'theme-text-45'}`}>{plan.name}</p>
              <p className="mt-7 font-instrument text-5xl">{plan.price}<span className={`ml-2 font-sans text-sm ${plan.popular ? 'text-[var(--popular-faint)]' : 'theme-text-35'}`}>/ month</span></p>
              <p className={`mt-4 min-h-12 text-sm leading-relaxed ${plan.popular ? 'text-[var(--popular-muted)]' : 'theme-text-45'}`}>{plan.description}</p>
              <a href="#contact" className={`my-7 flex items-center justify-between rounded-full px-5 py-3.5 text-sm font-semibold ${plan.popular ? 'bg-[var(--popular-button-bg)] text-[var(--popular-button-text)]' : 'bg-[var(--text)] text-[var(--page)]'}`}>Get started <ArrowRight size={16} /></a>
              <div className="space-y-3.5">{plan.features.map((feature) => <p key={feature} className={`flex gap-3 text-sm ${plan.popular ? 'text-[var(--popular-muted)]' : 'theme-text-65'}`}><Check size={16} className="theme-accent mt-0.5 shrink-0" />{feature}</p>)}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
