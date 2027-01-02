import { PawPrint } from 'lucide-react'
import { asset } from '@/lib/utils'
import { SIBLING_PRODUCTS } from '@/lib/products'

export default function Footer() {
  return (
    <footer
      className="py-8 px-4"
      style={{ backgroundColor: '#1A1A1A' }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Top row: Logo + Nav */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <img
              src={asset('logo.png')}
              alt="伴宠居"
              className="w-7 h-7 rounded-full object-cover"
            />
            <span className="text-sm font-medium" style={{ color: '#8C8C8C' }}>
              伴宠居
            </span>
            <PawPrint className="w-3.5 h-3.5" style={{ color: '#FF7A45' }} />
          </div>

          {/* Links */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="/pet-boarding/"
              className="text-sm transition-colors hover:text-[#FF7A45]"
              style={{ color: '#8C8C8C' }}
            >
              宠物寄养
            </a>
            <a
              href="/cat-feeding/"
              className="text-sm transition-colors hover:text-[#FF7A45]"
              style={{ color: '#8C8C8C' }}
            >
              上门喂猫
            </a>
            <a
              href="/dog-walking/"
              className="text-sm transition-colors hover:text-[#FF7A45]"
              style={{ color: '#8C8C8C' }}
            >
              上门遛狗
            </a>
            <a
              href="/pet-sitter-platform/"
              className="text-sm transition-colors hover:text-[#FF7A45]"
              style={{ color: '#8C8C8C' }}
            >
              宠物寄养平台
            </a>
            <a
              href="/pet-service-partner/"
              className="text-sm transition-colors hover:text-[#FF7A45]"
              style={{ color: '#8C8C8C' }}
            >
              宠物兼职
            </a>
            <a
              href="/terms/"
              className="text-sm transition-colors hover:text-[#FF7A45]"
              style={{ color: '#8C8C8C' }}
            >
              服务协议
            </a>
            <a
              href="https://privacy.fenghongtech.cn/"
              className="text-sm transition-colors hover:text-[#FF7A45]"
              style={{ color: '#8C8C8C' }}
              target="_blank"
              rel="noopener noreferrer"
            >
              隐私政策
            </a>
            <a
              href="/about/"
              className="text-sm transition-colors hover:text-[#FF7A45]"
              style={{ color: '#8C8C8C' }}
            >
              关于烽鸿科技
            </a>
          </div>
        </div>

        {/* Divider */}
        <div
          className="w-full mb-6"
          style={{ height: '1px', backgroundColor: 'rgba(255,255,255,0.08)' }}
        />

        {/* Bottom row: Copyright + ICP + 公安备案 */}
        <div className="flex flex-col items-center gap-3">
          <p className="text-sm text-center" style={{ color: '#8C8C8C' }}>
            &copy; {new Date().getFullYear()} 伴宠居 BANCHONGJU. All rights reserved.
          </p>

          {/* 备案信息行 */}
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
            {/* ICP 备案 */}
            <a
              href="https://beian.miit.gov.cn/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs transition-colors hover:text-[#FF7A45]"
              style={{ color: '#666666' }}
            >
              京ICP备2026016290号-2
            </a>

            {/* 分隔符 */}
            <span className="hidden sm:inline" style={{ color: '#444444' }}>|</span>

            {/* 公安备案 */}
            <a
              href="http://www.beian.gov.cn/portal/registerSystemInfo?recordcode=11011502040840"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs transition-colors hover:text-[#FF7A45]"
              style={{ color: '#666666' }}
            >
              <img
                src={asset('beian-police.png')}
                alt="公安备案"
                className="w-4 h-4 flex-shrink-0 object-contain"
              />
              <span>京公网安备11011502040840号</span>
            </a>
          </div>

          {/* 产品矩阵：同一家公司的六个站互链，帮助搜索与 AI 确认实体关系 */}
          <section aria-labelledby="footer-products" className="mt-2 w-full">
            <h2
              id="footer-products"
              className="text-center text-xs font-semibold uppercase tracking-wide"
              style={{ color: '#666666' }}
            >
              烽鸿科技旗下产品
            </h2>
            <ul className="mt-3 grid list-none gap-3 p-0 text-left sm:grid-cols-2 lg:grid-cols-5">
              {SIBLING_PRODUCTS.map((product) => (
                <li key={product.id}>
                  <a href={product.url} className="group block no-underline">
                    <span
                      className="block text-sm font-medium transition-colors group-hover:text-[#FF7A45]"
                      style={{ color: '#8C8C8C' }}
                    >
                      {product.name}
                    </span>
                    <span
                      className="mt-0.5 block text-xs leading-relaxed"
                      style={{ color: '#666666' }}
                    >
                      {product.description}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </footer>
  )
}
