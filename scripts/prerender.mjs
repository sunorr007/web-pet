/**
 * 把 dist/ 里那张空壳 SPA 页面渲染成真正的静态 HTML。
 *
 * 为什么需要它：这个站点是纯客户端渲染的，`<div id="root"></div>` 在 HTML 里
 * 是空的。Googlebot 会执行 JS，但百度几乎不执行，LLM 抓取器（GPTBot、
 * Bytespider、PerplexityBot 等）一律不执行 —— 对它们来说这个页面只有标题和
 * 描述。预渲染把真实正文写进 HTML，让所有抓取器都能读到内容，然后再由 React
 * 在浏览器里接管。
 *
 * 实现方式是「起一个静态服务 → 无头浏览器打开 → 滚一遍触发 ScrollTrigger 的
 * 揭示动画 → 把渲染后的 DOM 序列化回 dist/index.html」。用快照而不是 SSR，
 * 是因为页面依赖 GSAP 与滚动位置，快照能拿到动画最终态而不必改造组件。
 *
 * 取舍：main.tsx 用的是 createRoot 而不是 hydrateRoot，所以浏览器接管时 React
 * 会整棵替换预渲染的 DOM，首帧有一次重绘。这是有意为之 —— 预渲染服务的是抓取
 * 器，不是追求零闪烁；改成 hydrateRoot 反而会因为内联的 GSAP 样式与 React 的
 * 预期不一致而报警。
 */
import { execFileSync } from 'node:child_process'
import { createServer } from 'node:http'
import { readFile, stat, writeFile } from 'node:fs/promises'
import { extname, join, normalize, resolve, sep } from 'node:path'
import puppeteer from 'puppeteer'

const ROOT = process.cwd()
const DIST = resolve(ROOT, 'dist')
const SITE = 'https://www.fenghongtech.cn'

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
}

/** dist 的最小静态服务：只读文件，拒绝穿越到 dist 之外。 */
function startServer() {
  const server = createServer(async (req, res) => {
    try {
      const url = new URL(req.url ?? '/', 'http://127.0.0.1')
      let rel = decodeURIComponent(url.pathname)
      if (rel.endsWith('/')) rel += 'index.html'

      const file = normalize(join(DIST, rel))
      if (file !== DIST && !file.startsWith(DIST + sep)) {
        res.writeHead(403).end('forbidden')
        return
      }

      const info = await stat(file)
      const target = info.isDirectory() ? join(file, 'index.html') : file
      const body = await readFile(target)
      res.writeHead(200, {
        'Content-Type': MIME[extname(target).toLowerCase()] ?? 'application/octet-stream',
      })
      res.end(body)
    } catch {
      res.writeHead(404).end('not found')
    }
  })

  return new Promise((resolveListen) => {
    server.listen(0, '127.0.0.1', () => resolveListen(server))
  })
}

/** 站点最近一次提交的日期，用作 sitemap 的 lastmod。取不到就不写这个字段。 */
function lastCommitDate() {
  try {
    return execFileSync('git', ['log', '-1', '--format=%cs'], { cwd: ROOT, encoding: 'utf8' }).trim()
  } catch {
    return ''
  }
}

async function writeSitemapPages() {
  const lastmod = lastCommitDate()
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE}/</loc>${lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : ''}
  </url>
</urlset>
`
  await writeFile(join(DIST, 'sitemap-pages.xml'), xml, 'utf8')
  console.log(`[prerender] sitemap-pages.xml 写入 dist/（lastmod=${lastmod || '省略'}）`)
}

const server = await startServer()
const { port } = server.address()
const url = `http://127.0.0.1:${port}/`
console.log(`[prerender] 本地预览 ${url}`)

const browser = await puppeteer.launch({
  args: ['--no-sandbox', '--disable-setuid-sandbox'],
})

let html
try {
  const page = await browser.newPage()
  await page.setViewport({ width: 1280, height: 900 })

  const pageErrors = []
  page.on('pageerror', (err) => pageErrors.push(err.message))

  await page.goto(url, { waitUntil: 'networkidle0', timeout: 90_000 })

  // 等字体就位，否则快照里的中文可能还是回退字体宽度。
  await page.evaluate(() => document.fonts?.ready)

  // 滚一遍，让 ScrollTrigger 把滚动揭示的元素推进到最终态（否则快照里会是
  // opacity:0，抓取器读到的是「内容存在但不可见」）。
  await page.evaluate(async () => {
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
    const targets = [...document.querySelectorAll('.scroll-reveal, section')]
    for (const el of targets) {
      el.scrollIntoView({ block: 'center', behavior: 'instant' })
      await sleep(80)
    }
    window.scrollTo(0, 0)
    await sleep(600)
  })

  html = await page.content()

  if (pageErrors.length > 0) {
    console.warn('[prerender] 页面运行期报错：')
    for (const message of pageErrors) console.warn(`  - ${message}`)
  }
} finally {
  await browser.close()
  server.close()
}

await writeFile(join(DIST, 'index.html'), html, 'utf8')

// 自检：正文没进 HTML 就说明预渲染没成功，构建必须失败而不是悄悄产出空壳。
// 后三条是被 Tab 藏起来的内容 —— 它们现在必须渲染进 DOM，否则又退回「爬虫
// 只能读到三分之一正文」的老问题。
const mustContain = [
  '有爱有闲，共护萌宠',
  '伴宠居是什么',
  '我是需求方',
  '免费入驻，不交任何入驻费用',
  '有爱社区，温暖互助还能赚零花钱',
]
const missing = mustContain.filter((text) => !html.includes(text))
if (missing.length > 0) {
  console.error(`[prerender] 失败：HTML 中缺少预期文本 ${missing.join('、')}`)
  process.exit(1)
}

await writeSitemapPages()
console.log(`[prerender] 完成：dist/index.html ${(html.length / 1024).toFixed(1)} KB`)
