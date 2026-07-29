import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react'
import Reveal from './Reveal'

export default function ContactSection() {
  return (
    <>
      <section id="contact" className="theme-bg px-6 py-28 md:py-40">
        <div className="mx-auto max-w-7xl">
          <Reveal variants={{ hidden: { opacity: 0, y: 45 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: .9 }} className="relative overflow-hidden rounded-[2rem] bg-[var(--cta-bg)] px-6 py-20 text-center text-[var(--cta-text)] md:px-16 md:py-28">
            <div className="absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-[#e8b45e]/25 blur-[100px]" />
            <p className="relative mb-6 text-xs uppercase tracking-[.28em] text-[var(--cta-faint)]">Start a conversation</p>
            <h2 className="relative text-5xl leading-[.95] tracking-[-.04em] md:text-8xl lg:text-9xl">Let’s build your <em className="font-instrument italic text-[var(--cta-faint)]">brand.</em></h2>
            <p className="relative mx-auto mt-7 max-w-xl text-sm leading-relaxed text-[var(--cta-muted)] md:text-base">Ready to turn your expertise into a personal brand people trust, follow and remember?</p>
            <div className="relative mt-9 flex flex-wrap justify-center gap-3">
              <a href="mailto:hello@mnithish.com" className="flex items-center gap-2 rounded-full bg-[var(--cta-button-bg)] px-6 py-3.5 text-sm font-semibold text-[var(--cta-button-text)]"><Mail size={16} /> Book discovery call</a>
              <a href="https://wa.me/" target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full border border-[var(--cta-border)] px-6 py-3.5 text-sm font-semibold"><MessageCircle size={16} /> WhatsApp</a>
              <a href="mailto:hello@mnithish.com" className="flex items-center gap-2 rounded-full border border-[var(--cta-border)] px-6 py-3.5 text-sm font-semibold">Email <ArrowUpRight size={16} /></a>
            </div>
          </Reveal>
        </div>
      </section>
      <footer className="theme-bg theme-border border-t px-6 py-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-end md:justify-between"><div><p className="theme-text text-lg font-semibold">M. Nithish</p><p className="theme-text-35 mt-2 text-xs uppercase tracking-[.2em]">Creative Analyst · Brand Strategist</p></div><div className="theme-text-45 flex flex-wrap gap-x-6 gap-y-3 text-xs"><a href="mailto:hello@mnithish.com" className="hover:text-[var(--text)]">Email</a><a href="https://instagram.com/" target="_blank" rel="noreferrer" className="hover:text-[var(--text)]">Instagram</a><a href="https://wa.me/" target="_blank" rel="noreferrer" className="hover:text-[var(--text)]">WhatsApp</a><span>© {new Date().getFullYear()} M. Nithish</span></div></div>
      </footer>
    </>
  )
}
