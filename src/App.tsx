import { motion, useScroll, useSpring } from 'framer-motion'
import AboutSection from './components/AboutSection'
import ContactSection from './components/ContactSection'
import Hero from './components/Hero'
import PortfolioSection from './components/PortfolioSection'
import PricingSection from './components/PricingSection'
import ProcessSection from './components/ProcessSection'
import ServicesSection from './components/ServicesSection'
import TestimonialsSection from './components/TestimonialsSection'

export default function App() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 28, restDelta: 0.001 })

  return (
    <main className="min-h-screen overflow-clip bg-black">
      <motion.div className="fixed inset-x-0 top-0 z-[100] h-[2px] origin-left bg-[#e8b45e]" style={{ scaleX }} />
      <Hero />
      <AboutSection />
      <ServicesSection />
      <ProcessSection />
      <PortfolioSection />
      <PricingSection />
      <TestimonialsSection />
      <ContactSection />
    </main>
  )
}
