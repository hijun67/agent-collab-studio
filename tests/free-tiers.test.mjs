/* Agent Collab Studio v3.11.0 — 🎁 무료 한도 AI 추천 · 가입 신청 검증 (의존성 없음)
 *
 *   실행: node --test tests/
 *
 *  검증 범위
 *   1) free-tier-catalog.json 구조 — 서비스 ID·분류·필수 필드·무료 한도·공식 링크
 *   1-1) 12-12 추가(packet.ai Token Factory·ScaleDown)와 OpenRouter 무료 목록 정정(11종·12-12)
 *   2) free-tier-catalog.json → free-tier-catalog.js / functions/api/_freeTiers.js 사본 동기화
 *   3) /api/signup-requests — 접수·중복 방지·내 목록·요약·취소·삭제·권한·KV 미연결
 *   4) 화면 — 헤더 메뉴·드로어·신청 버튼·신청 현황·API 연결이 실제로 붙어 있다
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

import { onRequest } from "../functions/api/signup-requests.js";

const root = dirname(fileURLToPath(import.meta.url)) + "/..";
const catalog = JSON.parse(readFileSync(join(root, "free-tier-catalog.json"), "utf8"));
const html = readFileSync(join(root, "index.html"), "utf8");
const css = readFileSync(join(root, "app.css"), "utf8");
const app = readFileSync(join(root, "app.js"), "utf8");
const health = readFileSync(join(root, "functions/api/health.js"), "utf8");
const fnSource = readFileSync(join(root, "functions/api/signup-requests.js"), "utf8");
const byId = Object.fromEntries(catalog.services.map((s) => [s.id, s]));
const VISITOR = "test-visitor-0001";
const VISITOR_HEADERS = { "x-acs-visitor": VISITOR, "content-type": "application/json" };

function fakeKv() {
  const map = new Map();
  return {
    _map: map,
    async get(key) { return map.has(key) ? map.get(key).value : null; },
    async put(key, value, opts) { map.set(key, { value, metadata: (opts && opts.metadata) || null }); },
    async delete(key) { map.delete(key); },
    async list({ prefix = "", limit = 1000 } = {}) {
      const keys = [...map.entries()]
        .filter(([k]) => k.startsWith(prefix))
        .map(([name, v]) => ({ name, metadata: v.metadata }));
      return { keys: keys.slice(0, limit), list_complete: true };
    },
  };
}

function ctx(request, env) {
  return { request, env: env || {} };
}

function request(method, { body, visitor = VISITOR, query = "", headers = {} } = {}) {
  const h = { ...headers };
  if (visitor) h["x-acs-visitor"] = visitor;
  if (body) h["content-type"] = "application/json";
  return new Request("https://agent-collab-studio.pages.dev/api/signup-requests" + query, {
    method,
    headers: h,
    body: body ? JSON.stringify(body) : undefined,
  });
}

async function read(res) {
  return JSON.parse(await res.text());
}

test("무료 한도 카탈로그 — v1.7.0 · 2026-12-12 · 30곳(API 17 · 앱 13)", () => {
  assert.equal(catalog.version, "1.7.0");
  assert.equal(catalog.updated, "2026-12-12");
  assert.equal(catalog.services.length, 30);
  assert.deepEqual(catalog.categories.map((c) => c.id), ["api", "app"]);
  const count = (cat) => catalog.services.filter((s) => s.cat === cat).length;
  assert.equal(count("api"), 17);
  assert.equal(count("app"), 13);
  for (const id of ["gemini-api", "groq", "openrouter", "cloudflare-workers-ai", "vercel-ai-gateway", "cerebras", "zai-glm", "cohere", "nvidia-nim", "alibaba-qwen", "nous-portal", "fortytwo", "dl-new", "subq", "requesty", "packet-ai", "scaledown"]) {
    assert.ok(byId[id], id + " 항목이 없다");
  }
  for (const id of ["gemini-app", "chatgpt", "claude", "perplexity", "kimi", "mistral", "qwen-chat", "ccode", "scoutcode", "muse", "freebuff", "hermes"]) {
    assert.ok(byId[id], id + " 항목이 없다");
  }
});

test("무료 한도 카탈로그 — 12-10 추가(Requesty·Meta Muse·Freebuff·Hermes)와 갱신(OpenRouter·Vercel)", () => {
  const rq = byId.requesty;
  assert.equal(rq.cat, "api", "requesty: 분류");
  assert.equal(rq.tone, "free", "requesty: tone");
  assert.equal(rq.card, false, "requesty: 카드 불필요");
  assert.match(rq.limit, /하루 200회·분당 20회/, "requesty: 요청 한도");
  assert.match(rq.limit, /nemotron-3-ultra-550b-a55b/, "requesty: 무료 모델");
  assert.match(rq.limit, /router\.requesty\.ai\/v1/, "requesty: OpenAI 호환 주소");
  assert.equal(rq.url, "https://www.requesty.ai/free-models", "requesty: 공식 링크");
  assert.equal(rq.checked, "2026-12-10", "requesty: 확인일");

  const mu = byId.muse;
  assert.equal(mu.cat, "app", "muse: 분류");
  assert.equal(mu.tone, "free", "muse: tone");
  assert.equal(mu.card, false, "muse: 카드 불필요");
  assert.match(mu.limit, /Power \$20\/월/, "muse: 유료 플랜");
  assert.match(mu.limit, /주 500M Muse 토큰/, "muse: 토큰 한도");
  assert.match(mu.limit, /숫자를 공개하지 않으며/, "muse: 무료 한도 비공개");
  assert.match(mu.badge, /2026-12-10 한국 출시/, "muse: 한국 출시 배지");
  assert.equal(mu.url, "https://muse.ai/", "muse: 공식 링크");
  assert.equal(mu.checked, "2026-12-11", "muse: 확인일");

  const fb = byId.freebuff;
  assert.equal(fb.cat, "app", "freebuff: 분류");
  assert.equal(fb.tone, "free", "freebuff: tone");
  assert.equal(fb.card, false, "freebuff: 카드 불필요");
  assert.match(fb.limit, /무료·무제한/, "freebuff: 무제한");
  assert.match(fb.limit, /광고/, "freebuff: 광고 기반");
  assert.equal(fb.url, "https://freebuff.com/buffy", "freebuff: 공식 링크");
  assert.equal(fb.checked, "2026-12-10", "freebuff: 확인일");

  const hm = byId.hermes;
  assert.equal(hm.cat, "app", "hermes: 분류");
  assert.equal(hm.tone, "free", "hermes: tone");
  assert.match(hm.limit, /Free \$0/, "hermes: 무료 플랜");
  assert.match(hm.limit, /Plus \$20\/월/, "hermes: Plus 가격");
  assert.match(hm.limit, /MIT로 무료/, "hermes: 직접 설치 무료");
  assert.equal(hm.url, "https://hermesagent.com", "hermes: 공식 링크");
  assert.equal(hm.checked, "2026-12-10", "hermes: 확인일");

  assert.match(byId.openrouter.limit, /meta\/muse-ember-1\.1:free/, "openrouter: Muse Ember 무료 라우트");
  assert.match(byId.openrouter.limit, /2026-12-15/, "openrouter: 무료 종료일");
  assert.equal(byId.openrouter.checked, "2026-12-12", "openrouter: 확인일(12-12 갱신)");

  assert.match(byId["vercel-ai-gateway"].limit, /meta\/muse-ember-1\.1/, "vercel: Muse Ember 무료");
  assert.match(byId["vercel-ai-gateway"].limit, /2026-12-15/, "vercel: 무료 종료일");
  assert.equal(byId["vercel-ai-gateway"].checked, "2026-12-10", "vercel: 확인일");
});

test("무료 한도 카탈로그 — 12-08 추가(SubQ Savant 1.4·ScoutCode Scout)", () => {
  const sq = byId.subq;
  assert.equal(sq.cat, "api", "subq: 분류");
  assert.equal(sq.tone, "trial", "subq: 기간 한정 무료");
  assert.equal(sq.card, false, "subq: 카드 불필요");
  assert.match(sq.limit, /2026-12-13까지/, "subq: 무료 종료일");
  assert.match(sq.limit, /4M 토큰/, "subq: 문맥");
  assert.match(sq.limit, /subq-savant-1\.4/, "subq: 모델 ID");
  assert.equal(sq.url, "https://www.subq.ai/", "subq: 공식 링크");
  assert.equal(sq.checked, "2026-12-08", "subq: 확인일");

  const sc = byId.scoutcode;
  assert.equal(sc.cat, "app", "scoutcode: 분류");
  assert.equal(sc.tone, "free", "scoutcode: 상시 무료");
  assert.equal(sc.card, false, "scoutcode: 카드 불필요");
  assert.match(sc.limit, /계정 없이 하루 200회/, "scoutcode: 비회원 한도");
  assert.match(sc.limit, /하루 400회/, "scoutcode: 계정 한도");
  assert.equal(sc.url, "https://scoutcode.dev", "scoutcode: 공식 링크");
  assert.equal(sc.checked, "2026-12-08", "scoutcode: 확인일");
});

test("무료 한도 카탈로그 — 12-07 추가(Fortytwo·dl.new)와 갱신(Mistral Vibe·OpenRouter)", () => {
  const ft = byId.fortytwo;
  assert.equal(ft.cat, "api", "fortytwo: 분류");
  assert.equal(ft.tone, "free", "fortytwo: tone");
  assert.equal(ft.card, false, "fortytwo: 카드 불필요");
  assert.match(ft.limit, /deepseek-v4\.1-flash-1017:free/, "fortytwo: 무료 모델 ID");
  assert.match(ft.limit, /하루 미캐시 입력 300만/, "fortytwo: 하루 입력 한도");
  assert.match(ft.limit, /분당 10회/, "fortytwo: 분당 요청");
  assert.equal(ft.url, "https://platform.fortytwo.network/", "fortytwo: 공식 링크");
  assert.equal(ft.checked, "2026-12-07", "fortytwo: 확인일");

  const dl = byId["dl-new"];
  assert.equal(dl.cat, "api", "dl.new: 분류");
  assert.equal(dl.tone, "trial", "dl.new: 체험성 무료");
  assert.equal(dl.card, false, "dl.new: 카드 불필요");
  assert.match(dl.limit, /10M DeepSeek V4\.1 Flash/, "dl.new: 주당 무료 토큰");
  assert.match(dl.limit, /월요일 00:00 UTC/, "dl.new: 리셋");
  assert.equal(dl.checked, "2026-12-07", "dl.new: 확인일");

  const ms = byId.mistral;
  assert.match(ms.limit, /제한된 코딩 세션/, "mistral: 무료 코딩 세션");
  assert.match(ms.limit, /\$14\.99/, "mistral: Pro 가격");
  assert.equal(ms.url, "https://mistral.ai/products/vibe", "mistral: Vibe 공식 링크");
  assert.equal(ms.checked, "2026-12-07", "mistral: 확인일");

  assert.match(byId.openrouter.limit, /scaledown\/toolcall:free/, "openrouter: 무료 모델 목록(12-12 기준)");
  assert.match(byId.openrouter.limit, /flint-v1\.1:free/, "openrouter: Flint 1.1");
  assert.equal(byId.openrouter.checked, "2026-12-12", "openrouter: 확인일(12-12 갱신)");
});

test("무료 한도 카탈로그 — 12-06 추가·갱신(Nous Portal·CCode·Gemini API·OpenRouter)", () => {
  const np = byId["nous-portal"];
  assert.equal(np.cat, "api", "nous-portal: 분류");
  assert.equal(np.tone, "free", "nous-portal: tone");
  assert.equal(np.card, false, "nous-portal: 카드 불필요");
  assert.match(np.limit, /tinsel-alpha/, "nous-portal: 무료 모델");
  assert.match(np.limit, /분당 50회/, "nous-portal: 한도");
  assert.equal(np.url, "https://portal.nousresearch.com/models", "nous-portal: 공식 링크");
  assert.equal(np.checked, "2026-12-06", "nous-portal: 확인일");

  const cc = byId.ccode;
  assert.equal(cc.cat, "app", "ccode: 분류");
  assert.match(cc.limit, /\$10 크레딧/, "ccode: 크레딧");
  assert.match(cc.limit, /7개 오픈 모델/, "ccode: 모델 수");
  assert.equal(cc.card, false, "ccode: 카드 불필요");
  assert.equal(cc.checked, "2026-12-06", "ccode: 확인일");

  assert.match(byId["gemini-api"].limit, /Gemini 4 Neon·Carbon·Argon은 무료 불가/, "gemini-api: 무료 모델 경계");
  assert.match(byId["gemini-api"].limit, /2026-12-01/, "gemini-api: 자동 라우팅");
  assert.equal(byId["gemini-api"].checked, "2026-12-09", "gemini-api: 확인일(12-09 갱신)");

  assert.match(byId.openrouter.limit, /google\/gemma-4-31b-it:free/, "openrouter: Gemma 4 무료");
  assert.equal(byId.openrouter.checked, "2026-12-12", "openrouter: 확인일(12-12 갱신)");
});

test("무료 한도 카탈로그 — 필수 필드·고유 ID·https 링크·무료 한도 문장", () => {
  const ids = catalog.services.map((s) => s.id);
  assert.equal(new Set(ids).size, ids.length, "id 는 유일해야 한다");
  const cats = new Set(catalog.categories.map((c) => c.id));
  for (const s of catalog.services) {
    assert.match(s.id, /^[a-z0-9-]+$/, s.id + ": id 형식");
    assert.ok(s.name && s.en && s.provider, s.id + ": 이름·제공자");
    assert.ok(cats.has(s.cat), s.id + ": 분류");
    assert.ok(["free", "trial", "limited"].includes(s.tone), s.id + ": tone");
    assert.ok(s.badge && s.limit && s.why, s.id + ": 배지·한도·추천 이유");
    assert.ok(Array.isArray(s.needs) && s.needs.length, s.id + ": 필요 조건");
    assert.ok(["쉬움", "보통", "어려움"].includes(s.difficulty), s.id + ": 난이도");
    assert.equal(typeof s.card, "boolean", s.id + ": 카드 여부");
    assert.equal(typeof s.phone, "boolean", s.id + ": 전화 여부");
    assert.match(s.url, /^https:\/\//, s.id + ": 공식 링크");
    if (s.docs) assert.match(s.docs, /^https:\/\//, s.id + ": 문서 링크");
    assert.ok(Array.isArray(s.steps) && s.steps.length >= 2, s.id + ": 가입 절차");
    assert.match(s.checked, /^\d{4}-\d{2}-\d{2}$/, s.id + ": 확인일");
  }
  assert.ok(catalog.services.filter((s) => !s.card).length >= 12, "카드 없이 시작할 수 있는 곳이 충분해야 한다");
  assert.ok(catalog.services.filter((s) => s.difficulty === "쉬움").length >= 8, "바로 시작할 수 있는 곳이 충분해야 한다");
});

test("무료 한도 카탈로그 — 12-09 Gemini API 레이트리밋 3배는 Decision 1 유료 티어만", () => {
  const g = byId["gemini-api"];
  assert.equal(g.checked, "2026-12-09", "gemini-api: 확인일");
  assert.match(g.note, /Decisions API/, "gemini-api: 적용 범위");
  assert.match(g.note, /무료 티어\(200 RPM·50,000 TPM·하루 10,000회\)/, "gemini-api: 무료 한도 그대로");
});

test("무료 한도 카탈로그 — 12-11 Lumo(Proton)가 카드 없이 쓰는 프라이버시 AI로 들어갔다", () => {
  const l = byId["lumo"];
  assert.ok(l, "lumo 항목이 없다");
  assert.equal(l.cat, "app", "lumo: cat");
  assert.equal(l.tone, "free", "lumo: 무료 플랜");
  assert.equal(l.card, false, "lumo: 카드 불필요");
  assert.equal(l.checked, "2026-12-11", "lumo: 확인일");
  assert.equal(l.url, "https://lumo.proton.me/", "lumo: 공식 링크");
  assert.match(l.limit, /Free \$0/, "lumo: 무료 플랜");
  assert.match(l.limit, /Lumo Code/, "lumo: Lumo Code 포함");
  assert.match(l.limit, /내 API 키가 필요/, "lumo: 키 조건");
  assert.match(l.note, /GPL-3\.0/, "lumo: 도구 라이선스");
});

test("무료 한도 카탈로그 — 12-11 Meta Muse 무료 한도 보강(보도 기준 주당 1억 토큰·추천 코드 10억)", () => {
  const m = byId["muse"];
  assert.equal(m.checked, "2026-12-11", "muse: 확인일");
  assert.match(m.limit, /주당 1억 토큰/, "muse: 보도된 무료 한도");
  assert.match(m.note, /추천 코드/, "muse: 추천 코드");
  assert.match(m.note, /10억 토큰/, "muse: 추천 코드 보너스");
});

test("무료 한도 카탈로그 — 12-12 추가(packet.ai Token Factory·ScaleDown)와 OpenRouter 11종 정정", () => {
  const pk = byId["packet-ai"];
  assert.ok(pk, "packet-ai 항목이 없다");
  assert.equal(pk.cat, "api", "packet-ai: 분류");
  assert.equal(pk.tone, "trial", "packet-ai: 기간 한정 무료");
  assert.equal(pk.card, false, "packet-ai: 카드 불필요");
  assert.equal(pk.phone, true, "packet-ai: 문자 인증 필요");
  assert.equal(pk.checked, "2026-12-12", "packet-ai: 확인일");
  assert.equal(pk.url, "https://packet.ai/token-factory-free", "packet-ai: 공식 링크");
  assert.match(pk.limit, /2026-12-16까지/, "packet-ai: 무료 종료일");
  assert.match(pk.limit, /DeepSeek-V4\.1-Flash-NVFP4/, "packet-ai: 무료 모델");
  assert.match(pk.limit, /MiniMax-M3\.1-Flash/, "packet-ai: 무료 모델 2");
  assert.match(pk.limit, /api\.packet\.ai\/v1/, "packet-ai: OpenAI 호환 주소");
  assert.match(pk.limit, /\$0\.23/, "packet-ai: 이후 단가");
  assert.match(pk.note, /요청 한도/, "packet-ai: 한도 비공개 명시");

  const sd = byId.scaledown;
  assert.ok(sd, "scaledown 항목이 없다");
  assert.equal(sd.cat, "api", "scaledown: 분류");
  assert.equal(sd.tone, "trial", "scaledown: 기간 한정 무료");
  assert.equal(sd.card, false, "scaledown: 카드 불필요");
  assert.equal(sd.checked, "2026-12-12", "scaledown: 확인일");
  assert.equal(sd.url, "https://www.scaledown.ai/pricing/", "scaledown: 공식 링크");
  assert.match(sd.limit, /12월 한 달 무제한 무료/, "scaledown: 무료 기간");
  assert.match(sd.limit, /레이트리밋 없음/, "scaledown: 한도");
  assert.match(sd.limit, /압축\(Compress\)/, "scaledown: 특화 모델");
  assert.match(sd.note, /종료 시점/, "scaledown: 종료 시점 미공개 명시");

  const or = byId.openrouter;
  assert.match(or.limit, /11종/, "openrouter: 무료 모델 수 정정");
  assert.match(or.limit, /particle-ai\/particle-1:free/, "openrouter: 12-11 제외 모델");
  assert.match(or.badge, /11종/, "openrouter: 배지 정정");
});

test("무료 한도 카탈로그 — 사본 2개(브라우저·Functions)가 원본과 같다", () => {
  const out = execFileSync(process.execPath, [join(root, "scripts", "free-tiers.mjs"), "--check"], { encoding: "utf8" });
  assert.match(out, /free-tier in sync: 30 services/);
  const browser = readFileSync(join(root, "free-tier-catalog.js"), "utf8");
  assert.match(browser, /window\.ACS_FREE_TIERS = \{/);
  const fn = readFileSync(join(root, "functions/api/_freeTiers.js"), "utf8");
  assert.match(fn, /export const FREE_TIER_CATALOG = \{/);
  assert.match(fn, /export function freeTierService\(id\)/);
});

test("가입 신청 API — 알 수 없는 서비스·식별값 없음·KV 미연결을 막는다", async () => {
  const kv = fakeKv();
  let res = await onRequest(ctx(request("POST", { body: { serviceId: "nope" } }), { ARCHIVE: kv }));
  assert.equal(res.status, 400);
  assert.equal((await read(res)).error, "unknown_service");

  res = await onRequest(ctx(request("POST", { body: { serviceId: "gemini-api" }, visitor: "" }), { ARCHIVE: kv }));
  assert.equal(res.status, 400);
  assert.equal((await read(res)).error, "visitor_required");

  res = await onRequest(ctx(request("POST", { body: { serviceId: "gemini-api" } }), {}));
  assert.equal(res.status, 503);
  assert.equal((await read(res)).error, "kv_unavailable");
});

test("가입 신청 API — 접수 → 내 목록 → 중복 409 → 취소 → 재신청", async () => {
  const kv = fakeKv();
  const env = { ARCHIVE: kv };
  let res = await onRequest(ctx(request("POST", { body: { serviceId: "gemini-api", note: "<b>키</b> 발급" } }), env));
  assert.equal(res.status, 201);
  const created = (await read(res)).request;
  assert.ok(created.id.startsWith("req_"));
  assert.equal(created.serviceId, "gemini-api");
  assert.equal(created.serviceName, "Google Gemini API");
  assert.equal(created.status, "requested");
  assert.equal(created.note, "b키/b 발급", "태그 문자는 지운다");
  const reqKeys = [...kv._map.keys()].filter((k) => k.startsWith("SIGNUP_REQ:"));
  assert.equal(reqKeys.length, 1, "KV 에 1건 저장");
  const storedKey = reqKeys[0];
  assert.match(storedKey, /^SIGNUP_REQ:req_/);
  assert.equal(kv._map.get(storedKey).metadata.status, "requested");

  res = await onRequest(ctx(request("GET"), env));
  assert.equal(res.status, 200);
  let data = await read(res);
  assert.equal(data.requests.length, 1);
  assert.equal(data.requests[0].id, created.id);
  assert.equal(data.counts.requested, 1);

  res = await onRequest(ctx(request("POST", { body: { serviceId: "gemini-api" } }), env));
  assert.equal(res.status, 409);
  assert.equal((await read(res)).request.id, created.id);

  res = await onRequest(ctx(request("PATCH", { body: { id: created.id, action: "cancel" } }), env));
  assert.equal(res.status, 200);
  assert.equal((await read(res)).request.status, "cancelled");
  assert.equal(kv._map.get(storedKey).metadata.status, "cancelled");

  res = await onRequest(ctx(request("POST", { body: { serviceId: "gemini-api" } }), env));
  assert.equal(res.status, 201, "취소한 뒤에는 다시 신청할 수 있다");
  assert.notEqual((await read(res)).request.id, created.id);
});

test("가입 신청 API — 남의 신청은 취소·삭제할 수 없다", async () => {
  const kv = fakeKv();
  const env = { ARCHIVE: kv };
  const res = await onRequest(ctx(request("POST", { body: { serviceId: "groq" } }), env));
  const created = (await read(res)).request;
  const other = await onRequest(ctx(request("PATCH", { body: { id: created.id, action: "cancel" }, visitor: "other-visitor-9999" }), env));
  assert.equal(other.status, 403);
  const del = await onRequest(ctx(request("DELETE", { query: "?id=" + created.id, visitor: "other-visitor-9999" }), env));
  assert.equal(del.status, 403);
});

test("가입 신청 API — 요약(summary)은 개인정보 없이 서비스별 건수만 준다", async () => {
  const kv = fakeKv();
  const env = { ARCHIVE: kv };
  await onRequest(ctx(request("POST", { body: { serviceId: "groq", note: "내 이메일" } }), env));
  await onRequest(ctx(request("POST", { body: { serviceId: "openrouter" }, visitor: "other-visitor-9999" }), env));
  const res = await onRequest(ctx(request("GET", { query: "?summary=1", visitor: "" }), env));
  assert.equal(res.status, 200);
  const data = await read(res);
  assert.equal(data.counts.requested, 2);
  assert.equal(data.pending.length, 2);
  assert.ok(data.pending.every((p) => p.count === 1 && p.serviceId));
  const text = JSON.stringify(data);
  assert.ok(!text.includes(VISITOR), "방문자 ID 를 노출하지 않는다");
  assert.ok(!text.includes("내 이메일"), "메모를 노출하지 않는다");
});

test("가입 신청 API — 전체 목록은 관리자 토큰이 있어야 한다", async () => {
  const kv = fakeKv();
  const env = { ARCHIVE: kv, SIGNUP_ADMIN_TOKEN: "secret-admin" };
  await onRequest(ctx(request("POST", { body: { serviceId: "cohere" } }), env));

  let res = await onRequest(ctx(request("GET", { query: "?all=1" }), env));
  assert.equal(res.status, 403);

  res = await onRequest(ctx(request("GET", { query: "?all=1", headers: { "x-acs-admin": "wrong" } }), env));
  assert.equal(res.status, 403);

  res = await onRequest(ctx(request("GET", { query: "?all=1", headers: { "x-acs-admin": "secret-admin" } }), env));
  assert.equal(res.status, 200);
  const data = await read(res);
  assert.equal(data.requests.length, 1);
  assert.equal(data.requests[0].owner, "visitor:" + VISITOR);
});

test("가입 신청 API — 관리자만 진행 상태를 바꿀 수 있다", async () => {
  const kv = fakeKv();
  const env = { ARCHIVE: kv, SIGNUP_ADMIN_TOKEN: "secret-admin" };
  const created = (await read(await onRequest(ctx(request("POST", { body: { serviceId: "zai-glm" } }), env)))).request;

  let res = await onRequest(ctx(request("PATCH", { body: { id: created.id, action: "status", status: "completed" }, visitor: "" }), env));
  assert.equal(res.status, 403);

  res = await onRequest(ctx(request("PATCH", { body: { id: created.id, action: "status", status: "weird" }, visitor: "", headers: { "x-acs-admin": "secret-admin" } }), env));
  assert.equal(res.status, 400);

  res = await onRequest(ctx(request("PATCH", { body: { id: created.id, action: "status", status: "in_progress" }, visitor: "", headers: { "x-acs-admin": "secret-admin" } }), env));
  assert.equal(res.status, 200);
  assert.equal((await read(res)).request.status, "in_progress");
});

test("가입 신청 API — 삭제하면 KV 기록이 사라진다", async () => {
  const kv = fakeKv();
  const env = { ARCHIVE: kv };
  const created = (await read(await onRequest(ctx(request("POST", { body: { serviceId: "nvidia-nim" } }), env)))).request;
  const countReq = () => [...kv._map.keys()].filter((k) => k.startsWith("SIGNUP_REQ:")).length;
  assert.equal(countReq(), 1);
  const del = await onRequest(ctx(request("DELETE", { query: "?id=" + created.id }), env));
  assert.equal(del.status, 200);
  assert.equal(countReq(), 0);
  const list = await read(await onRequest(ctx(request("GET"), env)));
  assert.equal(list.requests.length, 0);
  const summary = await read(await onRequest(ctx(request("GET", { query: "?summary=1", visitor: "" }), env)));
  assert.equal(summary.counts.requested, 0, "삭제하면 요약에서도 빠진다");
  assert.equal(summary.pending.length, 0);
});

test("가입 신청 API — 라우터가 GET·POST·PATCH·DELETE 만 받는다", async () => {
  const res = await onRequest(ctx(request("PUT", { body: {} }), { ARCHIVE: fakeKv() }));
  assert.equal(res.status, 405);
  assert.match(fnSource, /method === "PATCH"/);
  const cache = res.headers.get("cache-control");
  assert.equal(cache, "no-store");
});

test("화면 — 헤더의 '무료 한도' 메뉴와 드로어가 실제로 붙어 있다", () => {
  const barStart = html.indexOf('<div class="topbar-controls">');
  const bar = html.slice(barStart, html.indexOf("</div>", barStart));
  assert.ok(bar.includes('id="btnFreeTier"'), "#btnFreeTier 가 topbar-controls 안에 있다");
  assert.match(html, /<span class="ft-lbl">무료 한도<\/span>/, "390px 에서도 보이는 글자");
  assert.match(html, /id="freeTierOverlay"/);
  assert.match(html, /id="freeTierTitle">🎁 무료 한도 AI 추천/);
  assert.match(html, /id="ftMine"/, "내 신청 현황 영역");
  assert.match(html, /id="ftList"/, "추천 카드 목록");
  assert.match(html, /<script src="free-tier-catalog.js"><\/script>/);
  assert.match(html, /id="ftSearch"/);
});

test("화면 — 신청 버튼이 API 로 접수하고 '신청 접수됨' 안내를 띄운다", () => {
  assert.match(app, /const FT_API = '\/api\/signup-requests'/);
  assert.match(app, /function signupFreeTier\(id\)/);
  assert.match(app, /data-ft-signup="/, "카드마다 신청 버튼");
  assert.match(app, /신청 접수됨 — 피클이 가입 진행 후 결과를 알려드려요/);
  assert.match(app, /function cancelFreeTier\(reqId\)/);
  assert.match(app, /function renderFtMine\(\)/);
  assert.match(app, /function openFreeTier\(\)/);
  assert.match(app, /data-open-free-tier/, "빈 화면에서도 바로 열 수 있다");
  assert.match(app, /btnFt\.addEventListener\('click', openFreeTier\)/);
  assert.match(app, /'x-acs-visitor': ftVisitor\(\)/);
  assert.match(app, /FT_STATUS_LABEL = \{ requested: '신청 접수'/);
  assert.match(css, /\.ft-card\s*\{/);
  assert.match(css, /\.ft-btn\s*\{/);
  assert.match(css, /\.ctl-freetier\s*\{/);
});

test("화면 — 무료 한도 카드가 **굵게**·`코드` 표시를 글자로 노출하지 않는다", () => {
  assert.match(app, /<div class="ft-limit"><span>무료 한도<\/span><p>' \+ scopeText\(s\.limit\)/, "한도를 scopeText 로 렌더");
  assert.match(app, /<p class="ft-why">' \+ scopeText\(s\.why\)/, "추천 이유도 scopeText");
  assert.match(app, /s\.steps\.map\(\(x\) => '<li>' \+ scopeText\(x\)/, "가입 절차도 scopeText");
  assert.match(css, /\.ft-limit p code, \.ft-why code, \.ft-steps code, \.ft-note code/);
});

test("헬스 체크 — 무료 한도 메뉴와 가입 신청 기능을 알린다", () => {
  assert.match(health, /freeTierPicks: true/);
  assert.match(health, /freeTierServices: FREE_TIER_CATALOG\.services\.length/);
  assert.match(health, /signupRequests: true/);
  assert.match(health, /signupAdmin: Boolean\(env\.SIGNUP_ADMIN_TOKEN\)/);
});
