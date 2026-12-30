#!/usr/bin/env node
/**
 * 生成 dist/sitemap-pages.xml。
 *
 * 单独放在这里，让 `npm run build`（vite build）也能产出有效的 sitemap 子图；
 * prerender 仍会再生成一次同样的内容。lastmod 取最近一次提交日期。
 */
import { execFileSync } from 'node:child_process'
import { mkdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { PAGES, SITE } from './site-pages.mjs'

const ROOT = process.cwd()
const DIST = resolve(ROOT, 'dist')

function lastCommitDate() {
  try {
    return execFileSync('git', ['log', '-1', '--format=%cs'], { cwd: ROOT, encoding: 'utf8' }).trim()
  } catch {
    return ''
  }
}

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
await mkdir(DIST, { recursive: true })
await writeFile(resolve(DIST, 'sitemap-pages.xml'), xml, 'utf8')
console.log(`[gen-sitemap] sitemap-pages.xml（${PAGES.length} 个 URL，lastmod=${lastmod || '省略'}）`)
