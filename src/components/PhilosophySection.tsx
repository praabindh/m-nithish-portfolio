import Reveal from './Reveal'

const PHILOSOPHY_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260307_083826_e938b29f-a43a-41ec-a153-3d4730578ab8.mp4'

export default function PhilosophySection() {
  return (
    <section className="overflow-hidden bg-black px-6 py-28 md:py-40">
      <div className="mx-auto max-w-6xl">
        <Reveal
          className="mb-16 text-5xl tracking-tight text-white md:mb-24 md:text-7xl lg:text-8xl"
          variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0 } }}
          transition={{ duration: 0.8 }}
        >
          Innovation <em className="font-instrument italic text-white/40">x</em> Vision
        </Reveal>

        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12">
          <Reveal
            className="aspect-[4/3] overflow-hidden rounded-3xl"
            variants={{ hidden: { opacity: 0, x: -40 }, visible: { opacity: 1, x: 0 } }}
            transition={{ duration: 0.8 }}
          >
            <video className="h-full w-full object-cover" src={PHILOSOPHY_VIDEO} muted autoPlay loop playsInline preload="auto" aria-hidden="true" />
          </Reveal>

          <Reveal
            variants={{ hidden: { opacity: 0, x: 40 }, visible: { opacity: 1, x: 0 } }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <TextBlock label="Choose your space">
              Every meaningful breakthrough begins at the intersection of disciplined strategy and remarkable creative vision. We operate at that crossroads, turning bold thinking into tangible outcomes that move people and reshape industries.
            </TextBlock>
            <div className="my-8 h-px w-full bg-white/10 md:my-10" />
            <TextBlock label="Shape the future">
              We believe that the best work emerges when curiosity meets conviction. Our process is designed to uncover hidden opportunities and translate them into experiences that resonate long after the first impression.
            </TextBlock>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function TextBlock({ label, children }: { label: string; children: string }) {
  return (
    <div>
      <p className="mb-4 text-xs uppercase tracking-widest text-white/40">{label}</p>
      <p className="text-base leading-relaxed text-white/70 md:text-lg">{children}</p>
    </div>
  )
}
