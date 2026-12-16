#!/usr/bin/env node
/**
 * 构建时 SEO 自检（Vite + React 单页 + 预渲染产物）。
 *
 * 跑在 `npm run build:deploy` 的 prerender 之后：检查的是真正会被爬虫读到的
 * dist/index.html，而不是源码里的空壳 index.html。
 *
 *   node scripts/check-build.mjs
 */
import { existsSync, readFileSync, statSync } from 'node:fs';

const SITE = 'https://www.fenghongtech.cn';
const INDEX = 'dist/index.html';
const problems = [];
const fail = (message) => problems.push(message);

if (!existsSync(INDEX)) {
  console.error('[check-build] 缺少 dist/index.html，先跑 npm run build:deploy');
  process.exit(1);
}

const html = readFileSync(INDEX, 'utf8');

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

/* ── head ───────────────────────────────────────────────────── */
const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
if (canonical !== `${SITE}/`) fail(`canonical 不正确：${canonical ?? '(缺失)'}`);

const robotsMetas = robotsContents(html);
if (robotsMetas.length !== 1) {
  fail(`robots meta 数量为 ${robotsMetas.length}，应为 1`);
} else {
  const tokens = robotsTokens(robotsMetas[0]);
  if (!tokens.includes('index') || tokens.includes('noindex') || !tokens.includes('max-image-preview:large')) {
    fail(`robots meta 不完整：${robotsMetas[0]}`);
  }
}

const title = html.match(/<title>([^<]*)<\/title>/)?.[1]?.trim() ?? '';
if (title.length < 10 || title.length > 70) fail(`title 长度 ${title.length}`);

const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '';
if (desc.length < 40) fail(`description 过短（${desc.length}）`);

const dateUpdate = html.match(/<meta name="dateUpdate" content="([^"]*)"/)?.[1] ?? '';
if (!/^\d{4}-\d{2}-\d{2}(?:[ T]\d{2}:\d{2}:\d{2})?$/.test(dateUpdate)) {
  fail(`dateUpdate 缺失或格式不正确：${dateUpdate || '(缺失)'}`);
}

for (const key of ['og:title', 'og:description', 'og:image', 'og:image:width', 'og:image:height', 'og:url']) {
  if (!html.includes(`property="${key}"`)) fail(`缺少 ${key}`);
}
if (!html.includes('name="twitter:card"')) fail('缺少 twitter:card');

const h1s = html.match(/<h1\b/g)?.length ?? 0;
if (h1s !== 1) fail(`h1 数量为 ${h1s}，应为 1`);
if (!html.includes('<main>')) fail('缺少 <main> 地标');

/* ── 预渲染正文 ─────────────────────────────────────────────── */
// 这几段是被 Tab 隐藏的面板，必须出现在 HTML 里，否则又退回「只剩三分之一正文」
for (const text of ['有爱有闲，共护萌宠', '我是需求方', '免费入驻，不交任何入驻费用', '有爱社区，温暖互助还能赚零花钱']) {
  if (!html.includes(text)) fail(`预渲染正文缺少「${text}」`);
}

/* ── JSON-LD ────────────────────────────────────────────────── */
const blocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
if (blocks.length === 0) fail('没有 JSON-LD');
const types = new Set();
for (const block of blocks) {
  try {
    const parsed = JSON.parse(block[1]);
    for (const node of parsed['@graph'] ?? [parsed]) types.add(node['@type']);
  } catch {
    fail('JSON-LD 无法解析');
  }
}
for (const type of ['Organization', 'WebSite', 'Service', 'HowTo', 'FAQPage']) {
  if (!types.has(type)) fail(`JSON-LD 缺少 ${type}`);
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
}

if (!existsSync('dist/sitemap-pages.xml')) fail('缺少 dist/sitemap-pages.xml');
else {
  const sitemap = readFileSync('dist/sitemap-pages.xml', 'utf8');
  const locs = [...sitemap.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1]);
  if (!locs.includes(`${SITE}/`)) fail('sitemap-pages.xml 缺少首页');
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
console.log(`  dist/index.html ${(html.length / 1024).toFixed(1)} KB，JSON-LD 类型 ${[...types].join(' / ')}`);
if (problems.length > 0) {
  console.error(`\n✗ ${problems.length} 项未通过：`);
  for (const p of problems) console.error(`  - ${p}`);
  process.exit(1);
}
console.log('  ✓ 校验通过');
