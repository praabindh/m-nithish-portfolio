import { ArrowDown, ArrowRight, Menu, Play, X } from 'lucide-react'
import { motion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import ThemeToggle from './ThemeToggle'

const HERO_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_074625_a81f018a-956b-43fb-9aee-4d1508e30e6a.mp4'

const navLinks = ['About', 'Services', 'Process', 'Portfolio', 'Pricing', 'Testimonials', 'Contact']

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const animationRef = useRef<number | null>(null)
  const isFadingOut = useRef(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const animateOpacity = useCallback((to: number, duration = 500) => {
    const video = videoRef.current
    if (!video) return
    if (animationRef.current !== null) cancelAnimationFrame(animationRef.current)
    const from = Number.parseFloat(video.style.opacity || '0')
    const start = performance.now()
    const frame = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      video.style.opacity = String(from + (to - from) * (1 - Math.pow(1 - progress, 3)))
      if (progress < 1) animationRef.current = requestAnimationFrame(frame)
    }
    animationRef.current = requestAnimationFrame(frame)
  }, [])

  useEffect(() => () => {
    if (animationRef.current !== null) cancelAnimationFrame(animationRef.current)
  }, [])

  const handleTimeUpdate = () => {
    const video = videoRef.current
    if (!video || !Number.isFinite(video.duration)) return
    if (video.duration - video.currentTime <= 0.55 && !isFadingOut.current) {
      isFadingOut.current = true
      animateOpacity(0)
    }
  }

  const handleEnded = () => {
    const video = videoRef.current
    if (!video) return
    video.style.opacity = '0'
    window.setTimeout(() => {
      video.currentTime = 0
      isFadingOut.current = false
      void video.play().then(() => animateOpacity(1)).catch(() => undefined)
    }, 100)
  }

  return (
    <section id="home" className="relative flex min-h-screen flex-col overflow-hidden bg-black">
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover object-center"
        style={{ opacity: 0 }}
        src={HERO_VIDEO}
        muted autoPlay playsInline preload="auto"
        onCanPlay={() => { void videoRef.current?.play(); animateOpacity(1) }}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,.28),rgba(0,0,0,.08)_45%,rgba(0,0,0,.85))]" />

      <header className="relative z-30 px-4 py-5 md:px-6 md:py-6">
        <nav className="hero-glass mx-auto flex max-w-7xl items-center justify-between rounded-full px-5 py-3 md:px-6" aria-label="Main navigation">
          <a href="#home" className="flex items-center gap-3 text-white">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-xs font-bold text-black">MN</span>
            <span className="font-semibold tracking-tight">M. Nithish</span>
          </a>
          <div className="hidden items-center gap-6 lg:flex">
            {navLinks.map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`} className="text-xs font-medium text-white/60 transition-colors hover:text-white">{link}</a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a href="#contact" className="hidden items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-black transition-transform hover:scale-105 sm:flex">
              Book a call <ArrowRight size={15} />
            </a>
            <button className="text-white lg:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </nav>
        {menuOpen && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="hero-glass mx-auto mt-3 max-w-7xl rounded-3xl p-5 lg:hidden">
            {navLinks.map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setMenuOpen(false)} className="block border-b border-white/10 py-3 text-sm text-white/80 last:border-0">{link}</a>
            ))}
          </motion.div>
        )}
      </header>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-6 pb-20 pt-24 md:pb-16">
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mb-5 flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-white/60">
          <span className="h-px w-10 bg-[#e8b45e]" /> Creative Analyst · Brand Strategist
        </motion.p>
        <motion.h1 initial={{ opacity: 0, y: 40, filter: 'blur(12px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 1, delay: 0.25 }} className="max-w-5xl text-5xl leading-[.95] tracking-[-0.045em] text-white sm:text-7xl md:text-8xl lg:text-[7.4rem]">
          Building brands<br />people <em className="font-instrument italic text-white/60">remember.</em>
        </motion.h1>
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75 }} className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-lg text-sm leading-relaxed text-white/65 md:text-base">
            Helping doctors, healthcare professionals and ambitious businesses grow through strategy, cinematic storytelling and premium content.
          </p>
          <div className="flex items-center gap-3">
            <a href="#portfolio" className="flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-transform hover:scale-105"><Play size={15} fill="currentColor" /> View my work</a>
            <a href="#about" className="hero-glass rounded-full p-3.5 text-white" aria-label="Scroll to about"><ArrowDown size={18} /></a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
