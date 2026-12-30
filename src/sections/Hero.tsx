import { Heart, MapPin, Shield, Coins } from 'lucide-react'
import { asset } from '@/lib/utils'

const highlights = [
  { icon: MapPin, text: '同城邻里互助' },
  { icon: Shield, text: '免费入驻' },
  { icon: Heart, text: '爱心宠友社区' },
  { icon: Coins, text: '轻松赚零花钱' },
]

export default function Hero() {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ backgroundColor: '#FFF9F0', minHeight: '100vh', paddingTop: '80px' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text Content */}
          <div className="order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6" style={{ backgroundColor: 'rgba(255,122,69,0.1)' }}>
              <Heart className="w-4 h-4" style={{ color: '#FF7A45' }} />
              <span className="text-sm font-medium" style={{ color: '#FF7A45' }}>
                同城宠物互助平台
              </span>
            </div>

            <h1
              className="text-[28px] sm:text-5xl lg:text-6xl font-extrabold mb-4 whitespace-nowrap"
              style={{
                color: '#1A1A1A',
                letterSpacing: '-0.02em',
                lineHeight: 1.15,
              }}
            >
              有爱有闲，共护萌宠
              <span className="block text-base sm:text-lg font-semibold mt-3" style={{ color: '#FF7A45', letterSpacing: 0 }}>
                同城宠物互助平台 · 宠物寄养与上门喂养
              </span>
            </h1>

            <p
              className="text-xl sm:text-2xl font-medium mb-6"
              style={{ color: '#FF7A45', lineHeight: 1.4 }}
            >
              空余一份温柔，托付一份陪伴
            </p>

            <p
              className="text-base sm:text-lg mb-8"
              style={{ color: '#4D4D4D', lineHeight: 1.85, maxWidth: '520px' }}
            >
              如果你也热爱毛孩子，如果你也有空闲时间想要传递温暖——欢迎来到伴宠居。
              在这里，你可以为邻居的猫咪提供一次安心的寄养，也可以让自家的毛孩子在
              你出差时被温柔照料。有爱心、有宠物的人们彼此互助，让陪伴从不缺席。
            </p>

            {/* Highlight Tags */}
            <div className="flex flex-wrap gap-3 mb-10">
              {highlights.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-full"
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.8)',
                    border: '1px solid rgba(255,122,69,0.15)',
                    boxShadow: '0 2px 8px rgba(255,122,69,0.06)',
                  }}
                >
                  <item.icon className="w-4 h-4" style={{ color: '#FF7A45' }} />
                  <span className="text-sm font-medium" style={{ color: '#1A1A1A' }}>
                    {item.text}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#flow" className="btn-primary justify-center">
                <Heart className="w-4 h-4" />
                我要提供服务
              </a>
              <a href="#flow" className="btn-outline justify-center" data-help-cta>
                <MapPin className="w-4 h-4" />
                我需要帮助
              </a>
            </div>
          </div>

          {/* Right: Pet Photo Collage */}
          <div className="order-1 lg:order-2 relative">
            <div className="relative mx-auto" style={{ maxWidth: '520px' }}>
              {/* Main large photo */}
              <div
                className="relative rounded-3xl overflow-hidden"
                style={{
                  aspectRatio: '4/3',
                  boxShadow: '0 20px 60px rgba(43,30,22,0.12)',
                }}
              >
                <img
                  src={asset('hero-pets.jpg')}
                  alt="可爱的柴犬和橘猫依偎在一起"
                  className="w-full h-full object-cover"
                  loading="eager"
                />
              </div>

              {/* Floating small photo - top right */}
              <div
                className="absolute -top-4 -right-4 sm:-top-6 sm:-right-6 w-24 h-24 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border-4"
                style={{
                  borderColor: '#FFF9F0',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
                }}
              >
                <img
                  src={asset('grid-cat2.jpg')}
                  alt="可爱的布偶猫"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating small photo - bottom left */}
              <div
                className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 w-20 h-20 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border-4"
                style={{
                  borderColor: '#FFF9F0',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
                }}
              >
                <img
                  src="/grid-dog2.jpg"
                  alt="可爱的柯基犬"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Decorative badge */}
              <div
                className="absolute bottom-8 -right-2 sm:right-0 px-4 py-2 rounded-full"
                style={{
                  backgroundColor: '#FF7A45',
                  boxShadow: '0 4px 16px rgba(255,122,69,0.3)',
                }}
              >
                <span className="text-white text-sm font-bold">
                  免费入驻
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
