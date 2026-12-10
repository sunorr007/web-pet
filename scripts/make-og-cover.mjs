/**
 * 生成 Open Graph / Twitter 分享图（1200×630）。
 *
 * 为什么不直接用 logo.png：它现在是 4.5 MB，用作 og:image 会让大部分平台的
 * 抓取超时，预览卡片直接空白。这里用无头浏览器把一张设计好的卡片截成小图，
 * 顺便把品牌名与标语印上去 —— 分享出去比一个孤立图标更可读。
 *
 * 产物：public/og-cover.png。改了 logo 或文案后重跑 `npm run og:cover` 即可。
 */
import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import puppeteer from 'puppeteer'

const ROOT = process.cwd()
const logoBase64 = (await readFile(join(ROOT, 'public', 'logo.png'))).toString('base64')

const html = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<style>
  html, body { margin: 0; width: 1200px; height: 630px; }
  body {
    display: flex; align-items: center; justify-content: center; gap: 56px;
    background:
      radial-gradient(circle at 18% 20%, #FFE6D2 0%, rgba(255,230,210,0) 55%),
      radial-gradient(circle at 88% 82%, #FFEAD9 0%, rgba(255,234,217,0) 50%),
      #FFF9F0;
    font-family: 'Microsoft YaHei', 'PingFang SC', 'Noto Sans SC', system-ui, sans-serif;
    box-sizing: border-box; padding: 0 72px;
  }
  .logo {
    width: 300px; height: 300px; border-radius: 64px; overflow: hidden; flex: 0 0 auto;
    background: #fff; box-shadow: 0 24px 64px rgba(43,30,22,0.14);
    display: flex; align-items: center; justify-content: center;
  }
  .logo img { width: 100%; height: 100%; object-fit: contain; }
  .text { display: flex; flex-direction: column; }
  .brand { font-size: 76px; font-weight: 800; color: #2B1E16; letter-spacing: -0.02em; line-height: 1.1; }
  .tagline { margin-top: 18px; font-size: 34px; font-weight: 600; color: #FF7A45; letter-spacing: 0.02em; }
  .desc { margin-top: 16px; font-size: 22px; color: rgba(43,30,22,0.62); line-height: 1.5; max-width: 560px; }
  .url { margin-top: 30px; font-size: 20px; color: rgba(43,30,22,0.45); letter-spacing: 0.06em; }
</style>
</head>
<body>
  <div class="logo"><img src="data:image/png;base64,${logoBase64}" alt="" /></div>
  <div class="text">
    <div class="brand">伴宠居</div>
    <div class="tagline">有爱有闲，共护萌宠</div>
    <div class="desc">同城宠物互助平台 · 宠物寄养 · 上门喂养 · 上门遛狗</div>
    <div class="url">www.fenghongtech.cn</div>
  </div>
</body>
</html>`

const browser = await puppeteer.launch({ args: ['--no-sandbox', '--disable-setuid-sandbox'] })
try {
  const page = await browser.newPage()
  await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 })
  await page.setContent(html, { waitUntil: 'networkidle0' })
  const shot = await page.screenshot({ type: 'png' })
  const out = join(ROOT, 'public', 'og-cover.png')
  await writeFile(out, shot)
  console.log(`[og] ${out} 写入完成，${(shot.length / 1024).toFixed(0)} KB`)
} finally {
  await browser.close()
}
