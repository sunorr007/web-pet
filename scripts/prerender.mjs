/**
 * 把 dist/ 里的多个空壳 HTML 入口渲染成真正的静态 HTML（多页预渲染）。
 *
 * 为什么需要它：这个站点是纯客户端渲染的，`<div id="root"></div>` 在 HTML 里
 * 是空的。Googlebot 会执行 JS，但百度几乎不执行，LLM 抓取器（GPTBot、
 * Bytespider、PerplexityBot 等）一律不执行 —— 对它们来说页面只有标题和
 * 描述。预渲染把真实正文写进 HTML，让所有抓取器都能读到内容，然后再由 React
 * 在浏览器里接管。
 *
 * 实现方式是「起一个静态服务 → 无头浏览器逐个路由打开 → 滚一遍触发
 * ScrollTrigger 的揭示动画 → 把渲染后的 DOM 序列化回 dist/<route>/index.html」。
 * 用快照而不是 SSR，是因为页面依赖 GSAP 与滚动位置，快照能拿到动画最终态
 * 而不必改造组件。
 *
 * 取舍：main.tsx 用的是 createRoot 而不是 hydrateRoot，所以浏览器接管时 React
 * 会整棵替换预渲染的 DOM，首帧有一次重绘。这是有意为之 —— 预渲染服务的是抓取
 * 器，不是追求零闪烁。
 */
import { execFileSync } from 'node:child_process'
import { createServer } from 'node:http'
import { mkdir, readFile, stat, writeFile } from 'node:fs/promises'
import { dirname, extname, join, normalize, resolve, sep } from 'node:path'
import puppeteer from 'puppeteer'
import { PAGES, SITE } from './site-pages.mjs'

const ROOT = process.cwd()
const DIST = resolve(ROOT, 'dist')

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
  const urls = PAGES.map(
    (page) =>
      `  <url>\n    <loc>${SITE}${page.path}</loc>${lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : ''}\n  </url>`,
  ).join('\n')
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`
  await writeFile(join(DIST, 'sitemap-pages.xml'), xml, 'utf8')
  console.log(`[prerender] sitemap-pages.xml 写入 dist/（${PAGES.length} 个 URL，lastmod=${lastmod || '省略'}）`)
}

const server = await startServer()
const { port } = server.address()
console.log(`[prerender] 本地预览 http://127.0.0.1:${port}/`)

const browser = await puppeteer.launch({
  args: ['--no-sandbox', '--disable-setuid-sandbox'],
})

const failures = []

try {
  for (const route of PAGES) {
    const page = await browser.newPage()
    await page.setViewport({ width: 1280, height: 900 })

    const pageErrors = []
    page.on('pageerror', (err) => pageErrors.push(err.message))

    const url = `http://127.0.0.1:${port}${route.path}`
    try {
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
        // 把仍在动画起始态 (opacity<1 / 位移) 的正文元素强制推到终态，
        // 避免 GSAP 时序波动把 opacity:0 写进静态快照。
        document.querySelectorAll('main *').forEach((el) => {
          const cs = getComputedStyle(el)
          if (Number(cs.opacity) < 1) {
            el.style.opacity = '1'
            el.style.transform = 'none'
          }
        })
        await sleep(150)
      })

      const html = await page.content()

      if (pageErrors.length > 0) {
        console.warn(`[prerender] ${route.path} 页面运行期报错：`)
        for (const message of pageErrors) console.warn(`  - ${message}`)
      }

      // 自检：正文没进 HTML 就说明预渲染没成功，构建必须失败而不是悄悄产出空壳。
      const missing = route.mustContain.filter((text) => !html.includes(text))
      if (missing.length > 0) {
        failures.push(`${route.path} 缺少预期文本：${missing.join('、')}`)
      }

      const outFile = join(DIST, route.out)
      await mkdir(dirname(outFile), { recursive: true })
      await writeFile(outFile, html, 'utf8')
      console.log(`[prerender] ${route.path} → dist/${route.out} ${(html.length / 1024).toFixed(1)} KB`)
    } catch (err) {
      failures.push(`${route.path} 预渲染失败：${err instanceof Error ? err.message : String(err)}`)
    } finally {
      await page.close()
    }
  }
} finally {
  await browser.close()
  server.close()
}

if (failures.length > 0) {
  console.error('[prerender] 失败：')
  for (const failure of failures) console.error(`  - ${failure}`)
  process.exit(1)
}

await writeSitemapPages()
console.log(`[prerender] 完成：${PAGES.length} 个页面`)
