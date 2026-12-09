# 伴宠居 · 同城宠物互助平台官网

「伴宠居」品牌单页官网：宠物寄养、上门喂养、上门喂猫、上门遛狗等邻里互助服务的展示页。

## 技术栈

- Vite 7 + React 19 + TypeScript
- Tailwind CSS 3 + shadcn/ui (Radix UI)
- GSAP / ScrollTrigger 滚动动画
- lucide-react 图标

## 本地开发

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # 产物输出到 dist/
npm run preview  # 预览生产构建
```

## 部署

线上地址：<https://sunorr007.github.io/web-pet/>

推送到 `main` 分支后，GitHub Actions（[.github/workflows/deploy.yml](.github/workflows/deploy.yml)）会自动构建并部署到 GitHub Pages。

首次部署需在仓库 **Settings → Pages → Source** 选择 **GitHub Actions**。

### 路径约定（重要）

项目部署在 GitHub Pages 的项目页子路径 `/web-pet/` 下，`vite.config.ts` 中配置了：

```ts
base: '/web-pet/'
```

因此：

- `public/` 下的静态资源请统一通过 `@/lib/utils` 的 `asset()` 拼接：

  ```tsx
  import { asset } from '@/lib/utils'

  <img src={asset('logo.png')} alt="伴宠居" />
  ```

- `index.html` 中的静态资源使用 Vite 占位符 `%BASE_URL%`，例如 `%BASE_URL%logo.png`。
- 不要硬编码 `/xxx.jpg` 这类以 `/` 开头的绝对路径，否则在子路径部署时会 404。

若以后绑定自定义域名并改为根路径部署，只需把 `base` 改为 `'/'`，资源引用方式无需调整。

## 说明

- 页脚 ICP / 公安备案号仅作展示；`*.github.io` 不属于备案生效范围，正式对外运营请使用已完成备案的自有域名。
- `public/logo.png` 等图片体积较大（约 8MB 合计），后续可按需压缩或转为 WebP 以优化首屏加载。
- 中国大陆访问 `github.io` 可能不稳定，建议正式对外时使用自有域名 + CDN。
