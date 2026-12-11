/* /api/keys — 로그인 사용자의 AI 키 연결 (KV · AES-GCM)
 *
 *  GET              → { ok, storage, keys:[{id, hint, at}] }   (평문 없음)
 *  POST {provider, key} → 암호화해 KV 에 저장 { ok, provider, hint }
 *  DELETE ?provider=id  → { ok, provider }
 *  세션이 없으면 401 login_required — 화면은 브라우저(localStorage) 저장으로 안내한다.
 */
import { currentSession, json, store } from "./auth/_session.js";
import { providerById } from "./_aiPool.js";
import { deleteUserKey, listStoredKeys, saveUserKey } from "./_vault.js";

const MAX_KEY = 400;

export async function onRequest({ request, env }) {
  const session = await currentSession(request, env);
  const method = request.method.toUpperCase();

  if (!session) {
    return json(401, {
      ok: false,
      code: "login_required",
      storage: store(env) ? "kv" : "none",
      message: "로그인하면 연결한 AI 키를 계정 보관함(KV)에 암호화해 저장합니다. 지금은 이 브라우저에만 저장됩니다.",
      keys: [],
    });
  }

  if (method === "GET") {
    const keys = await listStoredKeys(env, session);
    return json(200, { ok: true, storage: store(env) ? "kv" : "none", keys });
  }

  if (method === "POST") {
    let body = {};
    try {
      body = await request.json();
    } catch (error) {
      return json(400, { ok: false, code: "bad_json", message: "요청 JSON 을 해석하지 못했습니다." });
    }
    const id = String(body.provider || "").toLowerCase();
    const def = providerById(id);
    if (!def || def.keyless) {
      return json(400, { ok: false, code: "unknown_provider", message: "키를 넣을 수 있는 프로바이더가 아닙니다." });
    }
    const key = String(body.key || "").trim();
    if (!key || key.length > MAX_KEY) {
      return json(400, { ok: false, code: "bad_key", message: "키가 비어 있거나 너무 깁니다." });
    }
    const saved = await saveUserKey(env, session, id, key);
    if (!saved.ok) return json(saved.code === "no_secret" ? 200 : 400, saved);
    return json(200, saved);
  }

  if (method === "DELETE") {
    const id = new URL(request.url).searchParams.get("provider") || "";
    const removed = await deleteUserKey(env, session, id);
    return json(removed.ok ? 200 : 404, removed);
  }

  return json(405, { ok: false, code: "method_not_allowed", message: "GET·POST·DELETE 로 호출해 주세요." });
}
