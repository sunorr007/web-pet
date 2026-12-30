/**
 * 常见问题 —— 可见的正文区块。
 *
 * 这里取代了原先的 SeoText：那个组件把关键词段落裁成 1px 并标记 aria-hidden，
 * 属于搜索质量指南里明确禁止的隐藏文本，既可能被降权，对不执行 JS 的抓取器
 * （百度、大部分 LLM 抓取器）也完全无效。改成可展开的问答后，文字既是真内容，
 * 也让 FAQPage 结构化数据有了可以逐字对齐的来源。
 */
export interface FaqItem {
  q: string
  a: string
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    q: '伴宠居是什么？',
    a: '伴宠居是一个同城宠物互助服务平台，把有爱心、有宠物的人和需要照护宠物的人连接起来。在这里既可以发布求助，也可以发布自己能提供的服务，邻里之间互助互利。',
  },
  {
    q: '平台提供哪些服务？',
    a: '主要覆盖四类：宠物寄养（家庭式寄养，环境贴近日常生活）、上门喂养（上门喂猫、换粮换水、清理猫砂）、上门遛狗，以及出差旅行期间的宠物临时托管与日常照顾。',
  },
  {
    q: '入驻需要付费吗？',
    a: '不需要。伴宠居免费入驻、零门槛加入，发布服务或发布求助都不收取入驻费用。',
  },
  {
    q: '提供宠物服务能赚到钱吗？',
    a: '可以。有闲暇时间的爱宠人士可以接取同城的宠物照护需求，用自己的时间换取一份收入，顺带认识同城的宠友。',
  },
  {
    q: '伴宠居支持哪些宠物类型？',
    a: '目前以猫咪和狗狗为主，寄养、上门喂猫与上门遛狗都围绕猫狗日常照护设计；其他宠物可以在发布需求时说明情况，由服务者自行判断是否接单。',
  },
  {
    q: '服务过程可信吗？',
    a: '平台上的服务与评价都真实展示，可以查看其他用户留下的评价再做判断；提前沟通清楚喂养习惯、上门时间与注意事项，多数问题都能在开始前解决。',
  },
  {
    q: '发布需求后多久有人接单？',
    a: '发布时间与同城服务者的在线情况有关：位置近、时间明确、照护要求写清楚的需求通常更快被看到。需求会展示给附近的服务者，接单后会在小程序内通知你。',
  },
  {
    q: '第一次使用伴宠居要注意什么？',
    a: '建议先写清楚宠物习惯、喂食量、上门时间与紧急联系方式，并选择合适的服务者后在小程序内下单付款；服务过程中保持沟通，完成后互相评价，帮助后续的宠主与服务者。',
  },
  {
    q: '服务过程中出现问题怎么办？',
    a: '先与服务者在小程序内沟通，确认问题与处理方式；涉及订单与款项的争议，可通过平台内的订单记录申请协助。平台保留双方沟通记录与服务评价，便于核对。',
  },
  {
    q: '伴宠居和普通宠物寄养平台有什么不同？',
    a: '伴宠居走的是同城邻里互助：服务者和宠主大多是附近的宠友，平台不收入驻费、年费或平台服务费，交易在小程序内完成并保留评价；普通寄养机构通常按门店统一报价。',
  },
  {
    q: '上门喂猫安全吗？',
    a: '可以查看其他用户留下的评价，提前沟通喂养习惯、上门时间与注意事项；交易在小程序内下单与付款，付款后可获取服务者联系方式。',
  },
  {
    q: '宠物兼职怎么接单？',
    a: '用微信扫码进入伴宠居小程序，按「我是服务方」流程发布你能提供的上门喂猫、上门遛狗或宠物寄养服务，设置价格与可服务时段，即可接收同城需求。',
  },
  {
    q: '平台覆盖哪些城市？',
    a: '目前以北京为起点，按同城与邻里位置匹配服务者与需求者；其他城市的需求也可以通过小程序发布。',
  },
  {
    q: '怎么开始使用，有问题找谁？',
    a: '用微信扫描页面上方的二维码即可打开伴宠居小程序。使用中遇到问题或有建议，可以发邮件到 banchongju@fenghongtech.cn。',
  },
]

interface FaqProps {
  items?: FaqItem[]
  heading?: string
  eyebrow?: string
  id?: string
}

export default function Faq({
  items = FAQ_ITEMS,
  heading = '关于伴宠居',
  eyebrow = '常见问题',
  id = 'faq',
}: FaqProps = {}) {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }

  return (
    <section id={id} className="py-24 sm:py-28" style={{ backgroundColor: '#FFF9F0' }}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <p
          className="text-sm font-medium uppercase tracking-widest mb-3 text-center"
          style={{ color: '#FF7A45' }}
        >
          {eyebrow}
        </p>
        <h2
          className="text-3xl sm:text-4xl font-extrabold text-center mb-10"
          style={{ color: '#2B1E16', letterSpacing: '-0.02em', lineHeight: 1.2 }}
        >
          {heading}
        </h2>

        <div className="space-y-4">
          {items.map((item) => (
            <details
              key={item.q}
              className="group rounded-2xl p-5 sm:p-6"
              style={{ backgroundColor: '#FFFFFF', boxShadow: '0 4px 24px rgba(43,30,22,0.06)' }}
            >
              <summary
                className="cursor-pointer list-none flex items-start justify-between gap-4 text-base sm:text-lg font-semibold"
                style={{ color: '#2B1E16' }}
              >
                <span>{item.q}</span>
                <span
                  aria-hidden="true"
                  className="shrink-0 transition-transform duration-200 group-open:rotate-45"
                  style={{ color: '#FF7A45' }}
                >
                  +
                </span>
              </summary>
              <p
                className="mt-3 text-base"
                style={{ color: 'rgba(43,30,22,0.72)', lineHeight: 1.8 }}
              >
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>

      {/* 与上面可见问答逐字同源的 FAQPage 结构化数据 */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </section>
  )
}
