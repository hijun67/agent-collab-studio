/* Agent Collab Studio v4.0.0 | 콘텐츠 스튜디오 공용 규칙
 *
 *  - 추천(/api/recommend)과 제작(/api/produce)이 함께 쓰는 포맷 정의·프롬프트·검증.
 *  - 고정 템플릿/결정론적 대체물은 만들지 않는다. 여기서 만드는 것은 AI에게 보낼 지시문과
 *    AI 응답을 검사하는 규칙뿐이며, 검사를 통과하지 못한 응답은 같은 AI에 한 번 더 묻고
 *    그래도 실패하면 오류로 돌려준다.
 *  - 사용자 키 우선순위: 요청 본문 키 > KV 에 암호화 저장된 키 > 서버 환경변수 키.
 */
import { collectKeys, providerById, providerLabel } from "./_aiPool.js";
import { hasForeignScript, hasHangul } from "./_collab.js";
import { storedKeys } from "./_vault.js";

/* 한국어 콘텐츠에 섞이면 안 되는 문자 — 한자·가나·베트남어(_collab) + 키릴·그리스·아랍·히브리·태국·인도계 문자.
 * 2026-12-11 실측: Workers AI 가 "пошаг"(러시아어)을 섞어 내보내는 사례가 있어 범위를 넓혔다. */
const NON_KOREAN_RANGES = /[\u0370-\u03FF\u0400-\u052F\u0530-\u058F\u0590-\u05FF\u0600-\u06FF\u0700-\u074F\u0900-\u0D7F\u0E00-\u0E7F\u10A0-\u10FF]/;
export function hasNonKoreanScript(text) {
  const body = String(text || "");
  return NON_KOREAN_RANGES.test(body) || hasForeignScript(body);
}

export const FORMATS = {
  blog: { id: "blog", label: "블로그 글", emoji: "📝", note: "제목·소제목·본문 구조" },
  cardnews: { id: "cardnews", label: "카드뉴스", emoji: "🖼️", note: "5~8장 슬라이드" },
  shorts: { id: "shorts", label: "쇼츠 대본", emoji: "🎬", note: "컷별 시간·장면·나레이션" },
  sns: { id: "sns", label: "SNS 포스트", emoji: "💬", note: "본문·해시태그" },
  webapp: { id: "webapp", label: "미니 웹앱", emoji: "🧩", note: "실행되는 앱 (미리보기·ZIP)" },
};

export const FORMAT_IDS = Object.keys(FORMATS);
export const ENGINES = ["workers-ai", "groq", "gemini", "openrouter", "cerebras", "mistral", "ollama"];

/* 날짜만으로는 계절 키워드가 약하므로, 주제를 비웠을 때 AI 에게 줄 참고 씨앗(결과물 아님). */
const TREND_SEEDS = {
  1: ["새해 계획", "연말정산 환급", "겨울 건강", "1월 재테크"],
  2: ["설 연휴", "명절 선물", "겨울방학", "2월 부동산"],
  3: ["봄맞이 정리", "새 학기", "3월 이사", "꽃놀이"],
  4: ["4월 벚꽃", "종합소득세", "봄 나들이", "중고거래"],
  5: ["가정의 달", "5월 여행", "어버이날", "반려동물"],
  6: ["장마 준비", "여름 휴가", "6월 재테크", "냉방비"],
  7: ["여름방학", "휴가철", "7월 전기요금", "물놀이"],
  8: ["말복 건강", "8월 여행", "개학 준비", "태풍 대비"],
  9: ["추석", "9월 환절기", "가을 이사", "독서"],
  10: ["가을 여행", "10월 축제", "김장 준비", "재테크 점검"],
  11: ["수능", "11월 블랙프라이데이", "겨울 준비", "연말정산 미리보기"],
  12: ["연말정산", "크리스마스", "2027 새해 계획", "12월 결산"],
};

export function seasonSeeds(date) {
  const month = new Date(date || Date.now()).getMonth() + 1;
  return (TREND_SEEDS[month] || []).slice();
}

