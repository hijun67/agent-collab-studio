/* /api/recommend — AI 콘텐츠 기획 추천 (v4.0.0)
 *
 *  POST {
 *    topic?: "주제/키워드",            // 비우면 오늘 날짜 기준 계절 키워드를 AI 에게 참고로 준다
 *    format?: "all|blog|cardnews|shorts|sns|webapp",
 *    tool?: "참고 도구 이름",           // AI 목록에서 고른 도구
 *    count?: 4~6,
 *    keys?: {groq, gemini, openrouter, cerebras, mistral, openai},  // 선택(이 브라우저 키)
 *    prefer?: "gemini|workers-ai|auto",
 *    skip?: ["provider", "provider:model"]
 *  }
 *  → 200 { ok, cards[4~6], provider, providerLabel, model, engine, ms, tried[], exhausted[], warnings[] }
 *    429 { ok:false, code:"ai_quota", message }  503 { ok:false, code:"ai_unavailable", message }
 *
 *  - 추천은 실제 AI 호출로만 만든다. 모든 AI 가 실패하면 카드를 지어내지 않고 사유를 돌려준다.
 *  - 로그인 사용자의 KV 키(암호화 저장)를 자동으로 사용한다.
 */
import {
  buildAttempts,
  describeTried,
  normalizeSkip,
  providerLabel,
  runPool,
} from "./_aiPool.js";
import { currentSession } from "./auth/_session.js";
import { parseJsonObject } from "./_collab.js";
import {
  cleanText,
  normalizeCards,
  normalizeFormat,
  recommendMessages,
  recommendRepair,
  resolveKeys,
  seasonSeeds,
} from "./_content.js";

const MAX_BODY = 24 * 1024;
const TOTAL_BUDGET = 34000;
const PER_ATTEMPT = 14000;

export const AI_FAIL_NOTICE =
  "사용 가능한 무료 AI 한도가 모두 소진되었거나 응답이 없습니다. 🔑 API 키(Groq·Gemini 등)를 연결하거나 잠시 뒤 다시 시도해 주세요.";

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
}

export async function onRequest(context) {
  const { request, env } = context;
  const method = request.method.toUpperCase();
  if (method === "GET") {
    return json({
      ok: true,
      endpoint: "recommend",
      version: "4.0.0",
      formats: ["all", "blog", "cardnews", "shorts", "sns", "webapp"],
      seasonSeeds: seasonSeeds(),
      deterministic: false,
    });
  }
  if (method !== "POST") return json({ ok: false, code: "method_not_allowed", message: "POST 로 호출해 주세요." }, 405);

  let raw;
  try {
    raw = await request.text();
  } catch (error) {
    return json({ ok: false, code: "bad_body", message: "요청 본문을 읽지 못했습니다." }, 400);
  }
  if (raw.length > MAX_BODY) return json({ ok: false, code: "too_large", message: "요청이 너무 큽니다." }, 413);
  let body;
  try {
    body = JSON.parse(raw || "{}");
  } catch (error) {
    return json({ ok: false, code: "bad_json", message: "요청 JSON 을 해석하지 못했습니다." }, 400);
  }

  const session = await currentSession(request, env);
  const keys = await resolveKeys(env, session, body);
  const format = normalizeFormat(body.format) || "all";
  const topic = cleanText(body.topic, 160);
  const tool = cleanText(body.tool, 60);
  const count = Math.max(4, Math.min(6, Number(body.count) || 6));
  const prefer = String(body.prefer || "auto").toLowerCase();
  const skip = normalizeSkip(body.skip);
  const model = String(body.model || "").slice(0, 80);

  const attempts = buildAttempts({
    keys,
    skip,
    prefer: prefer === "auto" ? "auto" : prefer,
    models: model ? { [prefer]: model } : {},
    env,
    includeWorkersAi: true,
    profile: "content",
  });
  if (!attempts.length) {
    return json({
      ok: false,
      code: "ai_unavailable",
      message:
        "지금 이 서버에서 쓸 수 있는 AI가 없습니다. 🔑 AI 키를 연결하거나(무료 AI 풀) 로그인해 저장해 주세요. " +
        "Workers AI 바인딩이 있는 배포에서는 키 없이도 동작합니다.",
      provider: "",
      tried: [],
      exhausted: [],
      warnings: [],
    }, 503);
  }

  const started = Date.now();
  const messages = recommendMessages({ topic, format, tool, count });
  const pool = await runPool({
    attempts,
    messages,
    deadline: started + TOTAL_BUDGET,
    perAttemptMs: PER_ATTEMPT,
    maxTokens: 2200,
    temperature: 0.75,
    fetchImpl: typeof fetch === "function" ? fetch : null,
    env,
    transform: (text) => {
      const parsed = parseJsonObject(text);
      const cards = normalizeCards(parsed, format);
      if (cards.length < 4) return { ok: false, reason: "카드 부족(" + cards.length + ")" };
      /* 전체 포맷을 요청했는데 한 포맷만 4개 이상이면 다시 묻는다. */
      if (format === "all" && cards.length >= 4) {
        const kinds = new Set(cards.map((card) => card.format));
        if (kinds.size < 2) return { ok: false, reason: "포맷 다양성 부족" };
      }
      return { ok: true, data: cards };
    },
    repair: () => recommendRepair(),
  });
  const ms = Date.now() - started;

  if (!pool.ok || !pool.data) {
    const tried = pool.tried || [];
    const joined = describeTried(tried);
    const exhausted = pool.exhausted || [];
    const cooling = pool.cooling || [];
    let message = AI_FAIL_NOTICE;
    if (!exhausted.length && cooling.length) {
      message = "분당 요청 제한(429)으로 잠시 막혔습니다 — 몇 초 뒤 다시 시도해 주세요." + (joined ? " (" + joined + ")" : "");
    } else if (joined) {
      message = AI_FAIL_NOTICE + " (" + joined.slice(0, 180) + ")";
    }
    return json({
      ok: false,
      code: exhausted.length ? "ai_quota" : "ai_unavailable",
      message,
      provider: "",
      ms,
      tried,
      exhausted,
      cooling,
      warnings: pool.warnings || [],
    }, exhausted.length ? 429 : 503);
  }

  return json({
    ok: true,
    cards: pool.data,
    provider: pool.provider,
    providerLabel: providerLabel(pool.provider),
    model: pool.model,
    ms,
    topic,
    format,
    tool,
    tried: pool.tried || [],
    exhausted: pool.exhausted || [],
    cooling: pool.cooling || [],
    warnings: pool.warnings || [],
    deterministic: false,
  });
}
