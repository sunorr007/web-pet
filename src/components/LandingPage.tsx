import { Mail } from 'lucide-react'
import { asset } from '@/lib/utils'
import type { LandingPageData } from '@/data/landingPages'

interface Props {
  page: LandingPageData
}

/**
 * 关键词落地页共用组件：单一 h1、可见正文、FAQ 与小程序入口。
 * FAQ 的 FAQPage 结构化数据写在对应 HTML 入口的 <head> 中，与这里的可见问答来自同一份数据。
 */
export default function LandingPage({ page }: Props) {
  return (
    <div style={{ backgroundColor: '#FFF9F0' }}>
      <section
        className="relative pt-36 pb-20 px-4 sm:px-6 lg:px-8"
        style={{
          background:
            'radial-gradient(ellipse 70% 70% at 85% 10%, rgba(255,122,69,0.18), transparent 70%), radial-gradient(ellipse 60% 60% at 5% 90%, rgba(255,154,110,0.14), transparent 70%), #FFF9F0',
        }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <nav aria-label="面包屑" className="mb-4 text-sm" style={{ color: '#8C8C8C' }}>
            <a href="/" className="no-underline hover:text-[#FF7A45]">首页</a>
            <span aria-hidden="true"> / </span>
            <span aria-current="page">{page.h1}</span>
          </nav>
          <p
            className="text-sm font-semibold uppercase tracking-widest mb-4"
            style={{ color: '#FF7A45' }}
          >
            {page.eyebrow}
          </p>
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6"
            style={{ color: '#2B1E16', letterSpacing: '-0.03em', lineHeight: 1.15 }}
          >
            {page.h1}
          </h1>
          <p
            className="text-lg sm:text-xl max-w-2xl mx-auto mb-10"
            style={{ color: 'rgba(43,30,22,0.72)', lineHeight: 1.8 }}
          >
            {page.lead}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="#community-cta" className="btn-primary text-base py-3.5 px-7">
              扫码体验小程序
            </a>
            <a
              href="#faq"
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-full text-base font-medium transition-colors"
              style={{ backgroundColor: '#FFFFFF', color: '#2B1E16', boxShadow: '0 4px 20px rgba(43,30,22,0.08)' }}
            >
              查看常见问题
            </a>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-14">
            {page.highlights.map((item) => (
              <div
                key={item.k}
                className="rounded-2xl px-4 py-4 text-left"
                style={{ backgroundColor: 'rgba(255,255,255,0.75)', boxShadow: '0 4px 20px rgba(43,30,22,0.05)' }}
              >
                <div className="text-sm font-bold" style={{ color: '#FF7A45' }}>
                  {item.k}
                </div>
                <div className="text-xs mt-1" style={{ color: '#4D4D4D' }}>
                  {item.v}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {page.blocks.map((block) => (
        <section key={block.heading} className="py-16 px-4 sm:px-6 lg:px-8 scroll-reveal">
          <div className="max-w-4xl mx-auto">
            <h2
              className="text-2xl sm:text-3xl font-extrabold mb-6"
              style={{ color: '#2B1E16', letterSpacing: '-0.02em', lineHeight: 1.3 }}
            >
              {block.heading}
            </h2>
            {block.paragraphs?.map((p) => (
              <p
                key={p}
                className="text-base mb-4"
                style={{ color: 'rgba(43,30,22,0.75)', lineHeight: 1.9 }}
              >
                {p}
              </p>
            ))}
            {block.cards && (
              <div className="grid gap-5 sm:grid-cols-2 mt-6">
                {block.cards.map((card) => (
                  <article
                    key={card.h}
                    className="rounded-2xl p-6"
                    style={{ backgroundColor: '#FFFFFF', boxShadow: '0 4px 24px rgba(43,30,22,0.06)' }}
                  >
                    <h3 className="text-lg font-bold mb-2" style={{ color: '#2B1E16' }}>
                      {card.h}
                    </h3>
                    <p className="text-sm m-0" style={{ color: 'rgba(43,30,22,0.7)', lineHeight: 1.8 }}>
                      {card.p}
                    </p>
                  </article>
                ))}
              </div>
            )}
            {block.steps && (
              <ol className="mt-6 space-y-3 pl-5 list-decimal">
                {block.steps.map((step) => (
                  <li key={step} className="text-base" style={{ color: 'rgba(43,30,22,0.78)', lineHeight: 1.8 }}>
                    {step}
                  </li>
                ))}
              </ol>
            )}
          </div>
        </section>
      ))}

      <section id="faq" className="py-16 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#FFF9F0' }}>
        <div className="max-w-3xl mx-auto">
          <p
            className="text-sm font-semibold uppercase tracking-widest mb-3 text-center"
            style={{ color: '#FF7A45' }}
          >
            常见问题
          </p>
          <h2
            className="text-2xl sm:text-3xl font-extrabold mb-8 text-center"
            style={{ color: '#2B1E16', letterSpacing: '-0.02em' }}
          >
            大家还问到
          </h2>
          <div className="space-y-4">
            {page.faq.map((item) => (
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
                <p className="mt-3 text-base mb-0" style={{ color: 'rgba(43,30,22,0.72)', lineHeight: 1.8 }}>
                  {item.a}
                </p>
              </details>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 justify-center">
            {page.related.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium underline underline-offset-4"
                style={{ color: '#B45F20' }}
              >
                {link.label} →
              </a>
            ))}
          </div>
        </div>
      </section>

      <section
        id="community-cta"
        className="py-20 px-4 sm:px-6 lg:px-8"
        style={{ backgroundColor: '#2B1E16' }}
      >
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center gap-10">
          <div className="text-center sm:text-left flex-1">
            <h2 className="text-2xl sm:text-3xl font-extrabold mb-4" style={{ color: '#FFFFFF' }}>
              一起加入伴宠居
            </h2>
            <p className="text-base mb-6" style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.8 }}>
              用微信扫一扫打开伴宠居小程序，发布宠物寄养、上门喂猫或上门遛狗需求，也可以成为服务方接单。
            </p>
            <a
              href="mailto:banchongju@fenghongtech.cn"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium"
              style={{ backgroundColor: 'rgba(255,122,69,0.2)', color: '#FF7A45' }}
            >
              <Mail className="w-4 h-4" />
              banchongju@fenghongtech.cn
            </a>
          </div>
          <div
            className="rounded-3xl p-4"
            style={{ backgroundColor: 'rgba(255,255,255,0.08)' }}
          >
            <img
              src={asset('qrcode.jpg')}
              alt="伴宠居小程序二维码"
              width={160}
              height={160}
              className="w-40 h-40 rounded-2xl object-cover"
            />
            <p className="text-xs text-center mt-2 mb-0" style={{ color: 'rgba(255,255,255,0.55)' }}>
              微信扫码打开小程序
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