export function cleanText(value, max) {
  return String(value === null || value === undefined ? "" : value)
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "")
    .replace(/\r\n?/g, "\n")
    .trim()
    .slice(0, max);
}

export function cleanLine(value, max) {
  return cleanText(value, max).replace(/\s+/g, " ");
}

export function normalizeFormat(value) {
  const id = String(value || "").trim().toLowerCase();
  if (id === "all" || id === "전체") return "all";
  return FORMATS[id] ? id : "";
}

export function formatLabel(id) {
  if (normalizeFormat(id) === "all") return "전체 포맷";
  const def = FORMATS[id];
  return def ? def.label : String(id || "");
}

export function normalizeEngine(id) {
  const value = String(id || "").trim().toLowerCase();
  return ENGINES.includes(value) ? value : "";
}

/** 요청 본문 키 > KV 저장 키 > 서버 환경변수 키. */
export async function resolveKeys(env, session, body) {
  const envKeys = collectKeys({}, env);
  const stored = await storedKeys(env, session);
  const bodyKeys = collectKeys(body && body.keys ? { keys: body.keys } : {}, {});
  return Object.assign({}, envKeys, stored, bodyKeys);
}

export function engineBadge(provider, model) {
  const def = providerById(provider);
  return (def ? def.short || def.label : providerLabel(provider) || String(provider || "")) + (model ? " · " + model : "");
}

/* ────────────────────────── 추천 ────────────────────────── */

export function recommendMessages(input) {
  const topic = cleanLine(input && input.topic, 160);
  const format = normalizeFormat(input && input.format) || "all";
  const tool = cleanLine(input && input.tool, 60);
  const count = Math.max(4, Math.min(6, Number(input && input.count) || 6));
  const now = new Date();
  const dateText = now.getFullYear() + "년 " + (now.getMonth() + 1) + "월 " + now.getDate() + "일";
  const seeds = topic ? [] : seasonSeeds(now);
  const formatLine = format === "all"
    ? "포맷은 blog(블로그 글)·cardnews(카드뉴스)·shorts(쇼츠 대본)·sns(SNS 포스트)·webapp(미니 웹앱) 중에서 섞어도 됩니다. 만들기 쉬운 것부터 고르세요."
    : "모든 카드는 반드시 " + format + "(" + formatLabel(format) + ") 포맷이어야 합니다.";
  const seedLine = seeds.length ? "참고 키워드(오늘 날짜 기준 계절 이슈): " + seeds.join(", ") + " — 이 중에서 고르거나 더 좋은 것을 골라도 됩니다." : "";
  const toolLine = tool ? "사용 도구 참고: " + tool + " (이 도구로 작업할 때 어울리는 방식으로 기획)" : "";

  return [
    {
      role: "system",
      content:
        "너는 한국어 콘텐츠 기획자다. 실제로 바로 제작할 수 있는 구체적인 기획만 낸다. " +
        "설명·인사·머리말 없이 JSON 하나만 출력한다. 모든 문장은 한국어로 쓴다. 한자·중국어·일본어·베트남어·러시아어(키릴) 글자를 섞지 않는다.",
    },
    {
      role: "user",
      content:
        "오늘 날짜: " + dateText + "\n" +
        "주제/키워드: " + (topic || "비어 있음 — 아래 참고 키워드나 지금 한국에서 통할 만한 주제") + "\n" +
        (seedLine ? seedLine + "\n" : "") +
        (toolLine ? toolLine + "\n" : "") +
        "원하는 포맷: " + formatLine + "\n" +
        "카드 수: " + count + "개\n" +
        "조건:\n" +
        "- 서로 확실히 다른 각도(실용 정보 / 비교·정리 / 이야기·사례 / 초보자 안내 / 최신 흐름)로 만든다.\n" +
        "- title 은 28~55자. 구체적인 대상·상황·숫자를 넣고, '새로운 시작'·'기술의 발전' 같은 추상 제목은 금지.\n" +
        "- summary 는 60~140자, 무엇을 누구에게 어떤 방식으로 다루는지 구체적으로. '~에 대한 이야기' 같은 빈 문장 금지.\n" +
        "- audience 는 40자 이내(누구를 위한 글인지), angle 은 100자 이내(차별화 포인트).\n" +
        (format === "all" ? "- format 은 최소 3가지 종류를 섞는다(같은 포맷으로만 채우지 않는다).\n" : "") +
        "- engine 은 gemini, workers-ai, openrouter, groq, cerebras, mistral 중 하나로 적는다.\n" +
        '- 출력 형식: {"cards":[{"title":"...","summary":"...","format":"blog","audience":"...","angle":"...","engine":"gemini"}]}',
    },
  ];
}

