/* Agent Collab Studio v4.0.0 — AI 콘텐츠 스튜디오 검증
 *
 *   실행: node --test tests/
 *
 *  범위
 *   1) /api/recommend — 실제 AI 호출로만 카드 4~6개, 실패 시 가짜 카드 없음
 *   2) /api/produce  — 포맷별 JSON 검증(블로그·카드뉴스), 실패 시 결과물 없음
 *   3) 내 제작함(KV) — 저장·목록·열기·삭제, 사용자별 분리
 *   4) AI 키 보관 — AES-GCM 암호화 저장·힌트만 노출·복호화
 *   5) 선호 저장 — 사용자별 주제·포맷
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { onRequest as recommend } from "../functions/api/recommend.js";
import { onRequest as produce } from "../functions/api/produce.js";
import { onRequest as archive } from "../functions/api/archive.js";
import { onRequest as keysApi } from "../functions/api/keys.js";
import { onRequest as prefsApi } from "../functions/api/prefs.js";
import { createSession, COOKIE_SESSION } from "../functions/api/auth/_session.js";
import { listItems, saveItem } from "../functions/api/_archive.js";
import { listStoredKeys, openKey, sealKey, storedKeys } from "../functions/api/_vault.js";
import { normalizeCards, normalizeProduction, buildMarkdown, resolveKeys } from "../functions/api/_content.js";

const SECRET = "test-session-secret";

/* ── 가짜 KV ── */
function fakeKv() {
  const map = new Map();
  return {
    map,
    async get(key) { return map.has(key) ? map.get(key) : null; },
    async put(key, value) { map.set(key, String(value)); },
    async delete(key) { map.delete(key); },
  };
}

async function cookie(provider = "google", sub = "u1") {
  const now = Math.floor(Date.now() / 1000);
  const token = await createSession(SECRET, { v: 1, iat: now, exp: now + 3600, provider, sub, name: "테스트" });
  return COOKIE_SESSION + "=" + token;
}

const CARDS = JSON.stringify({
  cards: [
    { title: "연말정산 13월의 월급, 5분 점검", summary: "놓치기 쉬운 공제 5가지를 표로 정리합니다.", format: "blog", audience: "직장인", angle: "표로 비교", engine: "gemini" },
    { title: "크리스마스 홈파티 예산 10만원", summary: "메뉴·장식·음악을 10만원 안에서 준비하는 순서.", format: "cardnews", audience: "20~30대", angle: "예산 고정", engine: "workers-ai" },
    { title: "2027 새해 계획, 3일 만에 지키는 법", summary: "작심삼일을 막는 주간 리뷰 루틴.", format: "sns", audience: "자기계발 관심자", angle: "실행 중심", engine: "openrouter" },
    { title: "12월 결산 쇼츠 대본", summary: "한 해 소비를 돌아보는 40초 구성.", format: "shorts", audience: "2030", angle: "숏폼", engine: "gemini" },
    { title: "가계부 미니앱 기획", summary: "입력·합계·월별 그래프가 되는 미니 웹앱.", format: "webapp", audience: "1인 가구", angle: "직접 만드는 앱", engine: "workers-ai" },
  ],
});

const BLOG = JSON.stringify({
  title: "연말정산 13월의 월급 점검법",
  subtitle: "놓치기 쉬운 공제 5가지",
  sections: [
    { heading: "왜 지금 점검해야 하나", body: "연말정산은 1월에 한 번에 끝나는 일이 아니라 12월까지의 결제·납입 기록으로 결정됩니다. 지금 카드·연금·보험 납입 내역을 확인하면 돌려받을 수 있는 금액을 미리 가늠할 수 있습니다. 특히 의료비와 교육비는 놓치기 쉽습니다." },
    { heading: "공제 항목 확인", body: "의료비·교육비·연금저축·보험료·기부금 다섯 가지를 먼저 봅니다. 각 항목의 한도와 필요 서류가 다르므로 홈택스의 미리보기 화면에서 항목별로 확인하는 것이 빠릅니다. 회사 제출 마감은 보통 1월 초입니다." },
    { heading: "서류 준비", body: "카드사·보험사 앱에서 연간 납입 증명을 미리 받아 두면 1월에 몰리지 않습니다. 연금저축은 납입 증명서, 기부금은 단체 발급 영수증이 필요합니다. 발급에 며칠 걸리는 경우가 있어 12월 중순이 적당합니다." },
    { heading: "흔한 실수", body: "부양가족 중복 등록과 월세 공제 누락이 가장 흔합니다. 형제자매가 같은 부모를 각자 등록하면 한쪽만 인정됩니다. 월세는 계좌이체 증빙이 있어야 하므로 현금 거래는 인정되지 않을 수 있습니다." },
  ],
  conclusion: "12월에 30분만 투자하면 1월의 환급액이 달라집니다. 오늘 카드·연금 앱에서 납입 내역부터 확인해 보세요.",
  tags: ["연말정산", "공제", "직장인"],
});

