import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Mail, Heart, Lightbulb } from 'lucide-react'
import { asset } from '@/lib/utils'

gsap.registerPlugin(ScrollTrigger)

const petAvatars = [
  { img: asset('grid-cat1.jpg'), x: '8%', y: '12%', size: 75 },
  { img: asset('grid-dog1.jpg'), x: '78%', y: '8%', size: 90 },
  { img: asset('grid-cat2.jpg'), x: '3%', y: '55%', size: 80 },
  { img: asset('grid-dog2.jpg'), x: '82%', y: '50%', size: 70 },
  { img: asset('grid-cat3.jpg'), x: '28%', y: '82%', size: 65 },
  { img: asset('grid-dog3.jpg'), x: '62%', y: '78%', size: 85 },
  { img: asset('hero-pets.jpg'), x: '88%', y: '32%', size: 60 },
  { img: asset('lifestyle.jpg'), x: '12%', y: '35%', size: 55 },
]

export default function Community() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const avatarsRef = useRef<HTMLDivElement[]>([])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      avatarsRef.current.forEach((avatar, i) => {
        if (!avatar) return

        gsap.to(avatar, {
          y: '+=12',
          duration: 2.5 + Math.random() * 2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: i * 0.15,
        })

        gsap.fromTo(avatar,
          { opacity: 0, scale: 0.6 },
          {
            opacity: 0.5,
            scale: 1,
            duration: 0.8,
            delay: i * 0.1 + 0.3,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 75%',
              toggleActions: 'play none none none',
            }
          }
        )
      })

      if (contentRef.current) {
        gsap.fromTo(contentRef.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 60%',
              toggleActions: 'play none none none',
            }
          }
        )
      }
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="community"
      ref={sectionRef}
      className="relative py-24 sm:py-32 overflow-hidden"
      style={{ backgroundColor: '#2B1E16', minHeight: '80vh' }}
    >
      {/* Floating Pet Avatars Background */}
      <div className="absolute inset-0 pointer-events-none">
        {petAvatars.map((pet, i) => (
          <div
            key={i}
            ref={(el) => { if (el) avatarsRef.current[i] = el }}
            className="absolute rounded-full overflow-hidden"
            style={{
              left: pet.x,
              top: pet.y,
              width: pet.size,
              height: pet.size,
              transform: 'translate(-50%, -50%)',
              boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
              opacity: 0,
            }}
          >
            <img
              src={pet.img}
              alt=""
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        ))}
      </div>

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="text-center">
          <p
            className="text-sm font-medium uppercase tracking-widest mb-3"
            style={{ color: '#FF9A6E' }}
          >
            加入我们
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-6"
            style={{
              color: '#FFFFFF',
              letterSpacing: '-0.02em',
              lineHeight: 1.2,
            }}
          >
            一起构建温暖的宠物互助社区
          </h2>
          <p
            className="text-lg mb-10 max-w-xl mx-auto"
            style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.75 }}
          >
            无论你是宠物主人还是爱宠人士，伴宠居都欢迎你的加入。扫码体验小程序，开启温馨互助之旅。
          </p>

          {/* Info Cards */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-stretch mb-12">
            {/* Contact / Feedback Card */}
            <div
              className="liquid-glass-dark rounded-3xl p-6 text-left flex-1"
              style={{ maxWidth: '340px' }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: 'rgba(255,122,69,0.2)' }}
                >
                  <Lightbulb className="w-5 h-5" style={{ color: '#FF7A45' }} />
                </div>
                <span className="font-semibold" style={{ color: '#FFFFFF' }}>
                  有建议？告诉我们
                </span>
              </div>
              <p
                className="text-sm mb-4"
                style={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.7 }}
              >
                伴宠居还在不断成长中。如果你有任何想法、建议或反馈，欢迎随时给我们发邮件，你的每一条意见对我们都很珍贵！
              </p>
              <a
                href="mailto:banchongju@fenghongtech.cn"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium transition-all hover:opacity-90"
                style={{ backgroundColor: 'rgba(255,122,69,0.2)', color: '#FF7A45' }}
              >
                <Mail className="w-4 h-4" />
                banchongju@fenghongtech.cn
              </a>
            </div>

            {/* QR Code Card */}
            <div
              className="liquid-glass-dark rounded-3xl p-6 text-center flex-1"
              style={{ maxWidth: '340px' }}
            >
              <div className="flex items-center justify-center gap-2 mb-4">
                <Heart className="w-5 h-5" style={{ color: '#FF7A45' }} />
                <span className="font-semibold" style={{ color: '#FFFFFF' }}>
                  扫码立即体验
                </span>
              </div>
              <div
                className="w-40 h-40 mx-auto rounded-2xl overflow-hidden"
                style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.2)' }}
              >
                <img
                  src={asset('qrcode.jpg')}
                  alt="伴宠居小程序二维码"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-xs mt-3" style={{ color: 'rgba(255,255,255,0.5)' }}>
                微信扫码打开小程序
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-8 sm:gap-16">
            {[
              { num: '免费', label: '入驻平台' },
              { num: '同城', label: '邻里连接' },
              { num: '爱心', label: '互助社区' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-2xl sm:text-3xl font-bold" style={{ color: '#FF7A45' }}>
                  {stat.num}
                </div>
                <div className="text-sm mt-1" style={{ color: 'rgba(255,255,255,0.6)' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
