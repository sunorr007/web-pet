import { useState } from 'react'
import { HandHeart, Search, FileText, Phone, Coffee, Star, ClipboardList, UserCheck, CreditCard, Sparkles, CheckCircle } from 'lucide-react'

type Step = {
  num: number
  title: string
  desc: string
  icon: typeof FileText
  image: string
}

const serviceFlow: Step[] = [
  {
    num: 1,
    title: '发布你的服务',
    desc: '打开伴宠居小程序，选择"宠物寄养"或"上门喂养"，填写你的服务内容、可接待的宠物类型、服务价格，再配几张温馨的照片，点击发布就搞定啦！你的服务会被附近的宠友看到哦~',
    icon: FileText,
    image: '/step-browse.jpg',
  },
  {
    num: 2,
    title: '收到订单提醒',
    desc: '当有心仪的宠主下单你的服务时，你会第一时间收到通知提醒。打开小程序就能看到订单详情，包括宠物信息、服务时间、主人的特殊要求等，一目了然~',
    icon: Sparkles,
    image: '/step-pay.jpg',
  },
  {
    num: 3,
    title: '电话沟通细节',
    desc: '付款成功后，你可以直接拨打宠主的电话，聊聊宠物的饮食习惯、作息时间、喜欢的玩具，还有交接的具体安排。良好的沟通是贴心服务的第一步哦！',
    icon: Phone,
    image: '/illust-service.png',
  },
  {
    num: 4,
    title: '提供暖心服务',
    desc: '按照约定时间开始服务吧！寄养的话，给毛孩子准备舒适的小窝，按时喂食、遛弯、陪玩；上门喂养的话，换粮换水、清理猫砂、陪猫咪互动。用你的爱心和专业，让每只小毛球都感受到家的温暖~',
    icon: Coffee,
    image: '/step-service.jpg',
  },
  {
    num: 5,
    title: '确认完成，收获好评',
    desc: '服务完成后，宠主会在小程序里确认服务完毕，你就可以收到服务款项啦！双方还可以互相留下五星好评和温馨的评语，让更多宠友找到靠谱的你~',
    icon: Star,
    image: '/step-review.jpg',
  },
]

const helpFlow: Step[] = [
  {
    num: 1,
    title: '发布你的需求',
    desc: '需要出门旅行但放心不下家里的主子？打开伴宠居，选择"发布需求"，填写你的宠物信息、寄养或上门喂养的时间、特殊要求等。描述得越详细，越容易找到合适的服务者哦~',
    icon: ClipboardList,
    image: '/step-browse.jpg',
  },
  {
    num: 2,
    title: '等待爱心接单',
    desc: '发布需求后，附近有爱心的服务者会看到你的请求并接单。你可以查看他们的个人资料、服务经验和用户评价，选择一个你觉得最靠谱、最投缘的宠友来照顾你的毛孩子~',
    icon: UserCheck,
    image: '/illust-help.png',
  },
  {
    num: 3,
    title: '安全便捷付款',
    desc: '选定服务者后，在小程序内完成付款即可。平台提供安全的交易保障，让你付款无忧。付款成功后，你就能获取服务者的联系方式，方便后续沟通啦~',
    icon: CreditCard,
    image: '/step-pay.jpg',
  },
  {
    num: 4,
    title: '享受贴心服务',
    desc: '服务者会按照约定提供贴心的照料——寄养包含接送、喂食、遛弯、陪玩；上门喂养包含换粮换水、清理猫砂、陪猫咪互动。让你在外出期间也能安心，因为知道家里的毛孩子正被温柔以待~',
    icon: HandHeart,
    image: '/step-service.jpg',
  },
  {
    num: 5,
    title: '确认完成，互相评价',
    desc: '服务完成后，在小程序内确认服务完毕，服务者就能收到款项啦。别忘了给服务者留下五星好评和温暖评语哦！你的评价会帮助更多宠主找到靠谱的服务者，也让这份爱心传递下去~',
    icon: CheckCircle,
    image: '/step-review.jpg',
  },
]

