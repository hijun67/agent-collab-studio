/* Agent Collab Studio v4.0.0 | 내 제작함 (KV ARCHIVE)
 *
 *  - 로그인(회원·게스트) 사용자별로 제작 결과물을 KV 에 저장한다.
 *    ITEM:<provider>:<sub>:<id>  → 결과물 JSON
 *    ITEMIDX:<provider>:<sub>    → 목록 메타(최신순, 최대 60건)
 *  - 제작(/api/produce)이 자동 저장하고, /api/archive 가 열람·삭제를 맡는다.
 *  - 키가 없거나 KV 바인딩이 없으면 저장하지 않고 saved:false 로 알려 준다.
 */
import { store } from "./auth/_session.js";

export const ARCHIVE_LIMIT = 60;
const MAX_MARKDOWN = 220 * 1024;

function base(session) {
  return String((session && session.provider) || "guest") + ":" + String((session && session.sub) || "");
}

export function itemKey(session, id) {
  return "ITEM:" + base(session) + ":" + String(id || "");
}

export function indexKey(session) {
  return "ITEMIDX:" + base(session);
}

export function newItemId() {
  const rand = Math.random().toString(36).slice(2, 8);
  return "it_" + Date.now().toString(36) + rand;
}

export async function listItems(env, session) {
  const kv = store(env);
  if (!kv || !session) return [];
  try {
    const raw = await kv.get(indexKey(session));
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list : [];
  } catch (error) {
    return [];
  }
}

export async function getItem(env, session, id) {
  const kv = store(env);
  if (!kv || !session || !id) return null;
  try {
    const raw = await kv.get(itemKey(session, id));
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    return null;
  }
}

export async function saveItem(env, session, input) {
  const kv = store(env);
  if (!kv || !session) return { ok: false, code: "no_store", message: "로그인하면 내 제작함(KV)에 저장됩니다." };
  const payload = input && typeof input === "object" ? input : {};
  const markdown = String(payload.markdown || "");
  if (JSON.stringify(payload).length > MAX_MARKDOWN) {
    return { ok: false, code: "too_large", message: "결과물이 너무 커서 보관함에 저장하지 못했습니다." };
  }
  const id = String(payload.id || "").slice(0, 40) || newItemId();
  const now = new Date().toISOString();
  const item = {
    id,
    title: String(payload.title || "제목 없음").slice(0, 160),
    format: String(payload.format || "blog").slice(0, 20),
    topic: String(payload.topic || "").slice(0, 160),
    tool: String(payload.tool || "").slice(0, 60),
    provider: String(payload.provider || "").slice(0, 40),
    model: String(payload.model || "").slice(0, 120),
    summary: String(payload.summary || "").slice(0, 240),
    card: payload.card && typeof payload.card === "object" ? payload.card : null,
    content: payload.content && typeof payload.content === "object" ? payload.content : null,
    project: payload.project && typeof payload.project === "object" ? payload.project : null,
    markdown,
    createdAt: String(payload.createdAt || now).slice(0, 40),
  };
  try {
    await kv.put(itemKey(session, id), JSON.stringify(item));
    const meta = {
      id,
      title: item.title,
      format: item.format,
      topic: item.topic,
      provider: item.provider,
      model: item.model,
      summary: item.summary,
      createdAt: item.createdAt,
      bytes: JSON.stringify(item).length,
    };
    const list = await listItems(env, session);
    const next = [meta].concat(list.filter((row) => row && row.id !== id)).slice(0, ARCHIVE_LIMIT);
    await kv.put(indexKey(session), JSON.stringify(next));
    return { ok: true, id, item: meta };
  } catch (error) {
    return { ok: false, code: "kv_error", message: "보관함 저장에 실패했습니다: " + String((error && error.message) || error).slice(0, 120) };
  }
}

export async function deleteItem(env, session, id) {
  const kv = store(env);
  if (!kv || !session || !id) return { ok: false, code: "not_found" };
  try {
    await kv.delete(itemKey(session, id));
    const list = await listItems(env, session);
    const next = list.filter((row) => row && row.id !== id);
    await kv.put(indexKey(session), JSON.stringify(next));
    return { ok: true, id };
  } catch (error) {
    return { ok: false, code: "kv_error", message: "삭제하지 못했습니다." };
  }
}