const CARDNEWS_BAD = JSON.stringify({
  title: "짧은 카드뉴스",
  slides: [
    { no: 1, headline: "하나", body: "짧음", imagePrompt: "winter desk" },
    { no: 2, headline: "둘", body: "짧음", imagePrompt: "winter desk" },
  ],
  caption: "캡션",
  tags: ["테스트"],
});

const okResponse = (text) => ({
  ok: true,
  status: 200,
  headers: { get: () => null },
  json: async () => ({ choices: [{ message: { content: text } }] }),
  text: async () => text,
});
const failResponse = (status, text) => ({
  ok: false,
  status,
  headers: { get: () => null },
  json: async () => ({}),
  text: async () => text,
});

function post(url, payload, extraHeaders) {
  return new Request("https://acs.test" + url, {
    method: "POST",
    headers: Object.assign({ "content-type": "application/json" }, extraHeaders || {}),
    body: JSON.stringify(payload),
  });
}

/* ── 1. 추천 ── */

test("/api/recommend GET — v4.0.0 · 포맷 5종 · 결정론적 생성 없음", async () => {
  const res = await recommend({ request: new Request("https://acs.test/api/recommend"), env: {} });
  const data = await res.json();
  assert.equal(res.status, 200);
  assert.equal(data.version, "4.0.0");
  assert.deepEqual(data.formats, ["all", "blog", "cardnews", "shorts", "sns", "webapp"]);
  assert.equal(data.deterministic, false);
});

test("/api/recommend — 실제 AI 응답으로 카드 5개를 돌려준다(사용한 모델 표기)", async () => {
  const original = globalThis.fetch;
  globalThis.fetch = async () => okResponse(CARDS);
  try {
    const res = await recommend({ request: post("/api/recommend", { topic: "연말정산", format: "all", keys: { groq: "gsk_test" } }), env: {} });
    const data = await res.json();
    assert.equal(res.status, 200);
    assert.equal(data.ok, true);
    assert.equal(data.cards.length, 5);
    assert.equal(data.cards[0].format, "blog");
    assert.equal(data.provider, "groq");
    assert.equal(data.model, "llama-3.3-70b-versatile");
    assert.equal(data.deterministic, false);
  } finally {
    globalThis.fetch = original;
  }
});

test("/api/recommend — 포맷을 고정하면 모든 카드가 그 포맷", async () => {
  const original = globalThis.fetch;
  globalThis.fetch = async () => okResponse(CARDS);
  try {
    const res = await recommend({ request: post("/api/recommend", { topic: "카드뉴스", format: "cardnews", keys: { groq: "gsk_test" } }), env: {} });
    const data = await res.json();
    assert.equal(data.ok, true);
    assert.ok(data.cards.every((card) => card.format === "cardnews"));
  } finally {
    globalThis.fetch = original;
  }
});

test("/api/recommend — AI 가 없으면 카드를 지어내지 않고 503", async () => {
  const res = await recommend({ request: post("/api/recommend", { topic: "테스트" }), env: {} });
  const data = await res.json();
  assert.equal(res.status, 503);
  assert.equal(data.ok, false);
  assert.equal(data.cards, undefined);
  assert.ok(data.message.length > 10);
});

