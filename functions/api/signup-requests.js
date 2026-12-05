/* /api/signup-requests — 무료 한도 AI '가입 신청' 접수·조회·취소
 *
 *  · 저장소: KV(ARCHIVE) — 키 SIGNUP_REQ:<id>, metadata {owner, serviceId, status, createdAt}
 *  · 로그인 없이도 쓸 수 있게 브라우저가 만든 임의 방문자 ID(x-acs-visitor)를 소유자로 쓴다.
 *    로그인 세션이 있으면 계정 정보도 함께 남겨 피클이 가입을 진행할 때 참고한다.
 *  · POST   { serviceId, note? }        → 신청 접수 (중복·한도·서비스 ID 검증)
 *  · GET    ?status=requested           → 내 신청 목록
 *           ?summary=1                  → 전체 요약(개인정보 없이 서비스별 건수) — 일일 스캔용
 *           ?all=1                      → 전체 목록 (SIGNUP_ADMIN_TOKEN 필요)
 *  · PATCH  { id, action:"cancel" }     → 내 신청 취소
 *  · DELETE ?id=...                     → 내 신청 기록 삭제(테스트 정리용)
 */
import { FREE_TIER_CATALOG, freeTierService } from "./_freeTiers.js";
import { currentSession } from "./auth/_session.js";

const PREFIX = "SIGNUP_REQ:";
const RATE_PREFIX = "SIGNUP_RATE:";
const STATUSES = ["requested", "in_progress", "completed", "cancelled"];
const ACTIVE = ["requested", "in_progress", "completed"];
const MAX_NOTE = 200;
const MAX_ACTIVE_PER_OWNER = 20;
const MAX_NEW_PER_IP_DAY = 40;
const VISITOR_RE = /^[A-Za-z0-9_-]{8,64}$/;

function json(status, payload, extra) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "x-robots-tag": "noindex, nofollow",
      ...(extra || {}),
    },
  });
}

function kvOf(env) {
  return env && env.ARCHIVE && typeof env.ARCHIVE.get === "function" ? env.ARCHIVE : null;
}

function clean(value, max) {
  return String(value == null ? "" : value)
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, max);
}

function newId() {
  const rand = crypto.getRandomValues(new Uint8Array(4));
  let hex = "";
  for (const b of rand) hex += b.toString(16).padStart(2, "0");
  return "req_" + Date.now().toString(36) + "_" + hex;
}

async function ownerOf(request, env) {
  const visitor = String(request.headers.get("x-acs-visitor") || "").trim();
  let session = null;
  try {
    session = await currentSession(request, env);
  } catch (e) {
    session = null;
  }
  if (VISITOR_RE.test(visitor)) {
    return {
      owner: "visitor:" + visitor,
      account: session ? { provider: session.provider || "", sub: String(session.sub || ""), name: session.name || "" } : null,
    };
  }
  if (session && session.sub) {
    return {
      owner: "user:" + String(session.provider || "guest") + ":" + String(session.sub),
      account: { provider: session.provider || "", sub: String(session.sub || ""), name: session.name || "" },
    };
  }
  return null;
}

function isAdmin(request, env) {
  const expected = String((env && env.SIGNUP_ADMIN_TOKEN) || "");
  if (!expected) return false;
  const given = String(request.headers.get("x-acs-admin") || "");
  return given.length === expected.length && given === expected;
}

function publicRequest(rec) {
  return {
    id: rec.id,
    serviceId: rec.serviceId,
    serviceName: rec.serviceName,
    status: rec.status,
    note: rec.note || "",
    createdAt: rec.createdAt,
    updatedAt: rec.updatedAt || rec.createdAt,
    visitor: rec.ownerKind === "visitor",
  };
}

async function readAll(kv) {
  const out = [];
  let cursor;
  for (let page = 0; page < 10; page += 1) {
    const res = await kv.list({ prefix: PREFIX, limit: 200, ...(cursor ? { cursor } : {}) });
    for (const key of res.keys || []) {
      const raw = await kv.get(key.name);
      if (!raw) continue;
      try { out.push(JSON.parse(raw)); } catch (e) { /* 깨진 값은 건너뛴다 */ }
    }
    if (res.list_complete) break;
    cursor = res.cursor;
    if (!cursor) break;
  }
  return out;
}

async function rateLimit(kv, request) {
  const ip = String(request.headers.get("cf-connecting-ip") || request.headers.get("x-forwarded-for") || "unknown").split(",")[0].trim();
  const day = new Date().toISOString().slice(0, 10);
  const key = RATE_PREFIX + day + ":" + ip;
  let n = 0;
  try { n = Number(await kv.get(key)) || 0; } catch (e) { n = 0; }
  if (n >= MAX_NEW_PER_IP_DAY) return false;
  try { await kv.put(key, String(n + 1), { expirationTtl: 60 * 60 * 26 }); } catch (e) { /* 세지 못하면 통과 */ }
  return true;
}