export default function FlowSection() {
  const [activeTab, setActiveTab] = useState<'service' | 'help'>('help')
  const flows = [
    { id: 'service' as const, label: '我是服务方', icon: HandHeart, steps: serviceFlow },
    { id: 'help' as const, label: '我是需求方', icon: Search, steps: helpFlow },
  ]

  return (
    <section
      id="flow"
      className="relative py-24 sm:py-32"
      style={{ backgroundColor: '#FFF9F0' }}
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 scroll-reveal">
          <p
            className="text-sm font-medium uppercase tracking-widest mb-3"
            style={{ color: '#FF7A45' }}
          >
            使用指南
          </p>
          <h2 className="section-title mb-4">
            简单几步，轻松上手
          </h2>
          <p className="section-subtitle mx-auto">
            无论你是想提供服务还是寻求帮助，伴宠居都让你轻松搞定
          </p>
        </div>

        {/* Tab Switch */}
        <div className="flex justify-center mb-14 scroll-reveal">
          <div
            className="inline-flex rounded-full p-1.5"
            style={{ backgroundColor: 'rgba(255,255,255,0.8)' }}
            role="tablist"
            aria-label="使用指南"
          >
            {flows.map((flow) => (
              <button
                key={flow.id}
                id={`flow-tab-${flow.id}`}
                role="tab"
                aria-selected={activeTab === flow.id}
                aria-controls={`flow-panel-${flow.id}`}
                onClick={() => setActiveTab(flow.id)}
                className="relative flex items-center gap-2 px-6 sm:px-8 py-3 rounded-full text-sm sm:text-base font-medium transition-all duration-300"
                style={{
                  color: activeTab === flow.id ? '#FFFFFF' : '#4D4D4D',
                }}
              >
                {activeTab === flow.id && (
                  <span
                    className="absolute inset-0 rounded-full"
                    style={{ backgroundColor: '#FF7A45' }}
                  />
                )}
                <flow.icon className="w-4 h-4 relative z-10" />
                <span className="relative z-10">{flow.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/*
          两条流程都进 DOM：之前只渲染当前 Tab，整条「我是需求方」流程
          在预渲染 HTML 里不存在。
        */}
        {flows.map((flow) => {
          const isActive = activeTab === flow.id
          return (
            <div
              key={flow.id}
              id={`flow-panel-${flow.id}`}
              role="tabpanel"
              aria-labelledby={`flow-tab-${flow.id}`}
              aria-hidden={!isActive}
              className={isActive ? 'relative' : 'hidden'}
            >
              {/* Vertical dashed line */}
              <div
                className="absolute left-5 sm:left-6 top-8 bottom-8 w-px"
                style={{
                  backgroundImage: 'repeating-linear-gradient(to bottom, #FF7A45 0, #FF7A45 6px, transparent 6px, transparent 12px)',
                  opacity: 0.3,
                }}
              />

              {/* Steps */}
              <div className="space-y-12">
                {flow.steps.map((step) => (
                  <div key={`${flow.id}-${step.num}`} className="relative flex gap-5 sm:gap-6">
                    {/* Number Circle */}
                    <div
                      className="relative z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm sm:text-base"
                      style={{
                        backgroundColor: '#FF7A45',
                        color: '#FFFFFF',
                        boxShadow: '0 0 0 4px #FFF9F0, 0 0 12px rgba(255,122,69,0.3)',
                      }}
                    >
                      {step.num}
                    </div>

                    {/* Content */}
                    <div className="flex-1 pt-1">
                      <h3
                        className="text-lg sm:text-xl font-bold mb-3"
                        style={{ color: '#1A1A1A' }}
                      >
                        {step.title}
                      </h3>

                      {/* Step Image */}
                      <div
                        className="rounded-2xl overflow-hidden mb-4"
                        style={{
                          maxWidth: '280px',
                          boxShadow: '0 8px 24px rgba(0,0,0,0.06)',
                        }}
                      >
                        <img
                          src={step.image}
                          alt={step.title}
                          className="w-full h-auto object-cover"
                          loading="lazy"
                          decoding="async"
                          style={{ aspectRatio: '3/4' }}
                        />
                      </div>

                      {/* Description */}
                      <p
                        className="text-sm sm:text-base leading-relaxed"
                        style={{ color: '#4D4D4D', lineHeight: 1.85 }}
                      >
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
