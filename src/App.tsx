import { useEffect, useRef, type ReactNode } from 'react'
import { useLocation, Routes, Route } from 'react-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Header from './sections/Header'
import Hero from './sections/Hero'
import ValueProp from './sections/ValueProp'
import FlowSection from './sections/FlowSection'
import Community from './sections/Community'
import Faq from './sections/Faq'
import Footer from './sections/Footer'
import PetBoardingPage from './pages/PetBoarding'
import CatFeedingPage from './pages/CatFeeding'
import DogWalkingPage from './pages/DogWalking'
import PetSitterPlatformPage from './pages/PetSitterPlatform'
import PetServicePartnerPage from './pages/PetServicePartner'
import AboutPage from './pages/About'

gsap.registerPlugin(ScrollTrigger)

interface SiteShellProps {
  isHome?: boolean
  children: ReactNode
}

function SiteShell({ isHome = false, children }: SiteShellProps) {
  const mainRef = useRef<HTMLDivElement>(null)
  const { pathname } = useLocation()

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
  }, [pathname])

  return (
    <div ref={mainRef} className="min-h-[100dvh]" style={{ backgroundColor: '#FFF9F0' }}>
      <Header isHome={isHome} />
      <main>{children}</main>
      <Footer />
    </div>
  )
}

function HomePage() {
  return (
    <>
      <Hero />
      <ValueProp />
      <FlowSection />
      <Community />
      <Faq />
    </>
  )
}

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <SiteShell isHome>
            <HomePage />
          </SiteShell>
        }
      />
      <Route
        path="/pet-boarding/"
        element={
          <SiteShell>
            <PetBoardingPage />
          </SiteShell>
        }
      />
      <Route
        path="/cat-feeding/"
        element={
          <SiteShell>
            <CatFeedingPage />
          </SiteShell>
        }
      />
      <Route
        path="/dog-walking/"
        element={
          <SiteShell>
            <DogWalkingPage />
          </SiteShell>
        }
      />
      <Route
        path="/pet-sitter-platform/"
        element={
          <SiteShell>
            <PetSitterPlatformPage />
          </SiteShell>
        }
      />
      <Route
        path="/about/"
        element={
          <SiteShell>
            <AboutPage />
          </SiteShell>
        }
      />
      <Route
        path="/pet-service-partner/"
        element={
          <SiteShell>
            <PetServicePartnerPage />
          </SiteShell>
        }
      />
      <Route
        path="*"
        element={
          <SiteShell isHome>
            <HomePage />
          </SiteShell>
        }
      />
    </Routes>
  )
}

export default App