export async function onRequestGet(context) {
  const env = context.env || {};
  const kv = kvOf(env);
  if (!kv) return json(503, { ok: false, error: "kv_unavailable", message: "신청 보관함(KV)이 연결되지 않았습니다." });
  const url = new URL(context.request.url);
  const status = clean(url.searchParams.get("status"), 20);
  const mine = await ownerOf(context.request, env);

  if (url.searchParams.get("summary") === "1") {
    const all = await readAll(kv);
    const counts = { requested: 0, in_progress: 0, completed: 0, cancelled: 0 };
    const byService = new Map();
    for (const rec of all) {
      if (counts[rec.status] != null) counts[rec.status] += 1;
      const cur = byService.get(rec.serviceId) || { serviceId: rec.serviceId, serviceName: rec.serviceName, status: rec.status, count: 0, latest: "" };
      cur.count += 1;
      if (rec.status === "requested") cur.status = "requested";
      if (!cur.latest || String(rec.createdAt) > cur.latest) cur.latest = rec.createdAt;
      byService.set(rec.serviceId, cur);
    }
    return json(200, {
      ok: true,
      catalogVersion: FREE_TIER_CATALOG.version,
      counts,
      services: [...byService.values()].sort((a, b) => (a.status === "requested" ? -1 : 1) - (b.status === "requested" ? -1 : 1)),
    });
  }

  if (url.searchParams.get("all") === "1") {
    if (!isAdmin(context.request, env)) return json(403, { ok: false, error: "forbidden", message: "관리자 토큰이 필요합니다." });
    const all = await readAll(kv);
    const list = all
      .filter((r) => (status ? r.status === status : true))
      .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)))
      .map((r) => Object.assign(publicRequest(r), { owner: r.owner, account: r.account || null }));
    return json(200, { ok: true, requests: list });
  }

  if (!mine) return json(200, { ok: true, requests: [], counts: emptyCounts() });
  const all = await readAll(kv);
  const list = all
    .filter((r) => r.owner === mine.owner && (status ? r.status === status : true))
    .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)))
    .map(publicRequest);
  const counts = emptyCounts();
  for (const r of all) if (r.owner === mine.owner && counts[r.status] != null) counts[r.status] += 1;
  return json(200, { ok: true, requests: list, counts });
}

function emptyCounts() {
  return { requested: 0, in_progress: 0, completed: 0, cancelled: 0 };
}

export async function onRequestPost(context) {
  const env = context.env || {};
  const kv = kvOf(env);
  if (!kv) return json(503, { ok: false, error: "kv_unavailable", message: "신청 보관함(KV)이 연결되지 않았습니다." });
  const mine = await ownerOf(context.request, env);
  if (!mine) return json(400, { ok: false, error: "visitor_required", message: "브라우저 식별값(x-acs-visitor)이 필요합니다. 새로고침 후 다시 시도하세요." });

  let body = null;
  try {
    const raw = await context.request.text();
    if (raw.length > 4096) return json(413, { ok: false, error: "too_large", message: "요청이 너무 큽니다." });
    body = JSON.parse(raw || "{}");
  } catch (e) {
    return json(400, { ok: false, error: "bad_json", message: "JSON 본문을 읽지 못했습니다." });
  }

  const service = freeTierService(body && body.serviceId);
  if (!service) return json(400, { ok: false, error: "unknown_service", message: "추천 목록에 없는 서비스입니다." });
  const note = clean(body.note, MAX_NOTE);

  const all = await readAll(kv);
  const own = all.filter((r) => r.owner === mine.owner);
  const dup = own.find((r) => r.serviceId === service.id && ACTIVE.includes(r.status));
  if (dup) {
    return json(409, { ok: false, error: "duplicate", message: "이미 신청한 서비스입니다.", request: publicRequest(dup) });
  }
  if (own.filter((r) => r.status !== "cancelled").length >= MAX_ACTIVE_PER_OWNER) {
    return json(429, { ok: false, error: "too_many", message: "한 번에 신청할 수 있는 서비스 수를 넘었습니다. 기존 신청을 정리해 주세요." });
  }
  if (!(await rateLimit(kv, context.request))) {
    return json(429, { ok: false, error: "rate_limited", message: "오늘 신청할 수 있는 횟수를 넘었습니다. 내일 다시 시도하세요." });
  }

  const now = new Date().toISOString();
  const rec = {
    id: newId(),
    serviceId: service.id,
    serviceName: service.name,
    serviceUrl: service.url,
    owner: mine.owner,
    ownerKind: mine.owner.startsWith("visitor:") ? "visitor" : "user",
    account: mine.account,
    status: "requested",
    note,
    createdAt: now,
    updatedAt: now,
    source: "web",
  };
  await kv.put(PREFIX + rec.id, JSON.stringify(rec), {
    metadata: { owner: rec.owner, serviceId: rec.serviceId, status: rec.status, createdAt: rec.createdAt },
  });
  return json(201, { ok: true, request: publicRequest(rec) }, { location: "/api/signup-requests?id=" + rec.id });
}

