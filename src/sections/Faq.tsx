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
    q: '怎么找到离我近的服务者？',
    a: '平台按同城与邻里位置匹配需求和服务者，按服务类型筛选后就能看到附近可接单的人，省去跨城沟通的成本。',
  },
  {
    q: '服务过程可信吗？',
    a: '平台上的服务与评价都真实展示，可以查看其他用户留下的评价再做判断；提前沟通清楚喂养习惯、上门时间与注意事项，多数问题都能在开始前解决。',
  },
  {
    q: '宠物寄养多少钱一天？',
    a: '宠物寄养价格由服务者自己设定，平台不收入驻费、年费或平台服务费。可以在小程序里按寄养时长、猫咪或狗狗、服务内容查看附近服务者的报价和评价。',
  },
  {
    q: '上门喂猫一次多少钱？',
    a: '上门喂猫的价格由服务者根据距离、上门次数与照护内容自行设定，平台不收入驻费、年费或平台服务费。在小程序里可以查看附近服务者的报价与评价。',
  },
  {
    q: '上门遛狗怎么收费？',
    a: '上门遛狗的费用由服务者按遛狗时长、距离、狗狗体型等自行设定；平台不收取平台服务费。你可以在伴宠居小程序内查看附近服务者的报价。',
  },
  {
    q: '宠物寄养平台哪个好？',
    a: '可以看是否同城就近匹配、能否查看服务者评价、费用是否清晰、交易是否在小程序内完成。伴宠居免费入驻、同城匹配、评价可见，平台不收入驻费或平台服务费。',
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
