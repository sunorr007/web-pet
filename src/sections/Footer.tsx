import { PawPrint } from 'lucide-react'
import { asset } from '@/lib/utils'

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
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="text-sm transition-colors hover:text-[#FF7A45]"
              style={{ color: '#8C8C8C' }}
            >
              服务协议
            </a>
            <a
              href="#"
              className="text-sm transition-colors hover:text-[#FF7A45]"
              style={{ color: '#8C8C8C' }}
            >
              隐私政策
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
            &copy; 2025 伴宠居 BANCHONGJU. All rights reserved.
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
        </div>
      </div>
    </footer>
  )
}
