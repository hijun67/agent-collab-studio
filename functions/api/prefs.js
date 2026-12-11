/* /api/prefs — 사용자별 콘텐츠 선호(주제·포맷·톤) 저장 (v4.0.0)
 *
 *  GET  → { ok, prefs:{topic, format, tone, tool} }
 *  POST {topic, format, tone, tool} → KV 프로필에 저장
 *  로그인 세션이 없으면 401 — 화면은 브라우저(localStorage)에 저장한다.
 */
import { currentSession, json, loadProfile, saveProfile, store } from "./auth/_session.js";
import { cleanLine, normalizeFormat } from "./_content.js";

const DEFAULT_PREFS = { topic: "", format: "all", tone: "", tool: "" };

function normalize(input) {
  const src = input && typeof input === "object" ? input : {};
  return {
    topic: cleanLine(src.topic, 160),
    format: normalizeFormat(src.format) || "all",
    tone: cleanLine(src.tone, 40),
    tool: cleanLine(src.tool, 60),
  };
}

export async function onRequest({ request, env }) {
  const session = await currentSession(request, env);
  const method = request.method.toUpperCase();

  if (!session) {
    return json(401, { ok: false, code: "login_required", storage: store(env) ? "kv" : "none", prefs: DEFAULT_PREFS });
  }

  if (method === "GET") {
    const profile = await loadProfile(env, session);
    const saved = profile && profile.prefs && typeof profile.prefs === "object" ? profile.prefs : {};
    return json(200, { ok: true, storage: store(env) ? "kv" : "none", prefs: Object.assign({}, DEFAULT_PREFS, normalize(saved)) });
  }

  if (method === "POST") {
    let body = {};
    try {
      body = await request.json();
    } catch (error) {
      return json(400, { ok: false, code: "bad_json", message: "요청 JSON 을 해석하지 못했습니다." });
    }
    const prefs = normalize(body);
    const saved = await saveProfile(env, session, { prefs });
    if (!saved) return json(400, { ok: false, code: "kv_error", message: "선호를 저장하지 못했습니다." });
    return json(200, { ok: true, storage: "kv", prefs });
  }

  return json(405, { ok: false, code: "method_not_allowed", message: "GET·POST 로 호출해 주세요." });
}