export function normalizeCards(parsed, forcedFormat) {
  const list = parsed && Array.isArray(parsed.cards) ? parsed.cards : Array.isArray(parsed) ? parsed : [];
  const out = [];
  for (const item of list) {
    if (!item || typeof item !== "object") continue;
    const title = cleanLine(item.title || item.name, 90);
    if (!title) continue;
    /* 한국어 콘텐츠 사이트 — 한자·가나·베트남어가 섞인 카드는 쓰지 않는다(수리 요청으로 다시 묻는다). */
    if (!hasHangul(title) || hasNonKoreanScript([title, item.summary, item.angle, item.audience].map((v) => String(v || "")).join(" "))) continue;
    const summary = cleanLine(item.summary || item.one || item.description, 200);
    /* 품질 가드 — 너무 짧은 제목이나 "~에 대한 이야기" 같은 빈 요약은 다시 묻는다. */
    if (title.length < 8) continue;
    if (summary.length < 12 || /에\s*대한\s*(이야기|설명)\s*\.?$/.test(summary)) continue;
    const rawFormat = normalizeFormat(item.format);
    const format = normalizeFormat(forcedFormat) && normalizeFormat(forcedFormat) !== "all"
      ? normalizeFormat(forcedFormat)
      : rawFormat && rawFormat !== "all" ? rawFormat : "blog";
    out.push({
      id: "c" + (out.length + 1),
      title,
      summary,
      format,
      audience: cleanLine(item.audience || item.target, 60),
      angle: cleanLine(item.angle || item.point, 140),
      engine: normalizeEngine(item.engine),
    });
    if (out.length >= 6) break;
  }
  return out;
}

export function recommendRepair() {
  return [
    { role: "system", content: "너는 JSON 만 출력하는 기획자다. 설명 없이 JSON 하나만." },
    {
      role: "user",
      content:
        '위 응답이 형식이나 품질 조건을 만족하지 못했습니다. 아래 조건으로 카드 6개를 다시 출력하세요. ' +
        'title 은 28~55자로 구체적으로("새로운 시작" 같은 추상 제목 금지), summary 는 60~140자로 무엇을 어떻게 다루는지 구체적으로, ' +
        '포맷은 blog·cardnews·shorts·sns·webapp 중 최소 3가지를 섞으세요. ' +
        '{"cards":[{"title":"...","summary":"...","format":"blog","audience":"...","angle":"...","engine":"gemini"}]}',
    },
  ];
}

/* ────────────────────────── 제작 ────────────────────────── */

