import { ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'

const videos = [
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260402_054547_9875cfc5-155a-4229-8ec8-b7ba7125cbf8.mp4',
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260307_083826_e938b29f-a43a-41ec-a153-3d4730578ab8.mp4',
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4',
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260324_151826_c7218672-6e92-402c-9e45-f1e0f454bdc4.mp4',
]
const projects = ['Doctor Branding', 'Medical Reels', 'Corporate Videos', 'Restaurant Commercials', 'YouTube Editing', 'AI Projects']

export default function PortfolioSection() {
  return (
    <section id="portfolio" className="bg-[#050505] px-6 py-28 md:py-40">
      <div className="mx-auto max-w-7xl">
        <Reveal variants={{ hidden: { opacity: 0, y: 35 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: .8 }} className="mb-14"><p className="mb-5 text-xs uppercase tracking-[.28em] text-[#e8b45e]">Selected work</p><h2 className="text-5xl tracking-tight text-white md:text-7xl">Stories with <em className="font-instrument italic text-white/45">impact.</em></h2></Reveal>
        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project} variants={{ hidden: { opacity: 0, y: 45 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: .75, delay: (index % 2) * .1 }} className={`group relative overflow-hidden rounded-3xl ${index === 0 || index === 3 ? 'md:col-span-2 md:aspect-[2.15/1]' : 'aspect-[4/3]'}`}>
              <video src={videos[index % videos.length]} muted autoPlay loop playsInline preload="metadata" className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/5 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 md:p-8"><div><p className="mb-2 text-xs uppercase tracking-[.2em] text-white/45">0{index + 1} · Case study</p><h3 className="text-2xl text-white md:text-3xl">{project}</h3></div><span className="liquid-glass rounded-full p-3 text-white transition-transform group-hover:rotate-45"><ArrowUpRight size={20} /></span></div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
