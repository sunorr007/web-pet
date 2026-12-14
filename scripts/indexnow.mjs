/**
 * IndexNow 提交。
 *
 * 在站点根放 <key>.txt（内容是 key），再 POST URL 列表，Bing / Yandex /
 * Seznam / Naver 共享这份提交。Google 不参与，它靠 sitemap 与 Search Console。
 *
 * www 站只有一页，sitemap-pages.xml 由 scripts/prerender.mjs 在构建时生成，
 * 所以这里读的是构建产物而不是 public/。
 *
 *   node scripts/indexnow.mjs [--dry-run]
 */
import { existsSync, readFileSync } from 'node:fs';

const ENDPOINT = 'https://api.indexnow.org/indexnow';
const HOST = 'www.fenghongtech.cn';
const ORIGIN = `https://${HOST}`;
/** 换 key 时三处一起改：这里、public/<key>.txt 的文件名与内容 */
const KEY = 'c4a9e71f3b20d68a5f1c9e4d7b2a0863';
const SITEMAP = 'dist/sitemap-pages.xml';

if (!existsSync(SITEMAP)) {
  console.error(`[indexnow] 找不到 ${SITEMAP}，先跑 npm run build:deploy`);
  process.exit(1);
}

const urlList = [...readFileSync(SITEMAP, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((m) => m[1].trim())
  .filter((u) => !u.endsWith('.xml'));

if (urlList.length === 0) urlList.push(`${ORIGIN}/`);

console.log(`[indexnow] host=${HOST} urls=${urlList.length}`);
for (const u of urlList) console.log(`  ${u}`);

if (process.argv.includes('--dry-run')) {
  console.log('[indexnow] --dry-run，未发送');
  process.exit(0);
}

const keyLocation = `${ORIGIN}/${KEY}.txt`;

try {
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation, urlList }),
    signal: AbortSignal.timeout(30_000),
  });
  const text = await res.text();
  console.log(`[indexnow] HTTP ${res.status} ${text.slice(0, 300)}`);
  // 200 = 已接受，202 = 已接受但 key 待校验，两者都算成功
  if (res.status !== 200 && res.status !== 202) process.exit(1);
} catch (err) {
  console.error(`[indexnow] 提交失败：${err instanceof Error ? err.message : String(err)}`);
  process.exit(1);
}
