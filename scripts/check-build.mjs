#!/usr/bin/env node
/**
 * 构建时 SEO 自检（Vite + React 多页 + 预渲染产物）。
 *
 * 跑在 `npm run build:deploy` 的 prerender 之后：检查的是真正会被爬虫读到的
 * dist/<route>/index.html，而不是源码里的空壳 HTML。
 *
 *   node scripts/check-build.mjs
 */
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { PAGES, SITE } from './site-pages.mjs';

const problems = [];
const fail = (message) => problems.push(message);

const robotsContents = (text) =>
  [...text.matchAll(/<meta\b[^>]*>/gi)]
    .map((m) => m[0])
    .filter((tag) => /\bname\s*=\s*["']robots["']/i.test(tag))
    .map((tag) => /\bcontent\s*=\s*["']([^"']*)["']/i.exec(tag)?.[1] ?? '');
const robotsTokens = (content) =>
  content
    .toLowerCase()
    .split(',')
    .map((token) => token.trim())
    .filter(Boolean);

if (!existsSync('dist/index.html')) {
  console.error('[check-build] 缺少 dist/index.html，先跑 npm run build:deploy');
  process.exit(1);
}

const seenTitles = new Map();
const seenDescriptions = new Map();

for (const page of PAGES) {
  const file = join('dist', page.out);
  const label = page.path;

  if (!existsSync(file)) {
    fail(`${label}: 缺少 ${file}`);
    continue;
  }

  const html = readFileSync(file, 'utf8');
  const expectedUrl = `${SITE}${page.path}`;

  /* ── head ─────────────────────────────────────────────────── */
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (canonical !== expectedUrl) fail(`${label}: canonical 应为 ${expectedUrl}，实际 ${canonical ?? '(缺失)'}`);

  const robotsMetas = robotsContents(html);
  if (robotsMetas.length !== 1) {
    fail(`${label}: robots meta 数量为 ${robotsMetas.length}，应为 1`);
  } else {
    const tokens = robotsTokens(robotsMetas[0]);
    if (!tokens.includes('index') || tokens.includes('noindex') || !tokens.includes('max-image-preview:large')) {
      fail(`${label}: robots meta 不完整（${robotsMetas[0]}）`);
    }
  }

  const title = html.match(/<title>([^<]*)<\/title>/)?.[1]?.trim() ?? '';
  if (title.length < 10 || title.length > 70) fail(`${label}: title 长度 ${title.length}`);
  if (seenTitles.has(title)) fail(`${label}: title 与 ${seenTitles.get(title)} 重复`);
  seenTitles.set(title, label);

  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '';
  if (desc.length < 40) fail(`${label}: description 过短（${desc.length}）`);
  if (seenDescriptions.has(desc)) fail(`${label}: description 与 ${seenDescriptions.get(desc)} 重复`);
  seenDescriptions.set(desc, label);

  const keywords = html.match(/<meta name="keywords" content="([^"]+)"/)?.[1] ?? '';
  if (!keywords.trim()) fail(`${label}: 缺少 meta keywords`);

  const dateUpdate = html.match(/<meta name="dateUpdate" content="([^"]*)"/)?.[1] ?? '';
  if (!/^\d{4}-\d{2}-\d{2}(?:[ T]\d{2}:\d{2}:\d{2})?$/.test(dateUpdate)) {
    fail(`${label}: dateUpdate 缺失或格式不正确：${dateUpdate || '(缺失)'}`);
  }

  for (const key of ['og:title', 'og:description', 'og:image', 'og:image:width', 'og:image:height', 'og:url']) {
    if (!html.includes(`property="${key}"`)) fail(`${label}: 缺少 ${key}`);
  }
  const ogUrl = html.match(/<meta property="og:url" content="([^"]+)"/)?.[1];
  if (ogUrl !== expectedUrl) fail(`${label}: og:url 应为 ${expectedUrl}，实际 ${ogUrl ?? '(缺失)'}`);
  if (!html.includes('name="twitter:card"')) fail(`${label}: 缺少 twitter:card`);

  const h1s = html.match(/<h1\b/g)?.length ?? 0;
  if (h1s !== 1) fail(`${label}: h1 数量为 ${h1s}，应为 1`);
  if (!html.includes('<main>')) fail(`${label}: 缺少 <main> 地标`);

  /* ── 预渲染正文 ────────────────────────────────────────────── */
  for (const text of page.mustContain) {
    if (!html.includes(text)) fail(`${label}: 预渲染正文缺少「${text}」`);
  }

  /* ── 可见性 / 图片 / 内链 ─────────────────────────────────── */
  const mainBlock = html.match(/<main[\s\S]*<\/main>/)?.[0] ?? '';
  if (/opacity:\s*0(?![.\d])/.test(mainBlock)) {
    fail(`${label}: <main> 中存在 opacity:0 的正文（预渲染快照未到终态）`);
  }
  if (/id="flow-panel-help"[^>]*class="[^"]*hidden|class="[^"]*hidden[^"]*"[^>]*id="flow-panel-help"/.test(html)) {
    fail(`${label}: 需求方流程面板默认被隐藏（HowTo 对应的步骤不可见）`);
  }
  for (const tag of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\balt=/.test(tag[0])) fail(`${label}: 存在缺少 alt 的图片`);
  }
  for (const match of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
    let href = match[1];
    if (href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) continue;
    if (href.startsWith(SITE)) href = href.slice(SITE.length) || '/';
    else if (href.startsWith('http') || href.startsWith('//')) continue;
    if (!href.startsWith('/')) continue;
    const clean = href.split('#')[0].split('?')[0];
    if (!clean || clean === '/') continue;
    const candidate = join('dist', clean.replace(/^\/+/, ''), clean.endsWith('/') ? 'index.html' : '');
    const alt = clean.endsWith('/') ? candidate : join('dist', clean.replace(/^\/+/, ''), 'index.html');
    if (!existsSync(candidate) && !existsSync(alt)) {
      // 允许 /download/latest 之类的 Worker 路由
      if (!clean.startsWith('/download/')) fail(`${label}: 站内链接指向不存在的页面 ${href}`);
    }
  }

  /* ── JSON-LD ───────────────────────────────────────────────── */
  const blocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
  if (blocks.length === 0) fail(`${label}: 没有 JSON-LD`);
  const types = new Set();
  const visibleHtml = html.replace(/<script[\s\S]*?<\/script>/g, '');
  for (const block of blocks) {
    try {
      const parsed = JSON.parse(block[1]);
      for (const node of parsed['@graph'] ?? [parsed]) {
        types.add(node['@type']);
        if (node['@type'] === 'FAQPage') {
          for (const question of node.mainEntity ?? []) {
            const name = question?.name ?? '';
            if (!name) fail(`${label}: FAQPage 存在问题名称为空的条目`);
            else if (!visibleHtml.includes(name)) fail(`${label}: FAQPage 问题未出现在可见正文：「${name}」`);
            const answer = question?.acceptedAnswer?.text ?? '';
            if (answer && !visibleHtml.includes(answer)) {
              fail(`${label}: FAQPage 答案未出现在可见正文：「${name}」`);
            }
          }
        }
        if (node['@type'] === 'HowTo') {
          for (const step of node.step ?? []) {
            const stepName = step?.name ?? '';
            if (stepName && !visibleHtml.includes(stepName)) {
              fail(`${label}: HowTo 步骤未出现在可见正文：「${stepName}」`);
            }
          }
        }
      }
    } catch {
      fail(`${label}: JSON-LD 无法解析`);
    }
  }
  const requiredTypes =
    page.path === '/'
      ? ['Organization', 'WebSite', 'WebPage', 'Service', 'HowTo', 'FAQPage']
      : page.path === '/about/'
        ? ['Organization', 'WebSite', 'WebPage', 'ItemList', 'BreadcrumbList']
        : ['Organization', 'WebSite', 'WebPage', 'Service', 'BreadcrumbList', 'FAQPage'];
  for (const type of requiredTypes) {
    if (!types.has(type)) fail(`${label}: JSON-LD 缺少 ${type}`);
  }
}

