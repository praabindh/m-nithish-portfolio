import Reveal from './Reveal'

const stats = [
  ['3+', 'Years experience'],
  ['100+', 'Videos edited'],
  ['10+', 'Active brands'],
  ['01', 'Personal brand specialist'],
]

export default function AboutSection() {
  return (
    <section id="about" className="relative overflow-hidden bg-black px-6 py-28 md:py-40">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(232,180,94,.08)_0%,_transparent_52%)]" />
      <div className="relative mx-auto max-w-7xl">
        <Reveal variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: .6 }} className="mb-10 text-xs uppercase tracking-[.28em] text-[#e8b45e]">About · M. Nithish</Reveal>
        <Reveal variants={{ hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: .9 }} className="max-w-6xl text-4xl leading-[1.08] tracking-[-.035em] text-white md:text-6xl lg:text-8xl">
          I don’t just edit videos.<br />I build <em className="font-instrument italic text-white/45">brands.</em>
        </Reveal>
        <div className="mt-16 grid gap-10 border-t border-white/10 pt-10 md:grid-cols-2 md:gap-16">
          <Reveal variants={{ hidden: { opacity: 0, x: -30 }, visible: { opacity: 1, x: 0 } }} transition={{ duration: .8 }}>
            <p className="max-w-xl text-lg leading-relaxed text-white/65 md:text-xl">I help doctors, professionals and businesses create authority through strategic content, cinematic storytelling and premium editing.</p>
          </Reveal>
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-white/10">
            {stats.map(([number, label], index) => (
              <Reveal key={label} variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }} transition={{ duration: .6, delay: index * .08 }} className="bg-black p-6 md:p-8">
                <p className="font-instrument text-4xl text-white md:text-5xl">{number}</p>
                <p className="mt-2 text-xs uppercase tracking-wider text-white/40">{label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
