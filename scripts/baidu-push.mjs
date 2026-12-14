/**
 * 百度普通收录主动推送（www 主站）。
 *
 * token 是凭据：写进 .secrets.local 的 BAIDU_PUSH_TOKEN，或同名环境变量。
 * 每日配额很小，默认只推还没推过的前 N 条，已推记录在系统临时目录。
 *
 * 前置条件：站长平台里 https://www.fenghongtech.cn 已完成站点验证。
 *
 *   node scripts/baidu-push.mjs [--limit 10] [--all] [--dry-run]
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const ENDPOINT = 'http://data.zz.baidu.com/urls';
const SITE = 'https://www.fenghongtech.cn';
const STATE_FILE = join(tmpdir(), 'fenghong-www-baidu-pushed.json');

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const pushAll = args.includes('--all');
const limitArg = args.includes('--limit') ? Number(args[args.indexOf('--limit') + 1]) : 10;
const limit = Number.isFinite(limitArg) && limitArg > 0 ? limitArg : 10;

function secret(key) {
  if (process.env[key]) return process.env[key].trim();
  if (!existsSync('.secrets.local')) return '';
  const line = readFileSync('.secrets.local', 'utf8')
    .split(/\r?\n/)
    .find((l) => l.startsWith(`${key}=`));
  return line ? line.slice(key.length + 1).trim().replace(/^["']|["']$/g, '') : '';
}

const token = secret('BAIDU_PUSH_TOKEN');
if (!token && !dryRun) {
  console.error(
    '[baidu] 缺少 BAIDU_PUSH_TOKEN。到站长平台 → www.fenghongtech.cn → 普通收录 → API 提交 ' +
      '取准入密钥，写进 .secrets.local（不要提交）。',
  );
  process.exit(1);
}

if (!existsSync('dist/sitemap-pages.xml')) {
  console.error('[baidu] 找不到 dist/sitemap-pages.xml，先跑 npm run build:deploy');
  process.exit(1);
}

const allUrls = [...readFileSync('dist/sitemap-pages.xml', 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((m) => m[1].trim())
  .filter((u) => !u.endsWith('.xml'));

function loadPushed() {
  try {
    return new Set(JSON.parse(readFileSync(STATE_FILE, 'utf8')));
  } catch {
    return new Set();
  }
}

const pushed = loadPushed();
const pending = allUrls.filter((u) => !pushed.has(u));
const batch = pushAll ? pending : pending.slice(0, limit);

console.log(`[baidu] site=${SITE} 总 ${allUrls.length} 条，已推 ${pushed.size} 条，本次推 ${batch.length} 条`);
for (const u of batch) console.log(`  ${u}`);

if (dryRun) {
  console.log('[baidu] --dry-run，未发送');
  process.exit(0);
}
if (batch.length === 0) {
  console.log('[baidu] 没有待推送的 URL');
  process.exit(0);
}

const res = await fetch(`${ENDPOINT}?site=${encodeURIComponent(SITE)}&token=${encodeURIComponent(token)}`, {
  method: 'POST',
  headers: { 'Content-Type': 'text/plain' },
  body: batch.join('\n'),
  signal: AbortSignal.timeout(30_000),
});

const text = await res.text();
let json;
try {
  json = JSON.parse(text);
} catch {
  console.error(`[baidu] 返回不是 JSON（HTTP ${res.status}）：${text.slice(0, 300)}`);
  process.exit(1);
}

if (json.error) {
  console.error(`[baidu] 拒绝：${json.error} ${json.message ?? ''}`);
  process.exit(1);
}

const rejected = new Set([...(json.not_same_site ?? []), ...(json.not_valid ?? [])]);
for (const u of batch) if (!rejected.has(u)) pushed.add(u);
writeFileSync(STATE_FILE, JSON.stringify([...pushed], null, 2), 'utf8');

console.log(
  `[baidu] 成功 ${json.success ?? 0} 条，当日剩余 ${json.remain ?? '未知'} 条，` +
    `已推总量 ${pushed.size}/${allUrls.length}`,
);
if (rejected.size > 0) console.warn(`[baidu] 被拒 ${rejected.size} 条（不计入已推，可明天重试）`);
if (json.message) console.warn(`[baidu] message: ${json.message}`);
