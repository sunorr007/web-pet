#!/usr/bin/env node
/**
 * sitemap 协议校验（postbuild）。
 *
 * XML 能解析 ≠ 协议正确。真实踩过的坑：一个站的 sitemap index 里写了
 * 别的子域，而那个地址本身又是 index —— sitemaps.org 要求索引只引用同站
 * sitemap，索引套索引也不在协议支持范围内；但任何 XML 解析器都是绿的。
 *
 * 检查项：
 *   1. dist/sitemap.xml 存在，根节点是 <sitemapindex>
 *   2. 索引每个 loc 与本站同主机（sitemaps.org: 一个 sitemap 只能一个主机）
 *   3. 索引只引用 sitemap 文件，不引用另一个 index（协议不支持索引套索引）
 *   4. 子 sitemap 是 <urlset>：条目同主机、https、无重复、≤50000 条、≤50MB
 *   5. robots.txt 恰好一条 Sitemap，且指向本站 /sitemap.xml
 *   6. 若存在 sitemap-index.xml（Astro 插件产物），必须与 sitemap.xml 字节一致
 *
 * host 来源：优先 --host=，否则读仓库根的 site.config.mjs。
 *
 *   node scripts/check-sitemap.mjs
 *   node scripts/check-sitemap.mjs --host=www.fenghongtech.cn
 */
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const DIST = 'dist';
const MAX_URLS = 50_000;
const MAX_BYTES = 50 * 1024 * 1024;
const errors = [];

async function resolveHost() {
  const arg = process.argv.find((a) => a.startsWith('--host='));
  if (arg) {
    return arg
      .slice('--host='.length)
      .trim()
      .replace(/^https?:\/\//, '')
      .replace(/\/+$/, '');
  }
  const file = resolve('site.config.mjs');
  if (existsSync(file)) {
    const mod = await import(pathToFileURL(file).href);
    if (mod.SITE && typeof mod.resolveSite === 'function') {
      return new URL(mod.resolveSite(mod.SITE).origin).host;
    }
  }
  return null;
}

const read = (name) => readFileSync(join(DIST, name), 'utf8');
const locsOf = (xml) => [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1]);
const rootOf = (xml) =>
  xml
    .replace(/^\uFEFF/, '')
    .replace(/^<\?xml[\s\S]*?\?>/, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .trim()
    .match(/^<([\w:-]+)/)?.[1] ?? '';

const host = await resolveHost();
if (!host) {
  console.error('[check-sitemap] 找不到主机名：传 --host=，或在仓库根放 site.config.mjs');
  process.exit(1);
}
const origin = `https://${host}`;

if (!existsSync(join(DIST, 'sitemap.xml'))) {
  console.error('[check-sitemap] 缺少 dist/sitemap.xml（postbuild 拷贝没跑？）');
  process.exit(1);
}

const indexXml = read('sitemap.xml');
const indexRoot = rootOf(indexXml);
if (indexRoot !== 'sitemapindex') {
  errors.push(`sitemap.xml 根节点是 <${indexRoot || '空'}>，应为 <sitemapindex>`);
}

const childLocs = locsOf(indexXml);
if (childLocs.length === 0) errors.push('sitemap.xml 里没有任何 <loc>');

const seen = new Set();
for (const loc of childLocs) {
  let url;
  try {
    url = new URL(loc);
  } catch {
    errors.push(`无效 URL：${loc}`);
    continue;
  }
  if (url.protocol !== 'https:') errors.push(`${loc} 不是 https`);
  if (url.host !== host) errors.push(`${loc} 不属于本站 ${host}（索引只能引用同主机 sitemap）`);
  if (seen.has(loc)) errors.push(`${loc} 在索引里重复出现`);
  seen.add(loc);

  const pathname = decodeURIComponent(url.pathname);
  if (!pathname.endsWith('.xml')) {
    errors.push(`${loc} 不是 .xml 文件`);
    continue;
  }

  const file = join(DIST, pathname.replace(/^\/+/, ''));
  if (!existsSync(file)) {
    errors.push(`索引引用的 ${loc} 在 dist/ 里不存在`);
    continue;
  }

  const bytes = statSync(file).size;
  if (bytes > MAX_BYTES) {
    errors.push(`${loc} 有 ${(bytes / 1024 / 1024).toFixed(1)}MB，超过 50MB 上限`);
  }

  const xml = readFileSync(file, 'utf8');
  const root = rootOf(xml);
  if (root === 'sitemapindex') {
    errors.push(`${loc} 本身是 sitemapindex —— 索引套索引不在协议支持范围内`);
    continue;
  }
  if (root !== 'urlset') {
    errors.push(`${loc} 根节点是 <${root || '空'}>，应为 <urlset>`);
    continue;
  }

  const locs = locsOf(xml);
  if (locs.length > MAX_URLS) {
    errors.push(`${loc} 有 ${locs.length} 条 URL，超过 50000 上限`);
  }
  const lastmods = [...xml.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map((m) => m[1].trim());
  if (lastmods.length < locs.length) errors.push(`${loc} 有 ${locs.length} 条 URL，但只有 ${lastmods.length} 条 lastmod`);
  for (const value of lastmods) {
    if (!/^\d{4}-\d{2}-\d{2}(?:[T ]\d{2}:\d{2}:\d{2}Z?)?$/.test(value)) {
      errors.push(`${loc} 的 lastmod 格式不合法：${value}`);
    }
  }
  const children = new Set();
  for (const child of locs) {
    let childUrl;
    try {
      childUrl = new URL(child);
    } catch {
      errors.push(`${loc} 里有无效 URL：${child}`);
      continue;
    }
    if (childUrl.protocol !== 'https:') errors.push(`${child} 不是 https`);
    if (childUrl.host !== host) errors.push(`${child} 不属于本站 ${host}`);
    if (children.has(child)) errors.push(`${child} 在同一份 sitemap 里重复`);
    children.add(child);
  }
}

// robots：只允许一条 Sitemap，且必须指向本站 /sitemap.xml
if (!existsSync(join(DIST, 'robots.txt'))) {
  errors.push('缺少 dist/robots.txt');
} else {
  const declared = [...readFileSync(join(DIST, 'robots.txt'), 'utf8').matchAll(/^Sitemap:\s*(\S+)\s*$/gim)].map(
    (m) => m[1],
  );
  if (declared.length !== 1) {
    errors.push(`robots.txt 有 ${declared.length} 条 Sitemap，应恰好 1 条`);
  } else if (declared[0] !== `${origin}/sitemap.xml`) {
    errors.push(`robots.txt 指向 ${declared[0]}，应为 ${origin}/sitemap.xml`);
  }
}

// Astro 的 sitemap-index.xml 是插件产物；别名必须与它字节一致，否则两处会漂
if (existsSync(join(DIST, 'sitemap-index.xml'))) {
  const index = readFileSync(join(DIST, 'sitemap-index.xml'));
  const alias = readFileSync(join(DIST, 'sitemap.xml'));
  if (Buffer.compare(index, alias) !== 0) {
    errors.push('sitemap.xml 与 sitemap-index.xml 内容不一致');
  }
}

if (errors.length > 0) {
  console.error('[check-sitemap] ✗ 校验失败：');
  for (const message of errors) console.error(`  - ${message}`);
  process.exit(1);
}

console.log(`[check-sitemap] ✓ ${host}：${childLocs.length} 个子 sitemap，同主机、无嵌套`);