test("/api/recommend — 하루 한도 소진(4006)은 429 · 카드 없음", async () => {
  const original = globalThis.fetch;
  globalThis.fetch = async () => failResponse(429, '{"error":{"code":4006,"message":"daily free allocation exhausted (neurons)"}}');
  try {
    const res = await recommend({ request: post("/api/recommend", { keys: { groq: "gsk_test" } }), env: {} });
    const data = await res.json();
    assert.equal(res.status, 429);
    assert.equal(data.ok, false);
    assert.equal(data.cards, undefined);
    assert.ok(data.exhausted.length > 0);
  } finally {
    globalThis.fetch = original;
  }
});

test("/api/recommend — 형식이 깨진 응답만 오면 카드 없이 실패", async () => {
  const original = globalThis.fetch;
  globalThis.fetch = async () => okResponse("카드 대신 설명만 길게 씁니다.");
  try {
    const res = await recommend({ request: post("/api/recommend", { keys: { groq: "gsk_test" } }), env: {} });
    const data = await res.json();
    assert.equal(data.ok, false);
    assert.equal(data.cards, undefined);
    assert.ok(data.tried.length > 0);
  } finally {
    globalThis.fetch = original;
  }
});

/* ── 2. 제작 ── */

test("/api/produce — 블로그 글 완성본 + 마크다운", async () => {
  const original = globalThis.fetch;
  globalThis.fetch = async () => okResponse(BLOG);
  try {
    const res = await produce({
      request: post("/api/produce", {
        card: { title: "연말정산 점검", summary: "공제 5가지", format: "blog", audience: "직장인" },
        format: "blog",
        keys: { groq: "gsk_test" },
        save: false,
      }),
      env: {},
    });
    const data = await res.json();
    assert.equal(res.status, 200);
    assert.equal(data.ok, true);
    assert.equal(data.format, "blog");
    assert.equal(data.content.sections.length, 4);
    assert.ok(data.markdown.startsWith("# 연말정산"));
    assert.equal(data.provider, "groq");
    assert.equal(data.saved, false);
  } finally {
    globalThis.fetch = original;
  }
});

test("/api/produce — 카드뉴스 슬라이드가 4장 미만이면 결과물로 쓰지 않는다", async () => {
  const original = globalThis.fetch;
  globalThis.fetch = async () => okResponse(CARDNEWS_BAD);
  try {
    const res = await produce({
      request: post("/api/produce", {
        card: { title: "카드뉴스", format: "cardnews" },
        keys: { groq: "gsk_test" },
        save: false,
      }),
      env: {},
    });
    const data = await res.json();
    assert.equal(data.ok, false);
    assert.equal(data.content, undefined);
  } finally {
    globalThis.fetch = original;
  }
});

test("/api/produce — 카드가 없으면 400", async () => {
  const res = await produce({ request: post("/api/produce", {}), env: {} });
  const data = await res.json();
  assert.equal(res.status, 400);
  assert.equal(data.code, "empty_card");
});

test("/api/produce — AI 키가 하나도 없으면 503 · 가짜 결과물 없음", async () => {
  const res = await produce({ request: post("/api/produce", { card: { title: "테스트", format: "sns" } }), env: {} });
  const data = await res.json();
  assert.equal(res.status, 503);
  assert.equal(data.content, undefined);
});

test("normalizeCards — 포맷 오타는 blog 로, 카드 6개까지만", () => {
  const cards = normalizeCards({ cards: Array.from({ length: 9 }, (_, i) => ({ title: "테스트 기획 제목 " + i, summary: "구체적인 요약 문장을 넣어 품질 검사를 통과합니다.", format: "이상한포맷" })) }, "all");
  assert.equal(cards.length, 6);
  assert.ok(cards.every((c) => c.format === "blog"));
});

test("buildMarkdown — 쇼츠 표·SNS 해시태그", () => {
  const shorts = buildMarkdown("shorts", { title: "T", hook: "H", scenes: [{ time: "0-3s", scene: "S", narration: "N", caption: "C" }], cta: "", tags: [] });
  assert.ok(shorts.includes("| 시간 | 장면 |"));
  const sns = buildMarkdown("sns", { title: "T", body: "본문", hashtags: ["#a", "#b"] });
  assert.ok(sns.includes("#a #b"));
});


