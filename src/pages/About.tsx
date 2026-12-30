import { Building2, Mail, ShieldCheck } from 'lucide-react'
import { asset } from '@/lib/utils'
import { SIBLING_PRODUCTS } from '@/lib/products'

const companyFacts = [
  { icon: Building2, label: '公司主体', value: '北京烽鸿科技有限责任公司（Beijing Fenghong Technology Co., Ltd.）' },
  { icon: Mail, label: '联系邮箱', value: 'banchongju@fenghongtech.cn' },
  { icon: ShieldCheck, label: '备案信息', value: '京ICP备2026016290号-2 · 京公网安备11011502040840号' },
]

export default function About() {
  return (
    <div style={{ backgroundColor: '#FFF9F0' }}>
      <section className="pt-36 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <nav aria-label="面包屑" className="mb-4 text-sm" style={{ color: '#8C8C8C' }}>
            <a href="/" className="no-underline hover:text-[#FF7A45]">首页</a>
            <span aria-hidden="true"> / </span>
            <span aria-current="page">关于我们</span>
          </nav>
          <h1
            className="text-3xl sm:text-5xl font-extrabold mb-6"
            style={{ color: '#2B1E16', letterSpacing: '-0.03em', lineHeight: 1.2 }}
          >
            关于伴宠居与北京烽鸿科技
          </h1>
          <p className="text-lg mb-8" style={{ color: 'rgba(43,30,22,0.75)', lineHeight: 1.85 }}>
            伴宠居是同城宠物互助服务平台，由北京烽鸿科技有限责任公司运营。平台把附近有爱心的宠友和需要照护宠物的家庭连接起来，提供宠物寄养、上门喂猫与上门遛狗等互助服务，免费入驻，服务价格由服务者自行设定。
          </p>

          <div className="grid gap-4 sm:grid-cols-3 mb-12">
            {companyFacts.map((fact) => (
              <div
                key={fact.label}
                className="rounded-2xl p-5"
                style={{ backgroundColor: '#FFFFFF', boxShadow: '0 4px 24px rgba(43,30,22,0.06)' }}
              >
                <fact.icon className="w-5 h-5 mb-3" style={{ color: '#FF7A45' }} />
                <div className="text-sm font-semibold mb-1" style={{ color: '#2B1E16' }}>{fact.label}</div>
                <div className="text-sm" style={{ color: 'rgba(43,30,22,0.7)', lineHeight: 1.7 }}>{fact.value}</div>
              </div>
            ))}
          </div>

          <h2 className="text-2xl font-extrabold mb-4" style={{ color: '#2B1E16' }}>
            烽鸿科技旗下产品
          </h2>
          <ul className="list-none p-0 m-0 grid gap-4 sm:grid-cols-2">
            <li className="rounded-2xl p-5" style={{ backgroundColor: '#FFFFFF', boxShadow: '0 4px 24px rgba(43,30,22,0.06)' }}>
              <div className="text-base font-bold" style={{ color: '#1A1A1A' }}>伴宠居 BANCHONGJU</div>
              <div className="text-sm mt-1" style={{ color: 'rgba(43,30,22,0.7)' }}>
                同城宠物互助平台 — 宠物寄养、上门喂猫、上门遛狗
              </div>
            </li>
            {SIBLING_PRODUCTS.map((product) => (
              <li key={product.id} className="rounded-2xl p-5" style={{ backgroundColor: '#FFFFFF', boxShadow: '0 4px 24px rgba(43,30,22,0.06)' }}>
                <a href={product.url} className="group block no-underline">
                  <span className="block text-base font-bold transition-colors group-hover:text-[#FF7A45]" style={{ color: '#1A1A1A' }}>
                    {product.name}
                  </span>
                  <span className="mt-1 block text-sm" style={{ color: 'rgba(43,30,22,0.7)' }}>
                    {product.description}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex items-center gap-4">
            <img src={asset('logo.png')} alt="伴宠居" className="w-10 h-10 rounded-full object-cover" loading="lazy" decoding="async" />
            <p className="text-sm m-0" style={{ color: '#8C8C8C' }}>
              了解更多：<a href="/terms/" className="underline">服务协议</a> ·{' '}
              <a href="https://privacy.fenghongtech.cn/" className="underline" target="_blank" rel="noopener noreferrer">隐私政策</a>
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
