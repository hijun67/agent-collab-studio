/* /api/produce — 선택한 기획 카드로 실제 콘텐츠 제작 (v4.0.0)
 *
 *  POST {
 *    card: {title, summary, format, audience, angle, engine},
 *    format?: "blog|cardnews|shorts|sns|webapp",
 *    topic?, tone?, tool?,
 *    keys?, prefer?, model?, skip?, save?: true(기본)
 *  }
 *  → 200 { ok, format, content, markdown, provider, providerLabel, model, ms, archiveId?, saved, tried[] }
 *    429/503 — 실제 사유와 해결 안내(가짜 결과물 없음)
 *
 *  - 포맷별 JSON 스키마를 검사하고, 형식이 어긋나면 같은 AI에 한 번 더 요청한다.
 *  - 로그인 사용자는 결과를 KV '내 제작함'에 자동 저장한다.
 *  - 미니 웹앱은 기획(mission)을 돌려주고, 실제 앱 파일은 화면이 /api/generate-project 로 만든다.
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
  buildMarkdown,
  cleanLine,
  cleanText,
  formatLabel,
  normalizeFormat,
  normalizeProduction,
  produceMessages,
  produceRepair,
  resolveKeys,
  webappMission,
} from "./_content.js";
import { saveItem } from "./_archive.js";

const MAX_BODY = 40 * 1024;
const TOTAL_BUDGET = 62000;
const PER_ATTEMPT = 26000;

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
    return json({ ok: true, endpoint: "produce", version: "4.0.0", formats: ["blog", "cardnews", "shorts", "sns", "webapp"], deterministic: false });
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

  const card = body.card && typeof body.card === "object" ? body.card : {};
  const title = cleanLine(card.title, 120);
  if (!title) return json({ ok: false, code: "empty_card", message: "제작할 기획 카드를 먼저 선택해 주세요." }, 400);

  const format = normalizeFormat(body.format || card.format) || "blog";
  const topic = cleanText(body.topic, 160);
  const tone = cleanText(body.tone, 40);
  const tool = cleanText(body.tool, 60);
  const session = await currentSession(request, env);
  const keys = await resolveKeys(env, session, body);
  const prefer = String(body.prefer || card.engine || "auto").toLowerCase();
  const skip = normalizeSkip(body.skip);
  const model = String(body.model || "").slice(0, 80);

  const attempts = buildAttempts({
    keys,
    skip,
    prefer,
    models: model && prefer !== "auto" ? { [prefer]: model } : {},
    env,
    includeWorkersAi: true,
    profile: "content",
  });
  if (!attempts.length) {
    return json({
      ok: false,
      code: "ai_unavailable",
      message: "지금 이 서버에서 쓸 수 있는 AI가 없습니다. 🔑 AI 키를 연결하거나 로그인해 저장해 주세요.",
      tried: [],
      exhausted: [],
      warnings: [],
    }, 503);
  }

  const started = Date.now();
  const messages = produceMessages({ card, format, topic, tone, tool });
  const pool = await runPool({
    attempts,
    messages,
    deadline: started + TOTAL_BUDGET,
    perAttemptMs: PER_ATTEMPT,
    maxTokens: format === "blog" ? 3600 : format === "cardnews" ? 2600 : format === "shorts" ? 2200 : 1800,
    temperature: 0.7,
    fetchImpl: typeof fetch === "function" ? fetch : null,
    env,
    transform: (text) => normalizeProduction(parseJsonObject(text), format),
    repair: () => produceRepair(format),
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
      format,
      ms,
      tried,
      exhausted,
      cooling,
      warnings: pool.warnings || [],
    }, exhausted.length ? 429 : 503);
  }

  const content = pool.data;
  const markdown = buildMarkdown(format, content, { provider: pool.provider, model: pool.model });
  const result = {
    ok: true,
    format,
    formatLabel: formatLabel(format),
    content,
    markdown,
    card: {
      title,
      summary: cleanLine(card.summary, 200),
      audience: cleanLine(card.audience, 60),
      angle: cleanLine(card.angle, 140),
      engine: cleanLine(card.engine, 20),
    },
    topic,
    tool,
    provider: pool.provider,
    providerLabel: providerLabel(pool.provider),
    model: pool.model,
    ms,
    tried: pool.tried || [],
    exhausted: pool.exhausted || [],
    cooling: pool.cooling || [],
    warnings: pool.warnings || [],
    saved: false,
    deterministic: false,
  };
  if (format === "webapp") result.mission = webappMission(content, card);

  const wantSave = body.save !== false && Boolean(session);
  if (wantSave) {
    const saved = await saveItem(env, session, {
      title: content.title || title,
      format,
      topic,
      tool,
      provider: pool.provider,
      model: pool.model,
      summary: content.summary || result.card.summary,
      card: result.card,
      content,
      markdown,
    });
    if (saved.ok) {
      result.saved = true;
      result.archiveId = saved.id;
    } else {
      result.saveMessage = saved.message || "";
    }
  } else if (!session) {
    result.saveMessage = "로그인하면 이 결과물이 내 제작함에 저장됩니다.";
  }

  return json(result, 200);
}
