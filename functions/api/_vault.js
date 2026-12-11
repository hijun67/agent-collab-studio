/* Agent Collab Studio v4.0.0 | 사용자 AI 키 보관 (KV · AES-GCM)
 *
 *  - 로그인(회원·게스트) 사용자가 [API 키 연결]로 넣은 키를 KV 프로필의 apiKeys 에
 *    AES-GCM 으로 암호화해 저장한다. 평문은 KV·응답 어디에도 남기지 않는다.
 *  - 암호 키는 SESSION_SECRET 에서 SHA-256 으로 파생한다(별도 시크릿 등록 불필요).
 *    SESSION_SECRET 이 없으면 저장하지 않고 "세션 유지"만 안내한다.
 *  - 화면에는 힌트(끝 4자리)만 돌려준다.
 */
import { loadProfile, saveProfile } from "./auth/_session.js";

const enc = new TextEncoder();
const dec = new TextDecoder();

async function vaultKey(env) {
  const secret = (env && (env.SESSION_SECRET || env.AUTH_SESSION_SECRET)) || "";
  if (!secret) return null;
  const digest = await crypto.subtle.digest("SHA-256", enc.encode("acs.vault.v1:" + secret));
  return crypto.subtle.importKey("raw", digest, { name: "AES-GCM" }, false, ["encrypt", "decrypt"]);
}

function toB64(bytes) {
  let bin = "";
  const view = new Uint8Array(bytes);
  for (let i = 0; i < view.length; i += 1) bin += String.fromCharCode(view[i]);
  return btoa(bin);
}

function fromB64(text) {
  const bin = atob(String(text || ""));
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i += 1) out[i] = bin.charCodeAt(i);
  return out;
}

/** 키 끝 4자리만 보이는 힌트. */
export function keyHint(key) {
  const value = String(key || "");
  if (!value) return "";
  const tail = value.slice(-4);
  return value.length > 8 ? "…" + tail : tail;
}

export async function sealKey(env, plain) {
  const key = await vaultKey(env);
  if (!key) return "";
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const cipher = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, enc.encode(String(plain)));
  return "v1." + toB64(iv) + "." + toB64(cipher);
}

export async function openKey(env, blob) {
  const text = String(blob || "");
  if (!text.startsWith("v1.")) return "";
  const parts = text.split(".");
  if (parts.length !== 3) return "";
  const key = await vaultKey(env);
  if (!key) return "";
  try {
    const plain = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: fromB64(parts[1]) },
      key,
      fromB64(parts[2])
    );
    return dec.decode(plain);
  } catch (error) {
    return "";
  }
}

/** 저장된 키 목록(화면용 — 평문 없음). */
export async function listStoredKeys(env, session) {
  if (!session) return [];
  const profile = await loadProfile(env, session);
  const saved = profile && profile.apiKeys && typeof profile.apiKeys === "object" ? profile.apiKeys : {};
  return Object.keys(saved)
    .map((id) => ({ id, hint: saved[id] && saved[id].hint ? saved[id].hint : "", at: saved[id] && saved[id].at ? saved[id].at : "" }))
    .filter((row) => row.id);
}

/** 저장된 키를 복호화해 buildAttempts 용 keys 맵으로. */
export async function storedKeys(env, session) {
  const out = {};
  if (!session) return out;
  const profile = await loadProfile(env, session);
  const saved = profile && profile.apiKeys && typeof profile.apiKeys === "object" ? profile.apiKeys : {};
  for (const id of Object.keys(saved)) {
    const blob = saved[id] && saved[id].enc ? saved[id].enc : "";
    if (!blob) continue;
    const plain = await openKey(env, blob);
    if (plain) out[id] = { key: plain.slice(0, 400), source: "user" };
  }
  return out;
}

export async function saveUserKey(env, session, providerId, plain) {
  const id = String(providerId || "").toLowerCase().slice(0, 40);
  const value = String(plain || "").trim().slice(0, 400);
  if (!id || !value) return { ok: false, code: "empty_key", message: "프로바이더와 키를 확인해 주세요." };
  const sealed = await sealKey(env, value);
  if (!sealed) return { ok: false, code: "no_secret", message: "서버 세션 키(SESSION_SECRET)가 없어 암호화 저장을 할 수 없습니다. 이 브라우저에만 저장됩니다." };
  const profile = await loadProfile(env, session);
  const apiKeys = profile && profile.apiKeys && typeof profile.apiKeys === "object" ? Object.assign({}, profile.apiKeys) : {};
  apiKeys[id] = { enc: sealed, hint: keyHint(value), at: new Date().toISOString() };
  const saved = await saveProfile(env, session, { apiKeys });
  if (!saved) return { ok: false, code: "kv_unavailable", message: "보관함(KV)에 저장하지 못했습니다." };
  return { ok: true, provider: id, hint: apiKeys[id].hint };
}

export async function deleteUserKey(env, session, providerId) {
  const id = String(providerId || "").toLowerCase().slice(0, 40);
  const profile = await loadProfile(env, session);
  const apiKeys = profile && profile.apiKeys && typeof profile.apiKeys === "object" ? Object.assign({}, profile.apiKeys) : {};
  if (!id || !apiKeys[id]) return { ok: false, code: "not_found", message: "저장된 키가 없습니다." };
  delete apiKeys[id];
  await saveProfile(env, session, { apiKeys });
  return { ok: true, provider: id };
}