/* ── 页脚产品矩阵 ───────────────────────────────────────────── */
const SIBLING_URLS = [
  'https://clicktap.fenghongtech.cn/zh/',
  'https://cleardeck.fenghongtech.cn/zh/',
  'https://familygm.fenghongtech.cn/',
  'https://wakeloop.fenghongtech.cn/zh/',
  'https://lannear.fenghongtech.cn/zh/',
];
for (const page of PAGES) {
  const file = join('dist', page.out);
  if (!existsSync(file)) continue;
  const html = readFileSync(file, 'utf8');
  const marker = html.indexOf('aria-labelledby="footer-products"');
  if (marker === -1) {
    fail(`${page.path}: 页脚缺少产品矩阵区块`);
    continue;
  }
  const start = html.lastIndexOf('<section', marker);
  const end = html.indexOf('</section>', marker);
  if (start === -1 || end === -1) {
    fail(`${page.path}: 页脚产品矩阵区块不完整`);
    continue;
  }
  const section = html.slice(start, end);
  if (!section.includes('烽鸿科技旗下产品')) fail(`${page.path}: 页脚产品矩阵标题缺失`);
  for (const url of SIBLING_URLS) {
    if (!section.includes(`href="${url}"`)) fail(`${page.path}: 页脚产品矩阵缺少 ${url}`);
  }
  if (section.includes('href="https://www.fenghongtech.cn/"')) {
    fail(`${page.path}: 页脚产品矩阵不应链接本站自身`);
  }
  if (!html.includes('href="/about/"')) {
    fail(`${page.path}: 页脚缺少公司枢纽链接`);
  }
}

