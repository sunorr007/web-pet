import { useState } from 'react'
import { MapPin, Sparkles, Heart, Zap, Users, Star } from 'lucide-react'

const tabs = [
  {
    id: 'local',
    label: '同城速连',
    icon: MapPin,
    title: '同城速连，邻居就在身边',
    desc: '伴宠居专注于同城宠物互助服务，让你快速找到身边的靠谱宠友。无论是出差需要找人照看猫咪，还是周末有空想帮邻居遛狗赚点零花钱，打开小程序就能看到附近的服务和需求。基于地理位置的精准匹配，让每一次互助都近在咫尺，方便又安心。',
    points: [
      { icon: Zap, text: '基于地理位置，快速匹配附近宠友' },
      { icon: Users, text: '查看附近的服务者和需求者' },
      { icon: Star, text: '真实用户评价，选择更放心' },
    ],
    image: '/value-local.jpg',
  },
  {
    id: 'free',
    label: '免费入驻',
    icon: Sparkles,
    title: '免费入驻，不交任何入驻费用',
    desc: '伴宠居秉持互助共享的理念，对所有有爱心的宠友完全免费开放。无论你是专业的宠物护理师，还是单纯热爱动物的普通用户，都可以零成本入驻，发布自己的服务或需求。让爱心不设门槛，让互助没有负担。',
    points: [
      { icon: Sparkles, text: '无需缴纳任何入驻费用' },
      { icon: Star, text: '不收取年费或平台服务费' },
      { icon: Heart, text: '有爱心就能加入，零门槛' },
    ],
    image: '/value-earn.jpg',
  },
  {
    id: 'community',
    label: '有爱社区',
    icon: Heart,
    title: '有爱社区，温暖互助还能赚零花钱',
    desc: '伴宠居不只是一个服务平台，更是一个有温度的宠物爱好者社区。在这里，你可以结识同样热爱宠物的邻居朋友，分享养宠心得，交流照顾经验。利用空闲时间提供寄养或上门喂养服务，不仅能帮助有需要的宠主，还能为自己赚一份零花钱。让爱心有价值，让陪伴有温度。',
    points: [
      { icon: Heart, text: '加入有爱心的宠物互助社区' },
      { icon: Users, text: '结识同城宠友，交流养宠经验' },
      { icon: Zap, text: '空闲时间赚零花钱，轻松自在' },
    ],
    image: '/value-love.jpg',
  },
]

export default function ValueProp() {
  const [activeTab, setActiveTab] = useState('local')

  return (
    <section
      id="value"
      className="relative py-24 sm:py-32"
      style={{ backgroundColor: '#FFFFFF' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p
            className="text-sm font-medium uppercase tracking-widest mb-3"
            style={{ color: '#FF7A45' }}
          >
            为什么选择伴宠居
          </p>
          <h2 className="section-title mb-4">
            三大核心优势
          </h2>
          <p className="section-subtitle mx-auto">
            伴宠居用心打造最贴心的宠物互助体验，让每一位宠友都能感受到社区的温暖
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex justify-center mb-12">
          <div
            className="inline-flex rounded-full p-1.5"
            style={{ backgroundColor: '#FFF5EE' }}
            role="tablist"
            aria-label="三大核心优势"
          >
            {tabs.map((tab) => (
              <button
                key={tab.id}
                id={`value-tab-${tab.id}`}
                role="tab"
                aria-selected={activeTab === tab.id}
                aria-controls={`value-panel-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className="relative flex items-center gap-2 px-5 sm:px-8 py-3 rounded-full text-sm sm:text-base font-medium transition-all duration-300"
                style={{
                  color: activeTab === tab.id ? '#FFFFFF' : '#4D4D4D',
                }}
              >
                {activeTab === tab.id && (
                  <span
                    className="absolute inset-0 rounded-full"
                    style={{ backgroundColor: '#FF7A45' }}
                  />
                )}
                <tab.icon className="w-4 h-4 relative z-10" />
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/*
          三个面板全部渲染进 DOM，非激活的只做 display:none。
          之前只渲染 activeTab，导致另外两个卖点的整段文案在预渲染 HTML 里
          完全不存在，爬虫和 AI 只能看到三分之一的内容。
        */}
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id
          return (
            <div
              key={tab.id}
              id={`value-panel-${tab.id}`}
              role="tabpanel"
              aria-labelledby={`value-tab-${tab.id}`}
              aria-hidden={!isActive}
              className={
                isActive
                  ? 'grid lg:grid-cols-2 gap-10 lg:gap-16 items-center transition-opacity duration-300'
                  : 'hidden'
              }
            >
              {/* Image */}
              <div className="relative mx-auto lg:mx-0" style={{ maxWidth: '420px' }}>
                <div
                  className="rounded-3xl overflow-hidden"
                  style={{
                    boxShadow: '0 16px 48px rgba(43,30,22,0.1)',
                  }}
                >
                  <img
                    src={tab.image}
                    alt={tab.title}
                    className="w-full h-auto object-cover"
                    loading="lazy"
                    decoding="async"
                    style={{ aspectRatio: '1/1' }}
                  />
                </div>
              </div>

              {/* Text Content */}
              <div>
                <h3
                  className="text-2xl sm:text-3xl font-bold mb-4"
                  style={{ color: '#1A1A1A', letterSpacing: '-0.02em' }}
                >
                  {tab.title}
                </h3>
                <p
                  className="text-base mb-8"
                  style={{ color: '#4D4D4D', lineHeight: 1.85 }}
                >
                  {tab.desc}
                </p>

                {/* Points */}
                <div className="space-y-4">
                  {tab.points.map((point, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-4 p-4 rounded-2xl"
                      style={{
                        backgroundColor: '#FFF9F0',
                        border: '1px solid rgba(255,122,69,0.08)',
                      }}
                    >
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: 'rgba(255,122,69,0.1)' }}
                      >
                        <point.icon className="w-5 h-5" style={{ color: '#FF7A45' }} />
                      </div>
                      <p className="text-sm sm:text-base pt-1.5" style={{ color: '#1A1A1A' }}>
                        {point.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
