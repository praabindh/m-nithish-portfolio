import Reveal from './Reveal'

const stats = [
  ['3+', 'Years experience'],
  ['100+', 'Videos edited'],
  ['10+', 'Active brands'],
  ['01', 'Personal brand specialist'],
]

export default function AboutSection() {
  return (
    <section id="about" className="theme-bg relative overflow-hidden px-6 py-28 md:py-40">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(232,180,94,.08)_0%,_transparent_52%)]" />
      <div className="relative mx-auto max-w-7xl">
        <Reveal variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: .6 }} className="theme-accent mb-10 text-xs uppercase tracking-[.28em]">About · M. Nithish</Reveal>
        <Reveal variants={{ hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: .9 }} className="theme-text max-w-6xl text-4xl leading-[1.08] tracking-[-.035em] md:text-6xl lg:text-8xl">
          I don’t just edit videos.<br />I build <em className="font-instrument theme-text-45 italic">brands.</em>
        </Reveal>
        <div className="theme-border mt-16 grid gap-10 border-t pt-10 md:grid-cols-2 md:gap-16">
          <Reveal variants={{ hidden: { opacity: 0, x: -30 }, visible: { opacity: 1, x: 0 } }} transition={{ duration: .8 }}>
            <p className="theme-text-65 max-w-xl text-lg leading-relaxed md:text-xl">I help doctors, professionals and businesses create authority through strategic content, cinematic storytelling and premium editing.</p>
          </Reveal>
          <div className="theme-line-bg grid grid-cols-2 gap-px overflow-hidden rounded-3xl">
            {stats.map(([number, label], index) => (
              <Reveal key={label} variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }} transition={{ duration: .6, delay: index * .08 }} className="theme-card p-6 md:p-8">
                <p className="font-instrument theme-text text-4xl md:text-5xl">{number}</p>
                <p className="theme-text-45 mt-2 text-xs uppercase tracking-wider">{label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