/* ── robots / llms / sitemap ────────────────────────────────── */
if (!existsSync('dist/robots.txt')) fail('缺少 dist/robots.txt');
else {
  const text = readFileSync('dist/robots.txt', 'utf8');
  if (!text.includes(`Sitemap: ${SITE}/sitemap.xml`)) fail('robots.txt 的 Sitemap 不正确');
  for (const ua of ['GPTBot', 'ClaudeBot', 'PerplexityBot', 'Baiduspider', 'Bytespider', 'DoubaoBot', 'KimiBot', 'DeepSeekBot', 'ERNIEBot']) {
    if (!new RegExp(`^User-agent: ${ua}$`, 'm').test(text)) fail(`robots.txt 缺少 User-agent: ${ua}`);
  }
  if (!text.includes('Content-Signal:')) fail('robots.txt 缺少 Content-Signal');
}

if (!existsSync('dist/llms.txt')) fail('缺少 dist/llms.txt');
else {
  const text = readFileSync('dist/llms.txt', 'utf8');
  if (!text.startsWith('# ')) fail('llms.txt 第一行必须是 H1');
  if (!text.includes('Base URL: ')) fail('llms.txt 缺少 Base URL');
  for (const page of PAGES) {
    if (!text.includes(`${SITE}${page.path}`)) fail(`llms.txt 缺少页面链接：${SITE}${page.path}`);
  }
  for (const sibling of [
    'https://clicktap.fenghongtech.cn/zh/',
    'https://clicktap.fenghongtech.cn/en/',
    'https://cleardeck.fenghongtech.cn/zh/',
    'https://cleardeck.fenghongtech.cn/en/',
    'https://familygm.fenghongtech.cn/',
    'https://familygm.fenghongtech.cn/en/',
    'https://wakeloop.fenghongtech.cn/zh/',
    'https://wakeloop.fenghongtech.cn/en/',
    'https://lannear.fenghongtech.cn/zh/',
    'https://lannear.fenghongtech.cn/en/',
    'https://www.fenghongtech.cn/about/',
  ]) {
    if (!text.includes(sibling)) fail(`llms.txt 缺少互链：${sibling}`);
  }
}

if (!existsSync('dist/sitemap-pages.xml')) fail('缺少 dist/sitemap-pages.xml');
else {
  const sitemap = readFileSync('dist/sitemap-pages.xml', 'utf8');
  const locs = [...sitemap.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1]);
  if (new Set(locs).size !== locs.length) fail('sitemap-pages.xml 有重复 URL');
  for (const page of PAGES) {
    const url = `${SITE}${page.path}`;
    if (!locs.includes(url)) fail(`sitemap-pages.xml 缺少 ${url}`);
    if (!existsSync(join('dist', page.out))) fail(`sitemap 条目对应的文件不存在：dist/${page.out}`);
  }
  if (locs.some((loc) => loc.includes('/terms/'))) fail('sitemap-pages.xml 不应收录 noindex 的 /terms/');
}

if (!existsSync('dist/terms/index.html')) {
  fail('缺少服务协议页 /terms/');
} else {
  const terms = readFileSync('dist/terms/index.html', 'utf8');
  const metas = robotsContents(terms);
  if (metas.length !== 1 || !robotsTokens(metas[0]).includes('noindex')) {
    fail('/terms/ 是草案页，必须保持恰好一个 noindex robots meta');
  }
}

if (!existsSync('dist/404.html')) {
  fail('缺少 dist/404.html');
} else {
  const metas = robotsContents(readFileSync('dist/404.html', 'utf8'));
  if (metas.length !== 1 || !robotsTokens(metas[0]).includes('noindex')) {
    fail('404.html 必须且只能有一个 noindex robots meta');
  }
}

/* ── 资源体积 ───────────────────────────────────────────────── */
if (!existsSync('dist/og-cover.png')) fail('缺少 dist/og-cover.png');
else {
  const bytes = statSync('dist/og-cover.png').size;
  if (bytes > 400 * 1024) fail(`og-cover.png 仍有 ${Math.round(bytes / 1024)}KB`);
}
for (const img of ['illust-help.png', 'illust-service.png']) {
  if (!existsSync(`dist/${img}`)) fail(`缺少 dist/${img}`);
  else {
    const bytes = statSync(`dist/${img}`).size;
    if (bytes > 200 * 1024) fail(`${img} 仍有 ${Math.round(bytes / 1024)}KB`);
  }
}

/* ── 结果 ───────────────────────────────────────────────────── */
console.log('── 构建校验 ──────────────────────────────');
console.log(`  页面数：${PAGES.length}（${PAGES.map((p) => p.path).join(', ')}）`);
if (problems.length > 0) {
  console.error(`\n✗ ${problems.length} 项未通过：`);
  for (const p of problems) console.error(`  - ${p}`);
  process.exit(1);
}
console.log('  ✓ 校验通过');