export async function onRequestPatch(context) {
  const env = context.env || {};
  const kv = kvOf(env);
  if (!kv) return json(503, { ok: false, error: "kv_unavailable", message: "신청 보관함(KV)이 연결되지 않았습니다." });
  const mine = await ownerOf(context.request, env);
  let body = null;
  try { body = JSON.parse((await context.request.text()) || "{}"); } catch (e) { return json(400, { ok: false, error: "bad_json" }); }
  const id = clean(body && body.id, 60);
  const action = clean(body && body.action, 20);
  if (!id) return json(400, { ok: false, error: "id_required" });
  if (action !== "cancel" && action !== "status") return json(400, { ok: false, error: "unknown_action" });
  if (action === "cancel" && !mine) return json(400, { ok: false, error: "visitor_required", message: "브라우저 식별값이 필요합니다." });

  const key = PREFIX + id;
  const raw = await kv.get(key);
  if (!raw) return json(404, { ok: false, error: "not_found", message: "신청 내역을 찾지 못했습니다." });
  let rec;
  try { rec = JSON.parse(raw); } catch (e) { return json(500, { ok: false, error: "corrupt" }); }

  /* 상태 변경(in_progress·completed)은 피클(일일 스캔)이 관리자 토큰으로만 바꾼다. */
  if (action === "status") {
    if (!isAdmin(context.request, env)) return json(403, { ok: false, error: "forbidden", message: "관리자 토큰이 필요합니다." });
    const status = clean(body && body.status, 20);
    if (!["requested", "in_progress", "completed"].includes(status)) {
      return json(400, { ok: false, error: "unknown_status", message: "status 는 requested·in_progress·completed 중 하나여야 합니다." });
    }
    rec.status = status;
    rec.updatedAt = new Date().toISOString();
    await kv.put(key, JSON.stringify(rec), {
      metadata: { owner: rec.owner, serviceId: rec.serviceId, status: rec.status, createdAt: rec.createdAt },
    });
    return json(200, { ok: true, request: publicRequest(rec) });
  }

  if (rec.owner !== mine.owner && !isAdmin(context.request, env)) return json(403, { ok: false, error: "forbidden" });
  if (rec.status === "completed") return json(409, { ok: false, error: "already_completed", message: "이미 가입이 끝난 신청은 취소할 수 없습니다." });
  if (rec.status !== "cancelled") {
    rec.status = "cancelled";
    rec.updatedAt = new Date().toISOString();
    await kv.put(key, JSON.stringify(rec), {
      metadata: { owner: rec.owner, serviceId: rec.serviceId, status: rec.status, createdAt: rec.createdAt },
    });
  }
  return json(200, { ok: true, request: publicRequest(rec) });
}

export async function onRequestDelete(context) {
  const env = context.env || {};
  const kv = kvOf(env);
  if (!kv) return json(503, { ok: false, error: "kv_unavailable" });
  const mine = await ownerOf(context.request, env);
  if (!mine) return json(400, { ok: false, error: "visitor_required" });
  const id = clean(new URL(context.request.url).searchParams.get("id"), 60);
  if (!id) return json(400, { ok: false, error: "id_required" });
  const key = PREFIX + id;
  const raw = await kv.get(key);
  if (!raw) return json(404, { ok: false, error: "not_found" });
  let rec;
  try { rec = JSON.parse(raw); } catch (e) { return json(500, { ok: false, error: "corrupt" }); }
  if (rec.owner !== mine.owner && !isAdmin(context.request, env)) return json(403, { ok: false, error: "forbidden" });
  await kv.delete(key);
  return json(200, { ok: true, deleted: id });
}

export async function onRequest(context) {
  const method = context.request.method;
  if (method === "GET") return onRequestGet(context);
  if (method === "POST") return onRequestPost(context);
  if (method === "PATCH") return onRequestPatch(context);
  if (method === "DELETE") return onRequestDelete(context);
  return json(405, { ok: false, error: "method_not_allowed" }, { allow: "GET, POST, PATCH, DELETE" });
}