const FORMAT_RULES = {
  blog:
    '{"title":"제목","subtitle":"한 줄 부제","sections":[{"heading":"소제목","body":"본문 2~4문단"}],"conclusion":"맺음말","tags":["태그1","태그2","태그3"]}\n' +
    "sections 는 4개 이상, 각 body 는 120자 이상. 실제 읽을 수 있는 완성된 글이어야 하며 목록만 늘어놓지 않는다.",
  cardnews:
    '{"title":"카드뉴스 제목","slides":[{"no":1,"headline":"한 줄 제목","body":"2~3문장 설명","imagePrompt":"영문 장면 묘사"}],"caption":"게시용 캡션","tags":["태그1","태그2"]}\n' +
    "slides 는 5~8장, 각 body 는 30~140자, imagePrompt 는 사진 같은 영문 장면 묘사(사람 얼굴 클로즈업 금지).",
  shorts:
    '{"title":"영상 제목","hook":"첫 3초 훅","scenes":[{"time":"0-3s","scene":"화면 묘사","narration":"나레이션","caption":"자막"}],"cta":"마지막 유도 문구","tags":["태그1","태그2"]}\n' +
    "scenes 는 5~8컷, 전체 30~50초 분량, narration 은 말하듯 자연스럽게.",
  sns:
    '{"title":"포스트 제목(내부용)","body":"본문","hashtags":["#태그1","#태그2"]}\n' +
    "body 는 200~600자, 줄바꿈 포함, hashtags 는 5~10개(# 포함).",
  webapp:
    '{"name":"앱 이름(영문 소문자)","title":"앱 제목","summary":"한 줄 소개","goal":"앱이 해결하는 목표 한 문장","context":"사용자·화면·기능 요약","deliverable":"만들 화면과 동작 목록","features":["기능1","기능2","기능3"]}\n' +
    "features 는 4~7개, 실제로 만들 수 있는 기능만.",
};

export function produceMessages(input) {
  const card = input && input.card && typeof input.card === "object" ? input.card : {};
  const topic = cleanLine(input && input.topic, 160);
  const format = normalizeFormat(input && input.format || card.format) || "blog";
  const tone = cleanLine(input && input.tone, 40);
  const tool = cleanLine(input && input.tool, 60);
  const def = FORMATS[format] || FORMATS.blog;
  const outline =
    "기획 제목: " + cleanLine(card.title, 120) + "\n" +
    "한 줄 요약: " + cleanLine(card.summary, 200) + "\n" +
    "타깃 독자: " + (cleanLine(card.audience, 60) || "일반 독자") + "\n" +
    "차별화 포인트: " + (cleanLine(card.angle, 140) || "실용적으로 정리") + "\n" +
    (topic ? "전체 주제: " + topic + "\n" : "") +
    (tool ? "참고 도구: " + tool + "\n" : "");

  return [
    {
      role: "system",
      content:
        "너는 한국어 콘텐츠 제작자다. 주어진 기획을 실제로 완성된 결과물로 만든다. " +
        "설명·머리말 없이 JSON 하나만 출력한다. 사실을 지어내지 말고, 확실하지 않은 수치·날짜는 쓰지 않는다.",
    },
    {
      role: "user",
      content:
        outline +
        "만들 포맷: " + def.label + " (" + def.note + ")\n" +
        (tone ? "톤: " + tone + "\n" : "") +
        "지금 바로 게시·사용할 수 있는 완성본을 만드세요.\n" +
        "출력 JSON 스키마:\n" + FORMAT_RULES[format],
    },
  ];
}

export function produceRepair(format) {
  const key = normalizeFormat(format) || "blog";
  return [
    { role: "system", content: "너는 JSON 만 출력하는 제작자다. 설명 없이 JSON 하나만." },
    {
      role: "user",
      content:
        "위 응답이 지정한 JSON 스키마와 맞지 않았습니다. 같은 내용을 아래 스키마로만 다시 출력하세요.\n" + FORMAT_RULES[key],
    },
  ];
}