test("normalizeCards — 한자·일본어가 섞인 카드는 걸러낸다", () => {
  const cards = normalizeCards({
    cards: [
      { title: "정상 카드 하나입니다", summary: "한국어 요약을 충분히 길게 적습니다.", format: "blog" },
      { title: "정상 카드 둘입니다", summary: "한국어 요약을 충분히 길게 적습니다.", format: "sns" },
      { title: "중국어 카드", summary: "법적 Updates를介绍합니다.", format: "blog" },
      { title: "러시아어 카드", summary: "초보자 위한 пошаг 가이드", format: "shorts" },
      { title: "정상 카드 셋입니다", summary: "한국어 요약을 충분히 길게 적습니다.", format: "shorts" },
      { title: "정상 카드 넷입니다", summary: "한국어 요약을 충분히 길게 적습니다.", format: "webapp" },
    ],
  }, "all");
  assert.equal(cards.length, 4);
  assert.ok(!cards.some((c) => /пошаг/.test(c.summary)));
  assert.ok(!cards.some((c) => c.summary.includes("介绍")));
});

test("normalizeProduction — 한자·일본어가 섞인 본문은 결과물로 쓰지 않는다", () => {
  const bad = normalizeProduction({
    title: "한국어 제목",
    sections: [
      { heading: "첫째", body: "한국어 본문입니다. 충분히 긴 문장을 넣어 검사를 통과하도록 만듭니다. 仔细하게 봅니다." },
      { heading: "둘째", body: "한국어 본문입니다. 충분히 긴 문장을 넣어 검사 조건인 마흔 글자를 넘기도록 문장을 더 길게 작성합니다." },
      { heading: "셋째", body: "한국어 본문입니다. 충분히 긴 문장을 넣어 검사 조건인 마흔 글자를 넘기도록 문장을 더 길게 작성합니다." },
    ],
    conclusion: "맺음말",
    tags: ["태그"],
  }, "blog");
  assert.equal(bad.ok, false);
  assert.equal(bad.reason, "외국어 섞임");
});

/* ── 3. 내 제작함 ── */

test("내 제작함 — 저장·목록·열기·삭제(사용자별 KV)", async () => {
  const env = { ARCHIVE: fakeKv(), SESSION_SECRET: SECRET };
  const session = { provider: "google", sub: "u1" };
  const saved = await saveItem(env, session, { title: "블로그 결과", format: "blog", markdown: "# 제목", content: { title: "블로그 결과" }, provider: "gemini" });
  assert.equal(saved.ok, true);
  const list = await listItems(env, session);
  assert.equal(list.length, 1);
  assert.equal(list[0].title, "블로그 결과");

  const other = { provider: "google", sub: "u2" };
  assert.equal((await listItems(env, other)).length, 0);

  const cookieHeader = await cookie("google", "u1");
  const res = await archive({ request: new Request("https://acs.test/api/archive?id=" + saved.id, { headers: { cookie: cookieHeader } }), env });
  const data = await res.json();
  assert.equal(data.ok, true);
  assert.equal(data.item.markdown, "# 제목");

  const del = await archive({ request: new Request("https://acs.test/api/archive?id=" + saved.id, { method: "DELETE", headers: { cookie: cookieHeader } }), env });
  const delData = await del.json();
  assert.equal(delData.ok, true);
  assert.equal((await listItems(env, session)).length, 0);
});

test("/api/archive — 로그인 없으면 401", async () => {
  const res = await archive({ request: new Request("https://acs.test/api/archive"), env: { ARCHIVE: fakeKv() } });
  const data = await res.json();
  assert.equal(res.status, 401);
  assert.equal(data.code, "login_required");
});

test("/api/produce — 로그인 사용자는 결과물을 자동 저장", async () => {
  const original = globalThis.fetch;
  globalThis.fetch = async () => okResponse(BLOG);
  const env = { ARCHIVE: fakeKv(), SESSION_SECRET: SECRET };
  const cookieHeader = await cookie("google", "u9");
  try {
    const res = await produce({
      request: post("/api/produce", { card: { title: "저장 테스트", format: "blog" }, format: "blog", keys: { groq: "gsk_test" } }, { cookie: cookieHeader }),
      env,
    });
    const data = await res.json();
    assert.equal(data.ok, true);
    assert.equal(data.saved, true);
    assert.ok(data.archiveId);
    const list = await listItems(env, { provider: "google", sub: "u9" });
    assert.equal(list.length, 1);
  } finally {
    globalThis.fetch = original;
  }
});

