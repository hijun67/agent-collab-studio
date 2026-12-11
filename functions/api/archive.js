/* /api/archive — 내 제작함 (로그인 사용자 KV)
 *
 *  GET            → { ok, storage, items:[{id,title,format,createdAt,provider,model,...}] }
 *  GET ?id=xxx     → { ok, item:{...content, markdown, project} }
 *  POST {item...}   → 수동 저장 { ok, id }
 *  DELETE ?id=xxx    → { ok, id }
 *  로그인 세션이 없으면 401 login_required.
 */
import { currentSession, json, store } from "./auth/_session.js";
import { ARCHIVE_LIMIT, deleteItem, getItem, listItems, saveItem } from "./_archive.js";

export async function onRequest({ request, env }) {
  const session = await currentSession(request, env);
  const method = request.method.toUpperCase();

  if (!session) {
    return json(401, {
      ok: false,
      code: "login_required",
      storage: store(env) ? "kv" : "none",
      message: "로그인하면 제작 결과물이 내 제작함(KV)에 저장되고 어디서든 다시 열 수 있습니다.",
    });
  }
  if (!store(env)) {
    return json(200, {
      ok: false,
      code: "no_store",
      storage: "none",
      message: "이 배포에는 KV 보관함 바인딩이 없습니다. 결과물은 이 브라우저에만 보관됩니다.",
      items: [],
    });
  }

  const url = new URL(request.url);
  const id = String(url.searchParams.get("id") || "").slice(0, 40);

  if (method === "GET") {
    if (id) {
      const item = await getItem(env, session, id);
      if (!item) return json(404, { ok: false, code: "not_found", message: "보관함에서 찾지 못했습니다." });
      return json(200, { ok: true, storage: "kv", item });
    }
    const items = await listItems(env, session);
    return json(200, { ok: true, storage: "kv", limit: ARCHIVE_LIMIT, mode: session.provider === "guest" ? "guest" : "member", items });
  }

  if (method === "POST") {
    let body = {};
    try {
      body = await request.json();
    } catch (error) {
      return json(400, { ok: false, code: "bad_json", message: "요청 JSON 을 해석하지 못했습니다." });
    }
    const saved = await saveItem(env, session, body);
    return json(saved.ok ? 200 : 400, saved);
  }

  if (method === "DELETE") {
    if (!id) return json(400, { ok: false, code: "missing_id", message: "삭제할 id 가 필요합니다." });
    const removed = await deleteItem(env, session, id);
    return json(removed.ok ? 200 : 404, removed);
  }

  return json(405, { ok: false, code: "method_not_allowed", message: "GET·POST·DELETE 로 호출해 주세요." });
}