function splitParagraphs(text) {
  return String(text || "")
    .split(/\n{2,}|\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

/** 포맷별 검증 + 정규화. 실패하면 {ok:false}. */
export function normalizeProduction(parsed, format) {
  const data = parsed && typeof parsed === "object" ? parsed : null;
  if (!data) return { ok: false, reason: "JSON 아님" };
  const id = normalizeFormat(format) || "blog";

  if (id === "blog") {
    const sections = (Array.isArray(data.sections) ? data.sections : [])
      .map((s) => ({
        heading: cleanLine(s && s.heading, 120),
        body: cleanText(s && s.body, 4000),
      }))
      .filter((s) => s.heading && s.body.length >= 40);
    if (sections.length < 3) return { ok: false, reason: "본문 섹션 부족" };
    const title = cleanLine(data.title, 140) || "제목 없음";
    const joined = title + " " + sections.map((s) => s.heading + " " + s.body).join(" ") + " " + (data.conclusion || "");
    if (hasNonKoreanScript(joined)) return { ok: false, reason: "외국어 섞임" };
    return {
      ok: true,
      data: {
        title,
        subtitle: cleanLine(data.subtitle || data.lead, 200),
        sections: sections.slice(0, 8),
        conclusion: cleanText(data.conclusion || data.outro, 3000),
        tags: (Array.isArray(data.tags) ? data.tags : []).map((t) => cleanLine(t, 24)).filter(Boolean).slice(0, 10),
      },
    };
  }

  if (id === "cardnews") {
    const slides = (Array.isArray(data.slides) ? data.slides : [])
      .map((s, i) => ({
        no: Number(s && s.no) || i + 1,
        headline: cleanLine(s && (s.headline || s.title), 90),
        body: cleanText(s && s.body, 600),
        imagePrompt: cleanLine(s && (s.imagePrompt || s.prompt), 400),
      }))
      .filter((s) => s.headline && s.body.length >= 10);
    if (slides.length < 4) return { ok: false, reason: "슬라이드 부족" };
    const joined = cleanLine(data.title, 120) + " " + slides.map((s) => s.headline + " " + s.body).join(" ") + " " + String(data.caption || "");
    if (hasNonKoreanScript(joined)) return { ok: false, reason: "외국어 섞임" };
    return {
      ok: true,
      data: {
        title: cleanLine(data.title, 120) || "카드뉴스",
        slides: slides.slice(0, 8).map((s, i) => Object.assign({}, s, { no: i + 1 })),
        caption: cleanText(data.caption, 800),
        tags: (Array.isArray(data.tags) ? data.tags : []).map((t) => cleanLine(t, 24)).filter(Boolean).slice(0, 10),
      },
    };
  }

  if (id === "shorts") {
    const scenes = (Array.isArray(data.scenes) ? data.scenes : [])
      .map((s) => ({
        time: cleanLine(s && s.time, 24),
        scene: cleanLine(s && (s.scene || s.visual), 200),
        narration: cleanText(s && (s.narration || s.script), 500),
        caption: cleanLine(s && (s.caption || s.subtitle), 140),
      }))
      .filter((s) => (s.narration && s.narration.length >= 8) || (s.scene && s.caption));
    if (scenes.length < 4) return { ok: false, reason: "장면 부족" };
    const joined = cleanLine(data.title, 140) + " " + scenes.map((s) => s.scene + " " + s.narration + " " + s.caption).join(" ");
    if (hasNonKoreanScript(joined)) return { ok: false, reason: "외국어 섞임" };
    return {
      ok: true,
      data: {
        title: cleanLine(data.title, 140) || "쇼츠 대본",
        hook: cleanText(data.hook, 300),
        scenes: scenes.slice(0, 10),
        cta: cleanText(data.cta, 300),
        tags: (Array.isArray(data.tags) ? data.tags : []).map((t) => cleanLine(t, 24)).filter(Boolean).slice(0, 10),
      },
    };
  }

  if (id === "sns") {
    const body = cleanText(data.body || data.text, 4000);
    if (body.length < 60) return { ok: false, reason: "본문 부족" };
    if (hasNonKoreanScript(body)) return { ok: false, reason: "외국어 섞임" };
    const hashtags = (Array.isArray(data.hashtags) ? data.hashtags : String(data.hashtags || "").split(/[\s,]+/))
      .map((t) => cleanLine(t, 30))
      .map((t) => (t && t[0] !== "#" ? "#" + t.replace(/^#+/, "") : t))
      .filter((t) => t && t.length > 1)
      .slice(0, 12);
    return {
      ok: true,
      data: {
        title: cleanLine(data.title, 140) || "SNS 포스트",
        body,
        hashtags,
      },
    };
  }

  /* webapp */
  const features = (Array.isArray(data.features) ? data.features : []).map((f) => cleanLine(f, 80)).filter(Boolean).slice(0, 8);
  const title = cleanLine(data.title || data.name, 120);
  if (!title || features.length < 2) return { ok: false, reason: "앱 기획 부족" };
  if (hasNonKoreanScript([title, data.summary, data.goal, data.context, features.join(" ")].map((v) => String(v || "")).join(" "))) {
    return { ok: false, reason: "외국어 섞임" };
  }
  return {
    ok: true,
    data: {
      name: cleanLine(data.name, 40).replace(/[^a-z0-9-]/gi, "").toLowerCase() || "content-app",
      title,
      summary: cleanLine(data.summary, 300),
      goal: cleanText(data.goal, 400),
      context: cleanText(data.context, 800),
      deliverable: cleanLine(data.deliverable, 400),
      features,
    },
  };
}

/** 제작 결과 → 복사·다운로드용 마크다운. */
export function buildMarkdown(format, content, meta) {
  const id = normalizeFormat(format) || "blog";
  const m = meta || {};
  const head = [];
  if (id === "blog") {
    head.push("# " + content.title);
    if (content.subtitle) head.push("\n> " + content.subtitle);
    for (const section of content.sections) head.push("\n## " + section.heading + "\n\n" + section.body);
    if (content.conclusion) head.push("\n## 맺음말\n\n" + content.conclusion);
    if (content.tags.length) head.push("\n태그: " + content.tags.join(", "));
    return head.join("\n");
  }
  if (id === "cardnews") {
    head.push("# " + content.title);
    for (const slide of content.slides) {
      head.push("\n## " + slide.no + ". " + slide.headline + "\n\n" + slide.body);
      if (slide.imagePrompt) head.push("\n> 이미지 프롬프트: " + slide.imagePrompt);
    }
    if (content.caption) head.push("\n## 캡션\n\n" + content.caption);
    if (content.tags.length) head.push("\n태그: " + content.tags.join(", "));
    return head.join("\n");
  }
  if (id === "shorts") {
    head.push("# " + content.title);
    if (content.hook) head.push("\n**훅(0~3초)**: " + content.hook);
    head.push("\n| 시간 | 장면 | 나레이션 | 자막 |\n| --- | --- | --- | --- |");
    for (const scene of content.scenes) {
      const cell = (v) => String(v || "").replace(/\|/g, "\\|").replace(/\n/g, " ");
      head.push("| " + cell(scene.time) + " | " + cell(scene.scene) + " | " + cell(scene.narration) + " | " + cell(scene.caption) + " |");
    }
    if (content.cta) head.push("\n**마무리**: " + content.cta);
    if (content.tags.length) head.push("\n태그: " + content.tags.join(", "));
    return head.join("\n");
  }
  if (id === "sns") {
    head.push("# " + content.title + "\n\n" + content.body);
    if (content.hashtags.length) head.push("\n" + content.hashtags.join(" "));
    return head.join("\n");
  }
  head.push("# " + content.title);
  if (content.summary) head.push("\n" + content.summary);
  if (content.goal) head.push("\n**목표**: " + content.goal);
  if (content.context) head.push("\n**사용자·화면**: " + content.context);
  if (content.deliverable) head.push("\n**만들 것**: " + content.deliverable);
  if (content.features.length) head.push("\n## 기능\n" + content.features.map((f) => "- " + f).join("\n"));
  if (m.provider) head.push("\n---\n제작: " + engineBadge(m.provider, m.model) + (m.saved ? " · 내 제작함 저장" : ""));
  return head.join("\n");
}

/** 미니 웹앱 결과 → /api/generate-project 에 넘길 mission. */
export function webappMission(content, card) {
  return {
    title: content.title,
    goal: content.goal || cleanLine(card && card.summary, 200) || content.summary,
    context: [content.context, content.deliverable, "기능: " + content.features.join(", ")].filter(Boolean).join(" / "),
    audience: cleanLine(card && card.audience, 80),
    deliverable: content.deliverable || "동작하는 미니 웹앱",
  };
}
