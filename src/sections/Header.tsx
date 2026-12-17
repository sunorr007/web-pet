import { useState, useEffect } from 'react'
import { PawPrint } from 'lucide-react'
import { asset } from '@/lib/utils'

interface HeaderProps {
  isHome?: boolean
}

export default function Header({ isHome = false }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false)
  const homePrefix = isHome ? '' : '/'

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'liquid-glass'
          : 'bg-transparent'
      }`}
      style={{
        borderBottom: scrolled
          ? '1px solid rgba(255,255,255,0.4)'
          : '1px solid transparent',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 group">
            <img
              src={asset('logo.png')}
              alt="伴宠居"
              className="w-9 h-9 rounded-full object-cover"
            />
            <span className="text-lg font-bold" style={{ color: '#1A1A1A', letterSpacing: '-0.02em' }}>
              伴宠居
            </span>
            <PawPrint
              className="w-4 h-4 transition-transform group-hover:rotate-12"
              style={{ color: '#FF7A45' }}
            />
          </a>

          {/* Nav Links - Desktop */}
          <nav className="hidden md:flex items-center gap-6">
            <a
              href={`${homePrefix}#value`}
              className="text-sm font-medium transition-colors hover:text-[#FF7A45]"
              style={{ color: '#4D4D4D' }}
            >
              服务流
            </a>
            <a
              href={`${homePrefix}#flow`}
              className="text-sm font-medium transition-colors hover:text-[#FF7A45]"
              style={{ color: '#4D4D4D' }}
            >
              求助流
            </a>
            <a
              href="/pet-boarding/"
              className="text-sm font-medium transition-colors hover:text-[#FF7A45]"
              style={{ color: '#4D4D4D' }}
            >
              宠物寄养
            </a>
            <a
              href="/cat-feeding/"
              className="text-sm font-medium transition-colors hover:text-[#FF7A45]"
              style={{ color: '#4D4D4D' }}
            >
              上门喂猫
            </a>
            <a
              href="/dog-walking/"
              className="text-sm font-medium transition-colors hover:text-[#FF7A45]"
              style={{ color: '#4D4D4D' }}
            >
              上门遛狗
            </a>
            <a
              href={`${homePrefix}#community`}
              className="text-sm font-medium transition-colors hover:text-[#FF7A45]"
              style={{ color: '#4D4D4D' }}
            >
              关于我们
            </a>
          </nav>

          {/* CTA Button */}
          <a
            href={`${homePrefix}#community`}
            className="btn-primary text-sm py-2.5 px-5"
          >
            扫码体验
          </a>
        </div>
      </div>
    </header>
  )
}
