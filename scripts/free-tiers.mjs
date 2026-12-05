/* free-tier-catalog.json → 두 개의 사본을 만든다.
   1) free-tier-catalog.js      — 브라우저 앱(index.html)이 읽는 window.ACS_FREE_TIERS
   2) functions/api/_freeTiers.js — Pages Function(/api/signup-requests)이 서비스 ID를 검증할 때 쓰는 ESM 모듈

   node scripts/free-tiers.mjs          // 생성
   node scripts/free-tiers.mjs --check  // JSON과 사본이 같은지 확인(다르면 exit 1)
*/
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url)) + '/..';
const jsonPath = join(root, 'free-tier-catalog.json');
const jsPath = join(root, 'free-tier-catalog.js');
const fnPath = join(root, 'functions', 'api', '_freeTiers.js');

const catalog = JSON.parse(readFileSync(jsonPath, 'utf8'));

/* 원본 검증 — 잘못된 항목이 배포까지 가지 않게 여기서 막는다. */
const errors = [];
const cats = new Set((catalog.categories || []).map((c) => c.id));
const ids = new Set();
const DIFF = ['쉬움', '보통', '어려움'];
const TONES = ['free', 'trial', 'limited'];
if (!/^\d+\.\d+\.\d+$/.test(String(catalog.version || ''))) errors.push('version 형식');
if (!/^\d{4}-\d{2}-\d{2}$/.test(String(catalog.updated || ''))) errors.push('updated 형식');
if (!Array.isArray(catalog.services) || !catalog.services.length) errors.push('services 배열이 비었다');
for (const s of catalog.services || []) {
  const at = s.id || '(id 없음)';
  if (!/^[a-z0-9-]+$/.test(String(s.id || ''))) errors.push(at + ': id 형식');
  if (ids.has(s.id)) errors.push(at + ': id 중복');
  ids.add(s.id);
  if (!s.name || !s.en || !s.provider) errors.push(at + ': name/en/provider');
  if (!cats.has(s.cat)) errors.push(at + ': cat ' + s.cat);
  if (!TONES.includes(s.tone)) errors.push(at + ': tone ' + s.tone);
  if (!s.badge || !s.limit || !s.why) errors.push(at + ': badge/limit/why');
  if (!Array.isArray(s.needs) || !s.needs.length) errors.push(at + ': needs');
  if (!DIFF.includes(s.difficulty)) errors.push(at + ': difficulty ' + s.difficulty);
  if (typeof s.card !== 'boolean' || typeof s.phone !== 'boolean') errors.push(at + ': card/phone 불리언');
  if (!/^https:\/\//.test(String(s.url || ''))) errors.push(at + ': url https 아님');
  if (s.docs && !/^https:\/\//.test(String(s.docs))) errors.push(at + ': docs https 아님');
  if (!Array.isArray(s.steps) || s.steps.length < 2) errors.push(at + ': steps 2개 이상');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(s.checked || ''))) errors.push(at + ': checked 날짜');
}
if (errors.length) {
  console.error('free-tier-catalog.json 검증 실패:\n - ' + errors.join('\n - '));
  process.exit(1);
}

const banner = '/* 자동 생성 파일 — 원본은 free-tier-catalog.json 입니다. 직접 고치지 마세요. */\n';
const browserJs = banner + 'window.ACS_FREE_TIERS = ' + JSON.stringify(catalog, null, 2) + ';\n';
const fnJs = banner +
  'export const FREE_TIER_CATALOG = ' + JSON.stringify(catalog, null, 2) + ';\n\n' +
  'export const FREE_TIER_SERVICE_IDS = FREE_TIER_CATALOG.services.map((s) => s.id);\n' +
  'export const FREE_TIER_BY_ID = new Map(FREE_TIER_CATALOG.services.map((s) => [s.id, s]));\n' +
  'export function freeTierService(id) { return FREE_TIER_BY_ID.get(String(id || "")) || null; }\n';

const checkOnly = process.argv.indexOf('--check') >= 0;
if (checkOnly) {
  let a = '';
  let b = '';
  try { a = readFileSync(jsPath, 'utf8'); } catch (e) { a = ''; }
  try { b = readFileSync(fnPath, 'utf8'); } catch (e) { b = ''; }
  if (a !== browserJs || b !== fnJs) {
    console.error('free-tier 사본이 원본과 다릅니다. node scripts/free-tiers.mjs 로 다시 생성하세요.');
    process.exit(1);
  }
  console.log('free-tier in sync:', catalog.services.length, 'services');
} else {
  writeFileSync(jsPath, browserJs);
  writeFileSync(fnPath, fnJs);
  console.log('free-tier copies written:', catalog.services.length, 'services');
}