/* ── 4. AI 키 보관 ── */

test("키 보관 — AES-GCM 왕복, KV 에는 암호문만", async () => {
  const env = { ARCHIVE: fakeKv(), SESSION_SECRET: SECRET };
  const session = { provider: "google", sub: "u1" };
  const sealed = await sealKey(env, "gsk_secret_value_1234");
  assert.ok(sealed.startsWith("v1."));
  assert.ok(!sealed.includes("gsk_secret"));
  assert.equal(await openKey(env, sealed), "gsk_secret_value_1234");
  assert.equal(await openKey({ SESSION_SECRET: "other" }, sealed), "");

  const cookieHeader = await cookie("google", "u1");
  const res = await keysApi({
    request: post("/api/keys", { provider: "groq", key: "gsk_secret_value_1234" }, { cookie: cookieHeader }),
    env,
  });
  const data = await res.json();
  assert.equal(res.status, 200);
  assert.equal(data.ok, true);
  assert.equal(data.hint, "…1234");

  const rawProfile = env.ARCHIVE.map.get("USER:google:u1");
  assert.ok(rawProfile);
  assert.ok(!rawProfile.includes("gsk_secret_value_1234"), "KV 에 평문 키가 남지 않는다");

  const listed = await listStoredKeys(env, session);
  assert.deepEqual(listed.map((k) => k.id), ["groq"]);
  const resolved = await storedKeys(env, session);
  assert.equal(resolved.groq.key, "gsk_secret_value_1234");

  const del = await keysApi({ request: new Request("https://acs.test/api/keys?provider=groq", { method: "DELETE", headers: { cookie: cookieHeader } }), env });
  assert.equal((await del.json()).ok, true);
  assert.equal((await listStoredKeys(env, session)).length, 0);
});

test("키 보관 — 로그인 없으면 401(브라우저 저장 안내)", async () => {
  const res = await keysApi({ request: post("/api/keys", { provider: "groq", key: "x" }), env: { ARCHIVE: fakeKv(), SESSION_SECRET: SECRET } });
  const data = await res.json();
  assert.equal(res.status, 401);
  assert.equal(data.code, "login_required");
});

test("resolveKeys — 본문 키 > KV 키 > 환경변수 키", async () => {
  const env = { ARCHIVE: fakeKv(), SESSION_SECRET: SECRET, OPENROUTER_API_KEY: "sk-or-env" };
  const session = { provider: "google", sub: "u3" };
  await keysApi({ request: post("/api/keys", { provider: "openrouter", key: "sk-or-stored" }, { cookie: await cookie("google", "u3") }), env });
  const keys = await resolveKeys(env, session, { keys: { openrouter: "sk-or-body" } });
  assert.equal(keys.openrouter.key, "sk-or-body");
  const noBody = await resolveKeys(env, session, {});
  assert.equal(noBody.openrouter.key, "sk-or-stored");
  const noStored = await resolveKeys(env, { provider: "google", sub: "u4" }, {});
  assert.equal(noStored.openrouter.key, "sk-or-env");
});

/* ── 5. 선호 ── */

test("/api/prefs — 사용자별 주제·포맷 저장", async () => {
  const env = { ARCHIVE: fakeKv(), SESSION_SECRET: SECRET };
  const cookieHeader = await cookie("google", "u5");
  const save = await prefsApi({ request: post("/api/prefs", { topic: "연말정산", format: "cardnews", tone: "친근하게" }, { cookie: cookieHeader }), env });
  const saved = await save.json();
  assert.equal(saved.ok, true);
  assert.equal(saved.prefs.topic, "연말정산");
  assert.equal(saved.prefs.format, "cardnews");

  const get = await prefsApi({ request: new Request("https://acs.test/api/prefs", { headers: { cookie: cookieHeader } }), env });
  const got = await get.json();
  assert.equal(got.prefs.topic, "연말정산");
  assert.equal(got.prefs.format, "cardnews");
});
