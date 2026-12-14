import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Header from './sections/Header'
import Hero from './sections/Hero'
import ValueProp from './sections/ValueProp'
import FlowSection from './sections/FlowSection'
import Community from './sections/Community'
import Faq from './sections/Faq'
import Footer from './sections/Footer'

gsap.registerPlugin(ScrollTrigger)

function App() {
  const mainRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.scroll-reveal').forEach((el) => {
        gsap.fromTo(el,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              toggleActions: 'play none none none',
            }
          }
        )
      })
    }, mainRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={mainRef} className="min-h-[100dvh]" style={{ backgroundColor: '#FFF9F0' }}>
      <Header />
      <main>
        <Hero />
        <ValueProp />
        <FlowSection />
        <Community />
        <Faq />
      </main>
      <Footer />
    </div>
  )
}

export default App
