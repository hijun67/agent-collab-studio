/* Agent Collab Studio v3.11.0 — 무료 에이전트 카탈로그 검증 (의존성 없음)
 *
 *   실행: node --test tests/
 *
 *  검증 범위
 *   0) 버전·갱신일·도구 수(84)와 팀 투입 가능 수(80)
 *   0-C) 12-12 신규 1종(Crush)과 갱신 2건(Hermes 1.0.1·1.0.2 · Copilot programmatic tool calling)
 *   0-B) 12-11 신규 3종(Lumo Code·MiniMax Code·Cloudflare security-audit)과 갱신 2건(Antigravity 1.5.27·1.5.28·OpenCode 2.5.0·2.5.1)
 *   0-A) 12-10 신규 4종(Meta Muse·Freebuff Buffy·Hermes Agent·Domyn Agents)과 갱신 3건(Antigravity 1.5.26·OpenCode 2.4.6·OpenRouter Muse Ember 1.1)
 *   0-0) 12-09 신규 4종(Openpals·OpenBorg·Hotline·Vesper)
 *   0-1) 12-08 신규 2종(ScoutCode Scout·Dial)과 갱신 2건(Devin SWE-2.1 무료 종료·Copilot Fusion)
 *   1) 버전·갱신일·도구 수(70)와 팀 투입 가능 수(66)
 *   1-1) 12-07 신규 4종(Mistral Vibe·OpenAgents Desktop·Friday·opsh)과 갱신 없음
 *   1-2) 12-06 신규 4종(OpenClaw·OpenHands·CCode·TradingAgents)과 갱신 5건(Antigravity 1.5.25·OpenCode 2.4.5·GAIA 0.27.2·Devin SWE-2.1·OpenRouter Tinsel Alpha)
 *   2) id 중복·필수 필드·유형(cat)·역할(role) 정합성
 *   2-1) 12-05 신규 5종(Orca·OpenWorker·SoduWork·Otari·Qwen Code + Qwen4)과 갱신 5건(코덱스 0.174·Antigravity 1.5.24·Kiro 보안·OpenCode 2.4.5·Grok Build 무료 범위)
 *   3) 12-04 신규 5종(Rex·Cindy·Dulus·Strands harness·Vercel AI Gateway)과 갱신 5건(코덱스 0.173·Kiro 기억·OpenRouter·OpenCode 2.4.4·Antigravity CLI)
 *   4) 12-03 신규 4종(MolmoWeb 2·Freehand·Resident·UniEmployee)과 갱신 3건(제미나이 태스크 190개국·Kiro Ergo 프리뷰·Browser Use 1.0.11)
 *   4) 12-02 신규 4종(Octop·Cubebot·Seira·DR Tulu 2)과 갱신 3건(Kiro 공유 크루·Codex 무료 포함·Antigravity 2.37.0)
 *   5) 12-01 신규 4종(AI:GO 2.0·MinGent·Janus·Symphony)과 갱신 4건(Cursor→Grok Build·Copilot·Antigravity·OpenRouter)
 *   6) 이전 반영분(11-30 신규 7종, 11-29 KittyBrowser·Kitesurf, 11-28 Loors·Browser Use 1.0, 11-27, 11-26, Jules 종료)
 *   7) agents-catalog.json → agents-catalog.js 사본 동기화
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url)) + "/..";
const catalog = JSON.parse(readFileSync(join(root, "agents-catalog.json"), "utf8"));
const byId = Object.fromEntries(catalog.tools.map((t) => [t.id, t]));
const CATS = ["assistant", "coding", "browser", "local"];
const ISO_DAY = /^\d{4}-\d{2}-\d{2}$/;

test("카탈로그 — v3.12.0 · 2026-12-12 · 84종(팀 투입 80종)", () => {
  assert.equal(catalog.version, "3.12.0");
  assert.equal(catalog.updated, "2026-12-12");
  assert.equal(catalog.tools.length, 84);
  assert.equal(catalog.tools.filter((t) => t.injectable).length, 80);
  assert.equal(catalog.tools.filter((t) => !t.injectable).length, 4);
  assert.match(catalog.note, /84개/);
});

test("카탈로그 — 유형 분포 개인비서 16 · 코딩 30 · 브라우저 11 · 로컬·멀티 27", () => {
  const count = (cat) => catalog.tools.filter((t) => t.cat === cat).length;
  assert.deepEqual({
    assistant: count("assistant"),
    coding: count("coding"),
    browser: count("browser"),
    local: count("local"),
  }, { assistant: 16, coding: 30, browser: 11, local: 27 });
  assert.equal(catalog.tools.filter((t) => t.free === "partial").length, 27, "무료 범위 제한 27개");
});

test("카탈로그 — id 중복 없고 필수 필드·유형·역할이 맞는다", () => {
  const ids = catalog.tools.map((t) => t.id);
  assert.equal(new Set(ids).size, ids.length, "id 는 유일해야 한다");
  const roleIds = new Set(catalog.roles.map((r) => r.id));
  assert.equal(catalog.roles.length, 11);
  for (const t of catalog.tools) {
    assert.ok(t.id && /^[a-z0-9-]+$/.test(t.id), t.id + ": id 형식");
    assert.ok(t.name && t.en, t.id + ": name/en");
    assert.ok(CATS.includes(t.cat), t.id + ": cat " + t.cat);
    assert.ok(roleIds.has(t.role), t.id + ": role " + t.role + " 이 roles 에 없다");
    assert.ok(["free", "partial"].includes(t.free), t.id + ": free");
    assert.ok(t.badge && t.one && t.scope, t.id + ": badge/one/scope");
    assert.match(t.color, /^#[0-9a-f]{6}$/i, t.id + ": color");
    assert.ok(t.initial && t.initial.length <= 2, t.id + ": initial");
    assert.ok(t.mission && t.mission.title && t.mission.goal && t.mission.context, t.id + ": mission");
    if (t.source) assert.match(t.source, /^https:\/\//, t.id + ": source");
    if (t.status) assert.ok(t.status.tone && t.status.label, t.id + ": status");
  }
  const newIds = ["crush", "lumo", "minimax-code", "security-audit", "junie", "omi-cli", "aira", "qm", "gaia", "webbrain", "agentiloop", "aigo", "mingent", "janus", "symphony", "octop", "cubebot", "seira", "dr-tulu2", "molmoweb2", "freehand", "resident", "uniemployee", "rex", "cindy", "dulus", "strands-harness", "vercel-ai-gateway", "orca", "openworker", "soduwork", "otari", "qwen-code", "openclaw", "openhands", "ccode", "tradingagents", "vibe", "openagents-desktop", "friday", "opsh", "scoutcode", "dial", "openpals", "openborg", "hotline", "vesper", "muse", "freebuff", "hermes", "domyn"];
  const newInitials = newIds.map((id) => byId[id].initial);
  assert.equal(new Set(newInitials).size, newInitials.length, "신규 종의 initial 은 서로 달라야 한다");
  const oldInitials = catalog.tools.filter((t) => !newIds.includes(t.id)).map((t) => t.initial);
  for (const init of newInitials) assert.ok(!oldInitials.includes(init), "신규 initial " + init + " 이 기존 카드와 겹친다");
});

test("카탈로그 — 12-06 신규 OpenClaw가 내 채팅으로 부르는 무료 로컬 비서로 들어갔다", () => {
  const t = byId.openclaw;
  assert.ok(t, "openclaw 항목이 없다");
  assert.equal(t.cat, "assistant", "openclaw: cat");
  assert.equal(t.role, "exec", "openclaw: role");
  assert.equal(t.free, "free", "openclaw: 무료 오픈소스");
  assert.equal(t.injectable, true, "openclaw: 팀 투입 가능");
  assert.match(t.scope, /MIT/, "openclaw: 라이선스");
  assert.match(t.scope, /유료 티어·호스팅 서비스·토큰이 없음/, "openclaw: 유료 티어 없음");
  assert.match(t.scope, /v2026\.12\.3/, "openclaw: 릴리스");
  assert.match(t.scope, /Gemini 4 Live/, "openclaw: Talk 모델");
  assert.match(t.scope, /20개 이상 채널/, "openclaw: 채널 수");
  assert.match(t.scope, /openclaw onboard --install-daemon/, "openclaw: 설치 명령");
  assert.match(t.scope, /호스트에서 실행되므로/, "openclaw: 보안 주의");
  assert.equal(t.source, "https://openclaw.ai/", "openclaw: 공식 출처");
});

test("카탈로그 — 12-06 신규 OpenHands가 94.9k★ 개발 에이전트로 들어갔다", () => {
  const t = byId.openhands;
  assert.ok(t, "openhands 항목이 없다");
  assert.equal(t.cat, "coding", "openhands: cat");
  assert.equal(t.role, "code", "openhands: role");
  assert.equal(t.free, "partial", "openhands: 모델 비용 별도");
  assert.equal(t.injectable, true, "openhands: 팀 투입 가능");
  assert.match(t.scope, /MIT/, "openhands: 라이선스");
  assert.match(t.scope, /94,922/, "openhands: GitHub 스타");
  assert.match(t.scope, /v1\.49\.0/, "openhands: 릴리스");
  assert.match(t.scope, /Agent Canvas/, "openhands: 데스크톱 앱");
  assert.match(t.scope, /xattr -dr com\.apple\.quarantine/, "openhands: macOS 경고 해제");
  assert.equal(t.source, "https://github.com/OpenHands/OpenHands", "openhands: 공식 출처");
});

test("카탈로그 — 12-06 신규 CCode가 매달 $10 무료 크레딧 코딩 에이전트로 들어갔다", () => {
  const t = byId.ccode;
  assert.ok(t, "ccode 항목이 없다");
  assert.equal(t.cat, "coding", "ccode: cat");
  assert.equal(t.role, "code", "ccode: role");
  assert.equal(t.free, "free", "ccode: 무료 플랜");
  assert.equal(t.injectable, true, "ccode: 팀 투입 가능");
  assert.match(t.scope, /매달 \$10 크레딧/, "ccode: 무료 크레딧");
  assert.match(t.scope, /7개 오픈 모델/, "ccode: 모델 수");
  assert.match(t.scope, /650요청/, "ccode: 요청 환산");
  assert.match(t.scope, /카드 불필요/, "ccode: 카드 없음");
  assert.match(t.scope, /@ccode-si\/cli/, "ccode: 설치 명령");
  assert.equal(t.source, "https://ccode.si/", "ccode: 공식 출처");
});

test("카탈로그 — 12-06 신규 TradingAgents가 출처 붙는 금융 리서치 팀으로 들어갔다", () => {
  const t = byId.tradingagents;
  assert.ok(t, "tradingagents 항목이 없다");
  assert.equal(t.cat, "local", "tradingagents: cat");
  assert.equal(t.role, "research", "tradingagents: role");
  assert.equal(t.free, "partial", "tradingagents: 모델·데이터 별도");
  assert.equal(t.injectable, true, "tradingagents: 팀 투입 가능");
  assert.match(t.scope, /Apache-2\.0/, "tradingagents: 라이선스");
  assert.match(t.scope, /125,455/, "tradingagents: GitHub 스타");
  assert.match(t.scope, /v1\.0\.2/, "tradingagents: 릴리스");
  assert.match(t.scope, /Equity Research/, "tradingagents: 전문 에이전트");
  assert.match(t.scope, /16개 내장 리서치 스킬/, "tradingagents: 스킬");
  assert.match(t.scope, /모든 수치에 출처/, "tradingagents: 출처 표기");
  assert.equal(t.source, "https://github.com/TauricResearch/TradingAgents", "tradingagents: 공식 출처");
});

test("카탈로그 — 12-06 갱신 5건(Antigravity 1.5.25·OpenCode 2.4.5·GAIA 0.27.2·Devin·OpenRouter)이 반영됐다", () => {
  const ag = byId.antigravity;
  assert.match(ag.scope, /1\.5\.25/, "antigravity: CLI 버전");
  assert.match(ag.scope, /AGY_CLI_GRAPHICS/, "antigravity: 그래픽 환경변수");
  assert.match(ag.scope, /autoReview/, "antigravity: ACP 메타데이터");
  assert.match(ag.scope, /fail-open/, "antigravity: 훅 동작 변경");

  const oc = byId.opencode;
  assert.match(oc.scope, /도구 목록을 유지하고 다음 호출에 재연결/, "opencode: MCP 재연결");
  assert.match(oc.scope, /2,048초/, "opencode: 백오프");
  assert.match(oc.scope, /mcp_resilience/, "opencode: 플래그 제거");
  assert.match(oc.scope, /질문 UI/, "opencode: 질문 UI");

  const ga = byId.gaia;
  assert.match(ga.scope, /v0\.27\.2/, "gaia: 릴리스");
  assert.match(ga.scope, /Claude Code 플러그인/, "gaia: 클로드 코드 플러그인");
  assert.match(ga.scope, /memory forget --learned/, "gaia: 기억 삭제");
  assert.equal(ga.source, "https://github.com/amd/gaia/releases/tag/v0.27.2", "gaia: 공식 출처 갱신");

  const dv = byId["devin-desktop"];
  assert.match(dv.scope, /SWE-2 Flash 무료 종료/, "devin: 종료된 무료 모델");
  assert.match(dv.scope, /2026-12-08/, "devin: 무료 종료일");

  const or = byId.openrouter;
  assert.match(or.scope, /tinsel-alpha/, "openrouter: Tinsel Alpha");
  assert.match(or.scope, /1,048,576/, "openrouter: 문맥");
});

test("카탈로그 — 12-08 신규 ScoutCode Scout가 계정 없이 하루 200회 쓰는 무료 코딩 앱으로 들어갔다", () => {
  const t = byId.scoutcode;
  assert.ok(t, "scoutcode 항목이 없다");
  assert.equal(t.cat, "coding", "scoutcode: cat");
  assert.equal(t.role, "code", "scoutcode: role");
  assert.equal(t.free, "free", "scoutcode: 무료 등급");
  assert.equal(t.injectable, true, "scoutcode: 팀 투입");
  assert.equal(t.initial, "Sc", "scoutcode: 초기값");
  assert.equal(t.source, "https://scoutcode.dev", "scoutcode: 공식 출처");
  assert.match(t.scope, /MIT/, "scoutcode: 라이선스");
  assert.match(t.scope, /계정 없이 하루 200회/, "scoutcode: 비회원 한도");
  assert.match(t.scope, /하루 400회/, "scoutcode: 계정 한도");
  assert.match(t.scope, /Qwen 3\.8 27B/, "scoutcode: 무료 모델");
  assert.match(t.scope, /Claude Haiku 5\.5/, "scoutcode: 무료 모델 2");
  assert.match(t.scope, /9개/, "scoutcode: 모델 수");
  assert.match(t.scope, /Accept edits/, "scoutcode: 승인 모드");
  assert.match(t.scope, /\.scout\/memory\.md/, "scoutcode: 프로젝트 기억");
  assert.match(t.scope, /WebView2/, "scoutcode: 창 엔진");
});

test("카탈로그 — 12-08 신규 Dial이 증거를 남기는 로컬 우선 Rust 에이전트로 들어갔다", () => {
  const t = byId.dial;
  assert.ok(t, "dial 항목이 없다");
  assert.equal(t.cat, "coding", "dial: cat");
  assert.equal(t.role, "code", "dial: role");
  assert.equal(t.free, "free", "dial: 로컬 모델 무료 경로");
  assert.equal(t.injectable, true, "dial: 팀 투입");
  assert.equal(t.initial, "Di", "dial: 초기값");
  assert.equal(t.source, "https://github.com/KiidxAtlas/dial", "dial: 공식 출처");
  assert.match(t.scope, /MIT/, "dial: 라이선스");
  assert.match(t.scope, /Rust/, "dial: 구현 언어");
  assert.match(t.scope, /\/review files/, "dial: 변경 검토");
  assert.match(t.scope, /bubblewrap/, "dial: 샌드박스");
  assert.match(t.scope, /MLX/, "dial: 로컬 추론");
  assert.match(t.scope, /LoRA/, "dial: 로컬 학습");
  assert.match(t.scope, /ACP/, "dial: 에디터 연결");
});

test("카탈로그 — 12-08 갱신 2건(Devin SWE-2.1 무료 종료·Copilot Fusion 정식 출시)이 반영됐다", () => {
  const dv = byId["devin-desktop"];
  assert.match(dv.scope, /2026-12-09부터 SWE-2\.1은/, "devin: 유료 전환");
  assert.match(dv.scope, /\$0\.50/, "devin: 입력 단가");
  assert.match(dv.scope, /2027-01-30/, "devin: 할인 종료일");
  assert.match(dv.one, /12월 8일\(태평양시간\)에 끝난다/, "devin: 한 줄 갱신");

  const cp = byId.copilot;
  assert.match(cp.scope, /2026-12-07 Copilot Fusion 정식 출시/, "copilot: Fusion GA");
  assert.match(cp.scope, /Fusion Standard·High·Max/, "copilot: 노력 단계");
  assert.match(cp.scope, /Cascade/, "copilot: 워크플로");
  assert.match(cp.scope, /17개 에이전트 중 1위/, "copilot: 순위");
  assert.match(cp.scope, /30% 할인/, "copilot: 유료 할인");
  assert.equal(cp.source, "https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/", "copilot: 공식 출처");
});

test("카탈로그 — 12-07 신규 Mistral Vibe가 Le Chat을 코딩 에이전트로 다시 만든 카드로 들어갔다", () => {
  const t = byId.vibe;
  assert.ok(t, "vibe 항목이 없다");
  assert.equal(t.cat, "coding", "vibe: cat");
  assert.equal(t.role, "ide", "vibe: role");
  assert.equal(t.free, "free", "vibe: 무료 플랜");
  assert.equal(t.injectable, true, "vibe: 팀 투입");
  assert.equal(t.initial, "Vi", "vibe: 초기값");
  assert.equal(t.source, "https://mistral.ai/products/vibe", "vibe: 공식 출처");
  assert.match(t.one, /Le Chat/, "vibe: 개명 전 이름");
  assert.match(t.scope, /2026-12-05/, "vibe: 공개일");
  assert.match(t.scope, /Apache-2\.0/, "vibe: CLI 라이선스");
  assert.match(t.scope, /Mistral Large 4/, "vibe: 모델");
  assert.match(t.scope, /Agent Client Protocol/, "vibe: ACP");
  assert.match(t.scope, /제한된 코딩 세션/, "vibe: 무료 범위");
  assert.match(t.scope, /\$14\.99/, "vibe: Pro 가격");
  assert.notEqual(t.badge, "", "vibe: 배지");
});

test("카탈로그 — 12-07 신규 OpenAgents Desktop이 로컬 Qwen4 무료 코딩 에이전트로 들어갔다", () => {
  const t = byId["openagents-desktop"];
  assert.ok(t, "openagents-desktop 항목이 없다");
  assert.equal(t.cat, "coding", "openagents: cat");
  assert.equal(t.role, "code", "openagents: role");
  assert.equal(t.free, "free", "openagents: 무료");
  assert.equal(t.injectable, true, "openagents: 팀 투입");
  assert.equal(t.initial, "Op", "openagents: 초기값");
  assert.equal(t.source, "https://openagents.com", "openagents: 공식 출처");
  assert.match(t.one, /Qwen4/, "openagents: 로컬 모델");
  assert.match(t.scope, /Apache-2\.0/, "openagents: 라이선스");
  assert.match(t.scope, /v1\.0\.0-rc11/, "openagents: 릴리스");
  assert.match(t.scope, /155개 과제/, "openagents: Terminal-Bench");
  assert.match(t.scope, /BitTorrent/, "openagents: 모델 토렌트");
  assert.match(t.scope, /오프라인/, "openagents: 오프라인");
});

test("카탈로그 — 12-07 신규 Friday가 내 CLI 에이전트를 지휘하는 MIT 오케스트레이터로 들어갔다", () => {
  const t = byId.friday;
  assert.ok(t, "friday 항목이 없다");
  assert.equal(t.cat, "local", "friday: cat");
  assert.equal(t.role, "local", "friday: role");
  assert.equal(t.free, "free", "friday: 무료");
  assert.equal(t.injectable, true, "friday: 팀 투입");
  assert.equal(t.initial, "Fr", "friday: 초기값");
  assert.match(t.source, /^https:\/\/www\.tryfridaywork\.com/, "friday: 공식 출처");
  assert.match(t.scope, /MIT/, "friday: 라이선스");
  assert.match(t.scope, /v0\.4\.12/, "friday: 릴리스");
  assert.match(t.scope, /Verified/, "friday: 검사 판정");
  assert.match(t.scope, /worktree/, "friday: 격리");
  assert.match(t.scope, /Docker 샌드박스/, "friday: 샌드박스");
  assert.match(t.scope, /20여 종/, "friday: 에이전트 수");
});

test("카탈로그 — 12-07 신규 opsh가 SSH 서버 운영 에이전트로 들어갔다", () => {
  const t = byId.opsh;
  assert.ok(t, "opsh 항목이 없다");
  assert.equal(t.cat, "local", "opsh: cat");
  assert.equal(t.role, "exec", "opsh: role");
  assert.equal(t.free, "partial", "opsh: 모델 비용 별도");
  assert.equal(t.injectable, true, "opsh: 팀 투입");
  assert.equal(t.initial, "Os", "opsh: 초기값");
  assert.equal(t.source, "https://opsh.dev/", "opsh: 공식 출처");
  assert.match(t.scope, /MIT/, "opsh: 라이선스");
  assert.match(t.scope, /읽기 전용임을 증명/, "opsh: 명령 분류");
  assert.match(t.scope, /runbook/, "opsh: runbook");
  assert.match(t.limit, /내 모델 키/, "opsh: 한도 문구");
});

test("카탈로그 — 12-05 신규 Orca가 내 구독 CLI 에이전트 함대로 들어갔다", () => {
  const t = byId.orca;
  assert.ok(t, "orca 항목이 없다");
  assert.equal(t.cat, "local", "orca: cat");
  assert.equal(t.role, "local", "orca: role");
  assert.equal(t.free, "free", "orca: 도구는 MIT 무료, 사용량은 내 구독");
  assert.equal(t.injectable, true, "orca: 팀 투입 가능");
  assert.match(t.scope, /MIT/, "orca: 라이선스");
  assert.match(t.scope, /156,446/, "orca: GitHub 스타");
  assert.match(t.scope, /2026-03-17/, "orca: 저장소 생성일");
  assert.match(t.scope, /30여 종/, "orca: 지원 CLI 수");
  assert.match(t.scope, /Orca Bots/, "orca: 봇");
  assert.match(t.scope, /orca serve/, "orca: 원격 서버");
  assert.match(t.scope, /페어링 코드/, "orca: 폰 페어링");
  assert.match(t.scope, /워크트리/, "orca: 병렬 워크트리");
  assert.equal(t.source, "https://github.com/stablyai/orca", "orca: 공식 출처");
});

test("카탈로그 — 12-05 신규 OpenWorker가 앤드류 응의 로컬 데스크톱 동료로 들어갔다", () => {
  const t = byId.openworker;
  assert.ok(t, "openworker 항목이 없다");
  assert.equal(t.cat, "assistant", "openworker: cat");
  assert.equal(t.role, "exec", "openworker: role");
  assert.equal(t.free, "partial", "openworker: 모델 비용 별도라 부분 무료");
  assert.equal(t.injectable, true, "openworker: 팀 투입 가능");
  assert.match(t.scope, /MIT/, "openworker: 라이선스");
  assert.match(t.scope, /20,402/, "openworker: GitHub 스타");
  assert.match(t.scope, /v0\.3\.0/, "openworker: 릴리스");
  assert.match(t.scope, /OpenShell/, "openworker: 샌드박스");
  assert.match(t.scope, /@openworkerai\/harness-sdk/, "openworker: SDK");
  assert.match(t.scope, /25개 이상 커넥터/, "openworker: 커넥터 수");
  assert.match(t.scope, /로컬 우선/, "openworker: 로컬 우선");
  assert.equal(t.source, "https://github.com/andrewyng/openworker", "openworker: 공식 출처");
});

test("카탈로그 — 12-05 신규 SoduWork가 인수 조건·교차 검토 워크스페이스로 들어갔다", () => {
  const t = byId.soduwork;
  assert.ok(t, "soduwork 항목이 없다");
  assert.equal(t.cat, "local", "soduwork: cat");
  assert.equal(t.role, "exec", "soduwork: role");
  assert.equal(t.free, "partial", "soduwork: 모델 비용 별도라 부분 무료");
  assert.equal(t.injectable, true, "soduwork: 팀 투입 가능");
  assert.match(t.scope, /MIT/, "soduwork: 라이선스");
  assert.match(t.scope, /9,959/, "soduwork: GitHub 스타");
  assert.match(t.scope, /인수 조건/, "soduwork: 인수 조건");
  assert.match(t.scope, /7개 하네스/, "soduwork: 하네스 수");
  assert.match(t.scope, /다른 모델이 인수 조건/, "soduwork: 교차 검토");
  assert.match(t.scope, /37개 이상 업무 스킬/, "soduwork: 스킬 수");
  assert.equal(t.source, "https://github.com/mdiri-ai/soduwork", "soduwork: 공식 출처");
});

test("카탈로그 — 12-05 신규 Otari가 Mozilla AI 게이트웨이로 들어갔다", () => {
  const t = byId.otari;
  assert.ok(t, "otari 항목이 없다");
  assert.equal(t.cat, "local", "otari: cat");
  assert.equal(t.role, "verify", "otari: role");
  assert.equal(t.free, "partial", "otari: 자체 호스팅 무료, 모델 비용 별도");
  assert.equal(t.injectable, true, "otari: 팀 투입 가능");
  assert.match(t.scope, /Apache-2\.0/, "otari: 라이선스");
  assert.match(t.scope, /v0\.65\.0/, "otari: 릴리스");
  assert.match(t.scope, /40개 이상 제공자/, "otari: 제공자 수");
  assert.match(t.scope, /예산을 검사/, "otari: 예산");
  assert.match(t.scope, /Agent Guardrails/, "otari: 가드레일");
  assert.match(t.scope, /mzdotai\/otari:latest/, "otari: 실행 명령");
  assert.equal(t.source, "https://github.com/mozilla-ai/otari", "otari: 공식 출처");
});

test("카탈로그 — 12-05 신규 Qwen Code + Qwen4가 무료 로컬 코딩 경로로 들어갔다", () => {
  const t = byId["qwen-code"];
  assert.ok(t, "qwen-code 항목이 없다");
  assert.equal(t.cat, "coding", "qwen: cat");
  assert.equal(t.role, "code", "qwen: role");
  assert.equal(t.free, "free", "qwen: 로컬 웨이트 무료");
  assert.equal(t.injectable, true, "qwen: 팀 투입 가능");
  assert.match(t.scope, /Qwen4-35B-A3B/, "qwen: 모델 이름");
  assert.match(t.scope, /2026-12-04/, "qwen: 공개일");
  assert.match(t.scope, /Apache-2\.0/, "qwen: 라이선스");
  assert.match(t.scope, /1,048,576/, "qwen: 문맥");
  assert.match(t.scope, /ollama launch claude --model qwen4/, "qwen: 연결 명령");
  assert.match(t.scope, /qwen4-35b-a3b/, "qwen: 호스팅 ID");
  assert.match(t.scope, /2026-04-15/, "qwen: 무료 로그인 종료일");
  assert.equal(t.source, "https://github.com/QwenLM/qwen4", "qwen: 공식 출처");
});

test("카탈로그 — 12-05 갱신 5건(코덱스 0.174·Antigravity 1.5.24·Kiro 보안·OpenCode 2.4.5·Grok Build 무료 범위)이 반영됐다", () => {
  const cd = byId.codex;
  assert.match(cd.scope, /0\.174\.0/, "codex: CLI 버전");
  assert.match(cd.scope, /codex --cloud/, "codex: Cloud 채팅");
  assert.match(cd.scope, /Agent Command Center/, "codex: 작업 목록");
  assert.match(cd.scope, /ripgrep 16\.0\.0/, "codex: 의존 갱신");

  const ag = byId.antigravity;
  assert.match(ag.scope, /1\.5\.24/, "antigravity: CLI 버전");
  assert.match(ag.scope, /음성 받아쓰기/, "antigravity: 받아쓰기");
  assert.match(ag.scope, /비엄격 모드에서도/, "antigravity: 보안 수정");
  assert.match(ag.scope, /force_ask/, "antigravity: 훅 보호");

  const kr = byId.kiro;
  assert.match(kr.scope, /HTTPS Kiro 주소로만 연결/, "kiro: 클라우드 HTTPS 제한");
  assert.match(kr.scope, /Workspace Trust/, "kiro: 워크스페이스 신뢰");

  const oc = byId.opencode;
  assert.match(oc.scope, /v2\.4\.5/, "opencode: 핫픽스");
  assert.match(oc.scope, /Free 섹션/, "opencode: 무료 모델 섹션");
  assert.match(oc.scope, /opencode machine update/, "opencode: 원격 워커");

  const cu = byId.cursor;
  assert.match(cu.scope, /Free\(\$0\)/, "cursor: 무료 플랜");
  assert.match(cu.scope, /서드파티 모델\(Claude·GPT 등\)은 Premium/, "cursor: 유료 구간");
  assert.match(cu.scope, /한 주간 사용량 풀을 공유/, "cursor: 사용량 풀");
});

test("카탈로그 — 12-02 신규 Octop이 MIT 다중 사용자 셀프호스트 비서로 들어갔다", () => {
  const t = byId.octop;
  assert.ok(t, "octop 항목이 없다");
  assert.equal(t.cat, "assistant", "octop: cat");
  assert.equal(t.role, "exec", "octop: role");
  assert.equal(t.free, "partial", "octop: 모델을 내장하지 않아 부분 무료");
  assert.equal(t.injectable, true, "octop: 팀 투입 가능");
  assert.match(t.scope, /MIT/, "octop: 라이선스");
  assert.match(t.scope, /v1\.0\.3b8/, "octop: 릴리스");
  assert.match(t.scope, /12\.7k/, "octop: GitHub 스타");
  assert.match(t.scope, /SQLite/, "octop: 제어면 DB");
  assert.match(t.scope, /MBTI/, "octop: 페르소나");
  assert.match(t.scope, /AgentTeams/, "octop: 팀 분배");
  assert.match(t.scope, /원격 데스크톱/, "octop: 원격 데스크톱");
  assert.match(t.scope, /모델은 내장하지 않아/, "octop: 모델 별도");
  assert.equal(t.source, "https://github.com/TencentCloud/octop", "octop: 공식 출처");
});

test("카탈로그 — 12-02 신규 Cubebot이 에이전트별 컴퓨터를 주는 자체 호스트로 들어갔다", () => {
  const t = byId.cubebot;
  assert.ok(t, "cubebot 항목이 없다");
  assert.equal(t.cat, "local", "cubebot: cat");
  assert.equal(t.role, "local", "cubebot: role");
  assert.equal(t.free, "partial", "cubebot: 모델 비용 별도라 부분 무료");
  assert.equal(t.injectable, true, "cubebot: 팀 투입 가능");
  assert.match(t.scope, /Apache-2\.0/, "cubebot: 라이선스");
  assert.match(t.scope, /v0\.7\.3/, "cubebot: 릴리스");
  assert.match(t.scope, /KVM/, "cubebot: KVM 격리");
  assert.match(t.scope, /install\.sh/, "cubebot: 설치 명령");
  assert.match(t.scope, /커넥터 45개/, "cubebot: 커넥터 수");
  assert.match(t.scope, /꿈/, "cubebot: 기억 정리");
  assert.match(t.scope, /Docker 소켓/, "cubebot: 루트 권한 주의");
  assert.equal(t.source, "https://cubebot.io/", "cubebot: 공식 출처");
});

test("카탈로그 — 12-02 신규 Seira가 기존 AI 엔진을 팀 봇으로 묶는 데스크톱 앱으로 들어갔다", () => {
  const t = byId.seira;
  assert.ok(t, "seira 항목이 없다");
  assert.equal(t.cat, "local", "seira: cat");
  assert.equal(t.role, "local", "seira: role");
  assert.equal(t.free, "free", "seira: free");
  assert.equal(t.injectable, true, "seira: 팀 투입 가능");
  assert.match(t.scope, /Apache-2\.0/, "seira: 라이선스");
  assert.match(t.scope, /2026-11-18/, "seira: 공개일");
  assert.match(t.scope, /127\.0\.0\.1/, "seira: 로컬 하네스");
  assert.match(t.scope, /30개 이상 엔진/, "seira: 엔진 수");
  assert.match(t.scope, /승인 카드/, "seira: 승인 단계");
  assert.match(t.scope, /@seira-bot\/seira/, "seira: 서버 패키지");
  assert.equal(t.source, "https://github.com/seira-bot/seira", "seira: 공식 출처");
});

test("카탈로그 — 12-02 신규 DR Tulu 2가 Ai2 오픈 웨이트 딥리서치 에이전트로 들어갔다", () => {
  const t = byId["dr-tulu2"];
  assert.ok(t, "dr-tulu2 항목이 없다");
  assert.equal(t.cat, "local", "dr-tulu2: cat");
  assert.equal(t.role, "research", "dr-tulu2: role");
  assert.equal(t.free, "free", "dr-tulu2: free");
  assert.equal(t.injectable, true, "dr-tulu2: 팀 투입 가능");
  assert.match(t.scope, /Apache-2\.0/, "dr-tulu2: 라이선스");
  assert.match(t.scope, /DR-Tulu2-4B/, "dr-tulu2: 모델 저장소");
  assert.match(t.scope, /128K/, "dr-tulu2: 문맥");
  assert.match(t.scope, /DR-Anything/, "dr-tulu2: 환경 생성기");
  assert.match(t.scope, /9\.7p/, "dr-tulu2: 성능 차이");
  assert.match(t.scope, /Serper/, "dr-tulu2: 실웹 검색 키");
  assert.equal(t.source, "https://allenai.org/blog/dr-tulu2", "dr-tulu2: 공식 출처");
});

test("카탈로그 — 12-04 신규 Rex가 에이전트가 몰고 가는 무료 터미널로 들어갔다", () => {
  const t = byId.rex;
  assert.ok(t, "rex 항목이 없다");
  assert.equal(t.cat, "coding", "rex: cat");
  assert.equal(t.role, "ide", "rex: role");
  assert.equal(t.free, "free", "rex: free");
  assert.equal(t.injectable, true, "rex: 팀 투입 가능");
  assert.match(t.scope, /2026-12-03/, "rex: 공개일");
  assert.match(t.scope, /무료, 영구히/, "rex: 무료 조건");
  assert.match(t.scope, /rex wait/, "rex: CLI");
  assert.match(t.scope, /--allow-anonymous/, "rex: 원격 접속 주의");
  assert.match(t.scope, /오픈소스는 아님/, "rex: 라이선스 표기");
  assert.match(t.scope, /iPhone/, "rex: 폰 앱");
  assert.match(t.scope, /FreeBSD/, "rex: 서버 OS");
  assert.equal(t.source, "https://www.superlogical.com/updates/rex-available-to-everyone", "rex: 공식 출처");
});

test("카탈로그 — 12-04 신규 Cindy가 기기를 넘나드는 오픈소스 에이전트로 들어갔다", () => {
  const t = byId.cindy;
  assert.ok(t, "cindy 항목이 없다");
  assert.equal(t.cat, "coding", "cindy: cat");
  assert.equal(t.role, "ide", "cindy: role");
  assert.equal(t.free, "partial", "cindy: 모델 비용 별도라 부분 무료");
  assert.equal(t.injectable, true, "cindy: 팀 투입 가능");
  assert.match(t.scope, /Apache-2\.0/, "cindy: 라이선스");
  assert.match(t.scope, /10,964/, "cindy: GitHub 스타");
  assert.match(t.scope, /v0\.1\.158-beta/, "cindy: 릴리스");
  assert.match(t.scope, /원격 데스크톱/, "cindy: 원격 인계");
  assert.match(t.scope, /Pi/, "cindy: 하네스 전환");
  assert.match(t.scope, /워크트리/, "cindy: 병렬 에이전트");
  assert.equal(t.source, "https://github.com/makecindy/cindy", "cindy: 공식 출처");
});

test("카탈로그 — 12-04 신규 Dulus가 모델 원탁을 여는 GPL-3.0 에이전트로 들어갔다", () => {
  const t = byId.dulus;
  assert.ok(t, "dulus 항목이 없다");
  assert.equal(t.cat, "local", "dulus: cat");
  assert.equal(t.role, "local", "dulus: role");
  assert.equal(t.free, "partial", "dulus: 내 키·호스팅 모델 별도라 부분 무료");
  assert.equal(t.injectable, true, "dulus: 팀 투입 가능");
  assert.match(t.scope, /GPL-3\.0/, "dulus: 라이선스");
  assert.match(t.scope, /2,400/, "dulus: GitHub 스타");
  assert.match(t.scope, /v7\.0\.9/, "dulus: 릴리스");
  assert.match(t.scope, /메사 레돈다/, "dulus: 원탁");
  assert.match(t.scope, /2~26석/, "dulus: 좌석 수");
  assert.match(t.scope, /git worktree/, "dulus: 격리");
  assert.match(t.scope, /1,900 MCP/, "dulus: MCP 카탈로그");
  assert.equal(t.source, "https://github.com/KevRojo/Dulus", "dulus: 공식 출처");
});

test("카탈로그 — 12-04 신규 Strands harness가 AWS 오픈소스 완성형 하네스로 들어갔다", () => {
  const t = byId["strands-harness"];
  assert.ok(t, "strands-harness 항목이 없다");
  assert.equal(t.cat, "local", "strands: cat");
  assert.equal(t.role, "local", "strands: role");
  assert.equal(t.free, "partial", "strands: 모델 비용 별도라 부분 무료");
  assert.equal(t.injectable, true, "strands: 팀 투입 가능");
  assert.match(t.scope, /Apache-2\.0/, "strands: 라이선스");
  assert.match(t.scope, /create_harness/, "strands: 한 줄 생성");
  assert.match(t.scope, /2026-12-01 Rust/, "strands: Rust 프리뷰");
  assert.match(t.scope, /94,000회/, "strands: 벤치마크 횟수");
  assert.match(t.scope, /28%/, "strands: 비용 절감");
  assert.match(t.scope, /Cedar/, "strands: 정책 승인");
  assert.equal(t.source, "https://strandsagents.com/docs/user-guide/harness/", "strands: 공식 출처");
});

test("카탈로그 — 12-04 신규 Vercel AI Gateway가 Flint 1.1 무료 경로로 들어갔다", () => {
  const t = byId["vercel-ai-gateway"];
  assert.ok(t, "vercel-ai-gateway 항목이 없다");
  assert.equal(t.cat, "local", "gateway: cat");
  assert.equal(t.role, "research", "gateway: role");
  assert.equal(t.free, "free", "gateway: free");
  assert.equal(t.injectable, true, "gateway: 팀 투입 가능");
  assert.match(t.scope, /2026-12-02 Flint 1\.1/, "gateway: 공개일");
  assert.match(t.scope, /recursive\/flint-v1\.1/, "gateway: 모델 ID");
  assert.match(t.scope, /262K/, "gateway: 문맥");
  assert.match(t.scope, /64\.5%/, "gateway: Terminal-Bench");
  assert.match(t.scope, /npx vercel ai-gateway setup/, "gateway: 연결 명령");
  assert.match(t.scope, /무료 모델은 Flint 1\.1 하나뿐/, "gateway: 무료 범위");
  assert.equal(t.source, "https://vercel.com/changelog/flint-v1-1-now-available-on-ai-gateway-for-free", "gateway: 공식 출처");
});

test("카탈로그 — 12-04 갱신 5건(코덱스 0.173·Kiro 기억·OpenRouter·OpenCode 2.4.4·Antigravity CLI)이 반영됐다", () => {
  const cd = byId.codex;
  assert.match(cd.scope, /0\.173\.0/, "codex: CLI 버전");
  assert.match(cd.scope, /onFailure: block/, "codex: 훅 실패 차단");
  assert.match(cd.scope, /PreToolUse/, "codex: 훅 지점");
  assert.match(cd.scope, /features\.daemon_updates/, "codex: 업데이트 차단 정책");

  const kr = byId.kiro;
  assert.match(kr.scope, /기억이 클라이언트·기기를 넘어 따라감/, "kiro: 기억 동기화");
  assert.match(kr.scope, /IAM Identity Center/, "kiro: 공유 크루 로그인");
  assert.match(kr.scope, /사람별 권한이 없음/, "kiro: 권한 한계");
  assert.match(kr.scope, /실험적 백엔드/, "kiro: Claude Code·Codex 백엔드");

  const or = byId.openrouter;
  assert.match(or.scope, /2026-12-04 기준 무료/, "openrouter: 기준일");
  assert.match(or.scope, /Flint 1\.1/, "openrouter: Flint 교체");
  assert.match(or.scope, /Toolcall/, "openrouter: 특수 모델");
  assert.match(or.scope, /Decider/, "openrouter: 결정 모델");
  assert.match(or.scope, /1,000회/, "openrouter: 상향 한도 유지");

  const co = byId.opencode;
  assert.match(co.scope, /v2\.4\.4/, "opencode: 버전");
  assert.match(co.scope, /session\.http\.request/, "opencode: 훅 응답");
  assert.match(co.scope, /opencode:\/\/session\//, "opencode: 딥링크");

  const ag = byId.antigravity;
  assert.match(ag.scope, /1\.5\.22·1\.5\.23/, "antigravity: CLI 버전");
  assert.match(ag.scope, /session\/fork/, "antigravity: ACP 포크");
  assert.match(ag.scope, /agy usage/, "antigravity: 쿼터 확인");
});

test("카탈로그 — 12-03 신규 MolmoWeb 2가 Ai2 오픈 웹 에이전트로 들어갔다", () => {
  const t = byId.molmoweb2;
  assert.ok(t, "molmoweb2 항목이 없다");
  assert.equal(t.cat, "browser", "molmoweb2: cat");
  assert.equal(t.role, "browser", "molmoweb2: role");
  assert.equal(t.free, "free", "molmoweb2: free");
  assert.equal(t.injectable, true, "molmoweb2: 팀 투입 가능");
  assert.match(t.name, /MolmoWeb 2/);
  assert.match(t.scope, /Apache-2\.0/, "molmoweb2: 라이선스");
  assert.match(t.scope, /2026-12-02/, "molmoweb2: 공개일");
  assert.match(t.scope, /27B/, "molmoweb2: 모델 크기");
  assert.match(t.scope, /강화학습/, "molmoweb2: RL 학습");
  assert.match(t.scope, /computer_use/, "molmoweb2: 행동 형식");
  assert.match(t.scope, /75\.3%/, "molmoweb2: Online-Mind2Web");
  assert.match(t.scope, /46\.0%/, "molmoweb2: Odysseys");
  assert.match(t.scope, /95\.5%/, "molmoweb2: 거부율");
  assert.match(t.scope, /사이드 패널/, "molmoweb2: 크롬 확장");
  assert.equal(t.source, "https://allenai.org/blog/molmoweb2", "molmoweb2: 공식 출처");
});

test("카탈로그 — 12-03 신규 Freehand가 모델에 결정을 맡기는 MS 하네스로 들어갔다", () => {
  const t = byId.freehand;
  assert.ok(t, "freehand 항목이 없다");
  assert.equal(t.cat, "coding", "freehand: cat");
  assert.equal(t.role, "code", "freehand: role");
  assert.equal(t.free, "partial", "freehand: 모델 비용 별도라 부분 무료");
  assert.equal(t.injectable, true, "freehand: 팀 투입 가능");
  assert.match(t.scope, /MIT/, "freehand: 라이선스");
  assert.match(t.scope, /2612\.02442/, "freehand: 논문");
  assert.match(t.scope, /200단어/, "freehand: 프롬프트 크기");
  assert.match(t.scope, /bash/, "freehand: 단일 도구");
  assert.match(t.scope, /transcript\.json/, "freehand: 모델 관리 문맥");
  assert.match(t.scope, /\+5\.1점/, "freehand: 점수 차이");
  assert.match(t.scope, /49%/, "freehand: 비용 절감");
  assert.match(t.scope, /샌드박스·승인 프롬프트가 없어/, "freehand: 보안 한계");
  assert.equal(t.source, "https://github.com/microsoft/FreeHand", "freehand: 공식 출처");
});

test("카탈로그 — 12-03 신규 Resident가 아이폰 온디바이스 에이전트로 들어갔다", () => {
  const t = byId.resident;
  assert.ok(t, "resident 항목이 없다");
  assert.equal(t.cat, "assistant", "resident: cat");
  assert.equal(t.role, "exec", "resident: role");
  assert.equal(t.free, "free", "resident: free");
  assert.equal(t.injectable, true, "resident: 팀 투입 가능");
  assert.match(t.scope, /Apache-2\.0/, "resident: 라이선스");
  assert.match(t.scope, /App Store 무료/, "resident: 앱 가격");
  assert.match(t.scope, /MLX/, "resident: 기기 추론");
  assert.match(t.scope, /LFM3 1\.7B/, "resident: 기본 모델");
  assert.match(t.scope, /27B/, "resident: 큰 모델");
  assert.match(t.scope, /MCP/, "resident: MCP 연결");
  assert.match(t.scope, /키체인/, "resident: 자격증명 보관");
  assert.match(t.scope, /Ask Resident/, "resident: 단축어 실행");
  assert.equal(t.source, "https://github.com/Jflick58/resident", "resident: 공식 출처");
});

test("카탈로그 — 12-03 신규 UniEmployee가 기업용 디지털 직원 플랫폼으로 들어갔다", () => {
  const t = byId.uniemployee;
  assert.ok(t, "uniemployee 항목이 없다");
  assert.equal(t.cat, "local", "uniemployee: cat");
  assert.equal(t.role, "local", "uniemployee: role");
  assert.equal(t.free, "partial", "uniemployee: 모델 비용 별도라 부분 무료");
  assert.equal(t.injectable, true, "uniemployee: 팀 투입 가능");
  assert.match(t.scope, /MIT/, "uniemployee: 라이선스");
  assert.match(t.scope, /905/, "uniemployee: GitHub 스타");
  assert.match(t.scope, /SKILL\.md/, "uniemployee: 스킬 규정");
  assert.match(t.scope, /StateGraph/, "uniemployee: SOP 상태 머신");
  assert.match(t.scope, /HITL/, "uniemployee: 사람 승인");
  assert.match(t.scope, /run 하나로 기록/, "uniemployee: 실행 추적");
  assert.match(t.scope, /85%/, "uniemployee: 대화 압축 기준");
  assert.equal(t.source, "https://github.com/zj-unicom-ai/UniEmployee", "uniemployee: 공식 출처");
});

test("카탈로그 — 12-03 갱신 3건(제미나이 태스크 190개국·Kiro Ergo 프리뷰·Browser Use 1.0.11)이 반영됐다", () => {
  const gt = byId["gemini-tasks"];
  assert.match(gt.one, /190개국/, "gemini-tasks: 한 줄 확대");
  assert.match(gt.badge, /190개국/, "gemini-tasks: 배지");
  assert.match(gt.scope, /2026-12-02 190개국/, "gemini-tasks: 확대일");
  assert.match(gt.scope, /나이지리아 제외/, "gemini-tasks: 제외 지역");
  assert.match(gt.scope, /동시에 실행 중인 작업 15개/, "gemini-tasks: 동시 한도");
  assert.equal(gt.limit, "하루 1회 · 동시 15개", "gemini-tasks: limit");

  const kr = byId.kiro;
  assert.match(kr.scope, /Amazon Ergo 프리뷰/, "kiro: Ergo 프리뷰");
  assert.match(kr.scope, /1\.2배/, "kiro: Ergo 크레딧 배수");
  assert.match(kr.scope, /Kiro reviewer/, "kiro: 리뷰어");
  assert.match(kr.scope, /유료 플랜 전용/, "kiro: 무료 제외 명시");

  const bu = byId["browser-use"];
  assert.match(bu.scope, /1\.0\.11/, "browser-use: 패치 버전");
  assert.match(bu.scope, /0\.1\.14/, "browser-use: 하네스 버전");
  assert.match(bu.scope, /캡차 이벤트/, "browser-use: 캡차 처리");
  assert.match(bu.scope, /browser_exec/, "browser-use: MCP 매핑");
});

test("카탈로그 — 12-02 갱신 3건(Kiro 공유 크루·Codex 무료 포함·Antigravity 2.37.0)이 반영됐다", () => {
  const kr = byId.kiro;
  assert.match(kr.scope, /공유 Kiro Crew/, "kiro: 공유 크루");
  assert.match(kr.scope, /0\.14\.0/, "kiro: 크루 버전");
  assert.match(kr.scope, /Crew API 키/, "kiro: 크루 신원");
  assert.match(kr.scope, /추론 예산/, "kiro: 크루 예산");
  assert.match(kr.scope, /\$20\/1,000/, "kiro: Pro 크레딧");
  assert.equal(kr.source, "https://kiro.dev/blog/crew-for-teams/", "kiro: 공유 크루 출처");

  const cd = byId.codex;
  assert.match(cd.scope, /GPT-6 Luna/, "codex: 무료 모델");
  assert.match(cd.scope, /Free\(\$0\)·Go\(\$8\)/, "codex: 무료·Go 포함");
  assert.match(cd.scope, /ChatGPT Work와 코덱스가 토큰으로 잰 사용량 한도를 공유/, "codex: 12월 한도 공유");
  assert.match(cd.scope, /350~3,000/, "codex: Plus 추정 메시지");
  assert.match(cd.one, /무료 플랜에서도 데스크톱 앱/, "codex: 무료 범위 한 줄");
  assert.equal(cd.source, "https://developers.openai.com/codex/pricing", "codex: 공식 요금 출처");

  const ag = byId.antigravity;
  assert.match(ag.scope, /2\.37\.0/, "antigravity: 앱 버전");
  assert.match(ag.scope, /20% 이하/, "antigravity: 잔량 강조");
  assert.match(ag.scope, /Opus 5\.5/, "antigravity: 유료 Claude");
  assert.match(ag.scope, /Gemini Enterprise/, "antigravity: 엔터프라이즈 잔류");
  assert.match(ag.scope, /18번째/, "antigravity: 할당량 리셋");
});

test("카탈로그 — 12-01 신규 AI:GO 2.0이 국산 로컬 무료 데스크톱 에이전트로 들어갔다", () => {
  const t = byId.aigo;
  assert.ok(t, "aigo 항목이 없다");
  assert.equal(t.cat, "local", "aigo: cat");
  assert.equal(t.role, "local", "aigo: role");
  assert.equal(t.free, "free", "aigo: free");
  assert.equal(t.injectable, true, "aigo: 팀 투입 가능");
  assert.match(t.name, /AI:GO/);
  assert.match(t.scope, /Apache-2\.0/, "aigo: 라이선스");
  assert.match(t.scope, /v2\.0\.3/, "aigo: 릴리스");
  assert.match(t.scope, /로그인 없이/, "aigo: 계정 불필요");
  assert.match(t.scope, /MXC/, "aigo: OS 샌드박스");
  assert.match(t.scope, /코워크/, "aigo: 실행 에이전트");
  assert.match(t.scope, /스쿼드/, "aigo: 멀티 에이전트");
  assert.match(t.scope, /llama\.cpp/, "aigo: 로컬 추론 엔진");
  assert.equal(t.source, "https://go.backend.ai/ko/", "aigo: 공식 출처");
});

test("카탈로그 — 12-01 신규 MinGent가 윈도 무의존 MIT 에이전트로 들어갔다", () => {
  const t = byId.mingent;
  assert.ok(t, "mingent 항목이 없다");
  assert.equal(t.cat, "local", "mingent: cat");
  assert.equal(t.role, "local", "mingent: role");
  assert.equal(t.free, "free", "mingent: free");
  assert.equal(t.injectable, true, "mingent: 팀 투입 가능");
  assert.match(t.scope, /MIT/, "mingent: 라이선스");
  assert.match(t.scope, /v1\.7\.0/, "mingent: 릴리스");
  assert.match(t.scope, /Windows 10\/11/, "mingent: 지원 OS");
  assert.match(t.scope, /WebView2/, "mingent: 자체 브라우저");
  assert.match(t.scope, /435개 패키지/, "mingent: 의존성 대비");
  assert.match(t.scope, /llama\.cpp/, "mingent: 로컬 모델");
  assert.equal(t.source, "https://mingent.org/", "mingent: 공식 출처");
});

test("카탈로그 — 12-01 신규 Janus가 무료 모델 라우터 코딩 에이전트로 들어갔다", () => {
  const t = byId.janus;
  assert.ok(t, "janus 항목이 없다");
  assert.equal(t.cat, "coding", "janus: cat");
  assert.equal(t.role, "code", "janus: role");
  assert.equal(t.free, "free", "janus: free");
  assert.equal(t.injectable, true, "janus: 팀 투입 가능");
  assert.match(t.scope, /MIT/, "janus: 라이선스");
  assert.match(t.scope, /0\.3\.2/, "janus: npm 릴리스");
  assert.match(t.scope, /free-models\.json/, "janus: 무료 모델 목록");
  assert.match(t.scope, /JANUS_ENV_KEYS/, "janus: 유료 키 차단");
  assert.match(t.scope, /janus doctor/, "janus: 진단 명령");
  assert.match(t.scope, /pi 1\.6\.1/, "janus: 엔진");
  assert.equal(t.source, "https://github.com/janus-sh/Janus", "janus: 공식 출처");
});

test("카탈로그 — 12-01 신규 Symphony가 티켓형 샌드박스 오케스트레이터로 들어갔다", () => {
  const t = byId.symphony;
  assert.ok(t, "symphony 항목이 없다");
  assert.equal(t.cat, "local", "symphony: cat");
  assert.equal(t.role, "code", "symphony: role");
  assert.equal(t.free, "free", "symphony: free");
  assert.equal(t.injectable, true, "symphony: 팀 투입 가능");
  assert.match(t.scope, /AGPL-3\.0/, "symphony: 라이선스");
  assert.match(t.scope, /bubblewrap/, "symphony: 샌드박스");
  assert.match(t.scope, /uvx symphony-agent/, "symphony: 실행 방법");
  assert.match(t.scope, /OpenCode V2/, "symphony: 에이전트");
  assert.match(t.scope, /10턴 병렬/, "symphony: 병렬 턴");
  assert.match(t.scope, /Linux 전용/, "symphony: 샌드박스 한계");
  assert.equal(t.source, "https://symphony.stavros.io/", "symphony: 공식 출처");
});

test("카탈로그 — 12-01 갱신 4건(Cursor→Grok Build·Copilot·Antigravity·OpenRouter)이 반영됐다", () => {
  const cu = byId.cursor;
  assert.match(cu.name, /Grok Build/, "cursor: 개명");
  assert.match(cu.name, /구 Cursor/, "cursor: 옛 이름 병기");
  assert.equal(cu.cat, "coding", "cursor: cat 유지");
  assert.equal(cu.free, "free", "cursor: 무료 플랜 유지");
  assert.match(cu.scope, /2026-11-30/, "cursor: 개명일");
  assert.match(cu.scope, /2026-12-07/, "cursor: @Build 전환일");
  assert.match(cu.scope, /@Build/, "cursor: 호출 이름");
  assert.match(cu.scope, /grok\.com\/pricing/, "cursor: 요금 페이지 이전");
  assert.equal(cu.source, "https://grok.com/news/cursor-is-now-grok-build", "cursor: 공식 출처");

  const cp = byId.copilot;
  assert.match(cp.scope, /2026-11-30 JetBrains/, "copilot: JetBrains 업데이트");
  assert.match(cp.scope, /Automation\(미리보기\)/, "copilot: 정기 실행");
  assert.match(cp.scope, /Microsoft Foundry/, "copilot: 모델 확장");

  const ag = byId.antigravity;
  assert.match(ag.scope, /4\.00배/, "antigravity: 커스텀 에이전트 쿼터");
  assert.match(ag.scope, /#1890/, "antigravity: 근거 이슈");

  const or = byId.openrouter;
  assert.match(or.scope, /1,000회/, "openrouter: 상향 한도");
  assert.match(or.scope, /openrouter\/free/, "openrouter: 무료 라우터");
  assert.match(or.scope, /2026-12-04 기준 무료/, "openrouter: 무료 모델 기준일");
  assert.match(or.scope, /믿:음 K 3\.0 Pro/, "openrouter: KT 모델은 유료");
  assert.equal(or.source, "https://openrouter.ai/collections/free-models", "openrouter: 공식 출처");
});

test("카탈로그 — 11-30 신규 JetBrains Junie Lite가 코딩형 무료 티어로 들어갔다", () => {
  const t = byId.junie;
  assert.ok(t, "junie 항목이 없다");
  assert.equal(t.cat, "coding", "junie: cat");
  assert.equal(t.role, "code", "junie: role");
  assert.equal(t.free, "free", "junie: free");
  assert.equal(t.injectable, true, "junie: 팀 투입 가능");
  assert.match(t.name, /Junie Lite/);
  assert.match(t.scope, /GPT-6 Luna/, "junie: 무료 모델");
  assert.match(t.scope, /카드 없이/, "junie: 카드 불필요");
  assert.match(t.scope, /Junie CLI와 JetBrains Air/, "junie: 진입점");
  assert.match(t.scope, /26\.11\.3/, "junie: 무료 모델 전환 릴리스");
  assert.match(t.scope, /쿼터 숫자는 비공개/, "junie: 쿼터 비공개");
  assert.match(t.scope, /2026-12-31/, "junie: 제공 종료일");
  assert.equal(t.source, "https://junie.jetbrains.com/docs/junie-lite.html", "junie: 공식 출처");
});

test("카탈로그 — 11-30 신규 Omi CLI가 코딩형 무료 한도로 들어갔다", () => {
  const t = byId["omi-cli"];
  assert.ok(t, "omi-cli 항목이 없다");
  assert.equal(t.cat, "coding", "omi-cli: cat");
  assert.equal(t.role, "code", "omi-cli: role");
  assert.equal(t.free, "free", "omi-cli: free");
  assert.equal(t.injectable, true, "omi-cli: 팀 투입 가능");
  assert.match(t.scope, /5시간/, "omi-cli: 5시간 한도");
  assert.match(t.scope, /주간 한도/, "omi-cli: 주간 한도");
  assert.match(t.scope, /omi usage/, "omi-cli: 사용량 확인");
  assert.match(t.scope, /13개 모델/, "omi-cli: 모델 수");
  assert.match(t.scope, /로컬 모델로 돌리면 로그인 없이/, "omi-cli: 로컬 실행");
  assert.match(t.scope, /\/test/, "omi-cli: 테스트 루프");
  assert.match(t.scope, /@builditomi\/cli/, "omi-cli: npm 패키지");
  assert.equal(t.source, "https://cli.builditomi.com/changelog", "omi-cli: 공식 출처");
});

test("카탈로그 — 11-30 신규 Aira가 개인비서형 Apache-2.0 폰 에이전트로 들어갔다", () => {
  const t = byId.aira;
  assert.ok(t, "aira 항목이 없다");
  assert.equal(t.cat, "assistant", "aira: cat");
  assert.equal(t.role, "exec", "aira: role");
  assert.equal(t.free, "free", "aira: free");
  assert.equal(t.injectable, true, "aira: 팀 투입 가능");
  assert.match(t.scope, /Apache-2\.0/, "aira: 라이선스");
  assert.match(t.scope, /v0\.1\.54/, "aira: 릴리스");
  assert.match(t.scope, /Android 11\+/, "aira: 최소 버전");
  assert.match(t.scope, /무선 디버깅/, "aira: 폰 제어 설정");
  assert.match(t.scope, /Aira 서버가 없어/, "aira: 무서버 구조");
  assert.match(t.scope, /로그인·인증번호·결제는 사람에게 넘김/, "aira: 민감 단계 인계");
  assert.match(t.scope, /아이폰판 없음/, "aira: 한계 명시");
  assert.equal(t.source, "https://github.com/ganguydhrubo/Aira", "aira: 공식 출처");
});

test("카탈로그 — 11-30 신규 QM이 로컬·멀티 MIT 하네스로 들어갔다", () => {
  const t = byId.qm;
  assert.ok(t, "qm 항목이 없다");
  assert.equal(t.cat, "local", "qm: cat");
  assert.equal(t.role, "local", "qm: role");
  assert.equal(t.free, "partial", "qm: BYOK 모델 비용 별도라 부분 무료");
  assert.equal(t.injectable, true, "qm: 팀 투입 가능");
  assert.match(t.scope, /MIT/, "qm: 라이선스");
  assert.match(t.scope, /셀프호스트/, "qm: 셀프호스트");
  assert.match(t.scope, /BYOK/, "qm: 모델 BYOK");
  assert.match(t.scope, /Strict/, "qm: 승인 단계");
  assert.match(t.scope, /자리를 비워도/, "qm: 예약·웹훅 지속");
  assert.equal(t.source, "https://github.com/yc-software/qm", "qm: 공식 출처");
});

test("카탈로그 — 11-30 신규 AMD GAIA가 로컬 MIT 에이전트로 들어갔다", () => {
  const t = byId.gaia;
  assert.ok(t, "gaia 항목이 없다");
  assert.equal(t.cat, "local", "gaia: cat");
  assert.equal(t.role, "local", "gaia: role");
  assert.equal(t.free, "free", "gaia: free");
  assert.equal(t.injectable, true, "gaia: 팀 투입 가능");
  assert.match(t.scope, /MIT/, "gaia: 라이선스");
  assert.match(t.scope, /v0\.27\.0/, "gaia: 릴리스");
  assert.match(t.scope, /gaiacpp/, "gaia: 네이티브 하네스");
  assert.match(t.scope, /gaiapy/, "gaia: 파이썬 하네스");
  assert.match(t.scope, /local_ai_only/, "gaia: 클라우드 차단");
  assert.match(t.scope, /SKILL\.md/, "gaia: 스킬");
  assert.match(t.scope, /Ryzen AI 300/, "gaia: 권장 하드웨어");
  assert.equal(t.source, "https://github.com/amd/gaia/releases/tag/v0.27.2", "gaia: 공식 출처(최신 릴리스로 갱신)");
});

test("카탈로그 — 11-30 신규 WebBrain이 브라우저형 GPL-3.0으로 들어갔다", () => {
  const t = byId.webbrain;
  assert.ok(t, "webbrain 항목이 없다");
  assert.equal(t.cat, "browser", "webbrain: cat");
  assert.equal(t.role, "browser", "webbrain: role");
  assert.equal(t.free, "free", "webbrain: free");
  assert.equal(t.injectable, true, "webbrain: 팀 투입 가능");
  assert.match(t.scope, /GPL-3\.0-or-later/, "webbrain: 라이선스");
  assert.match(t.scope, /WebBrain Compass 1\.0/, "webbrain: 내장 모델");
  assert.match(t.scope, /llama\.cpp·Ollama/, "webbrain: 로컬 모델");
  assert.match(t.scope, /Ask\(읽기 전용\)/, "webbrain: 모드");
  assert.match(t.scope, /접근성 트리/, "webbrain: 페이지 읽기 방식");
  assert.match(t.scope, /Show HN/, "webbrain: 공개 경로");
  assert.equal(t.source, "https://github.com/webbrain-one/webbrain", "webbrain: 공식 출처");
});

test("카탈로그 — 11-30 신규 AgentiLoop Agent!가 맥 네이티브 무료 에이전트로 들어갔다", () => {
  const t = byId.agentiloop;
  assert.ok(t, "agentiloop 항목이 없다");
  assert.equal(t.cat, "local", "agentiloop: cat");
  assert.equal(t.role, "local", "agentiloop: role");
  assert.equal(t.free, "free", "agentiloop: free");
  assert.equal(t.injectable, true, "agentiloop: 팀 투입 가능");
  assert.match(t.scope, /macOS 14\.6\+/, "agentiloop: 지원 OS");
  assert.match(t.scope, /27개 제공자/, "agentiloop: 제공자 수");
  assert.match(t.scope, /Apple Intelligence/, "agentiloop: 온디바이스 무료 경로");
  assert.match(t.scope, /접근성 API/, "agentiloop: 앱 제어");
  assert.match(t.scope, /\/auto/, "agentiloop: 목표 모드");
  assert.match(t.scope, /라이선스 Other/, "agentiloop: 라이선스 표기 정확히");
  assert.equal(t.source, "https://github.com/AgentiLoop/Agent", "agentiloop: 공식 출처");
});

test("카탈로그 — 11-30 갱신 4건(Antigravity·Gemini Tasks·Kiro·OpenCode)이 반영됐다", () => {
  const ag = byId.antigravity;
  assert.match(ag.one, /2026-11-30부로/, "antigravity: 적용 시점");
  assert.match(ag.scope, /2026-11-30부로/, "antigravity: 모델 제거");
  assert.match(ag.scope, /Gemini 4 Hydrogen만 남음/, "antigravity: 남는 모델");
  assert.match(ag.scope, /CLI\(`agy`\)/, "antigravity: 무료 플랜 CLI");
  assert.match(ag.scope, /예약 작업/, "antigravity: 예약 작업");
  assert.match(ag.scope, /서브에이전트/, "antigravity: 서브에이전트");

  const gt = byId["gemini-tasks"];
  assert.match(gt.scope, /2026-11-17/, "gemini-tasks: 1차 무료 개방일");
  assert.match(gt.scope, /한국/, "gemini-tasks: 한국 포함");
  assert.match(gt.scope, /하루 1회/, "gemini-tasks: 무료 스케줄 한도");
  assert.match(gt.scope, /동시에 실행 중인 작업 15개/, "gemini-tasks: 동시 실행 한도");
  assert.match(gt.scope, /History/, "gemini-tasks: 요구 조건");
  assert.match(gt.source, /support\.google\.com/, "gemini-tasks: 공식 도움말 출처");

  const kr = byId.kiro;
  assert.match(kr.scope, /2026-11-20 VS Code 확장/, "kiro: VS Code 확장");
  assert.match(kr.scope, /Kiro Web/, "kiro: 웹 세션");
  assert.match(kr.scope, /Kiro Crew/, "kiro: Crew");
  assert.match(kr.source, /kiro\.dev/, "kiro: 공식 출처");

  const oc = byId.opencode;
  assert.match(oc.scope, /v2\.4\.3/, "opencode: v2.4.3");
  assert.match(oc.scope, /Automations/, "opencode: 자동화 화면");
  assert.match(oc.scope, /Hy4 Flash 모델이 그 주말까지/, "opencode: Hy4 문구 시점 정리");
});

test("카탈로그 — 11-29 신규 KittyBrowser(kb)가 브라우저형 MIT로 들어갔다", () => {
  const t = byId.kittybrowser;
  assert.ok(t, "kittybrowser 항목이 없다");
  assert.equal(t.cat, "browser", "kittybrowser: cat");
  assert.equal(t.role, "browser", "kittybrowser: role");
  assert.equal(t.free, "free", "kittybrowser: free");
  assert.equal(t.injectable, true, "kittybrowser: 팀 투입 가능");
  assert.match(t.name, /KittyBrowser/);
  assert.match(t.name, /\(kb\)/, "kittybrowser: CLI 이름 kb");
  assert.match(t.scope, /MIT/, "kittybrowser: 라이선스");
  assert.match(t.scope, /Rust/, "kittybrowser: Rust 구현");
  assert.match(t.scope, /headless Chrome/, "kittybrowser: headless Chrome");
  assert.match(t.scope, /kitty graphics protocol/, "kittybrowser: 렌더링 방식");
  assert.match(t.scope, /Ghostty·kitty·WezTerm·Rex/, "kittybrowser: 지원 터미널");
  assert.match(t.scope, /kb ctl/, "kittybrowser: ctl CLI");
  assert.match(t.scope, /screenshot/, "kittybrowser: 스크린샷");
  assert.match(t.scope, /console\/network\/eval/, "kittybrowser: 콘솔·네트워크 디버깅");
  assert.match(t.scope, /kb mcp on/, "kittybrowser: 선택적 MCP 서버");
  assert.match(t.scope, /--read-only/, "kittybrowser: MCP 읽기 전용 모드");
  assert.match(t.scope, /kb skill install/, "kittybrowser: 에이전트 스킬");
  assert.match(t.scope, /kb --headless/, "kittybrowser: 헤드리스 실행");
  assert.equal(t.source, "https://github.com/graiz/kittybrowser", "kittybrowser: 공식 출처");
});

test("카탈로그 — 11-29 신규 Cloudflare Kitesurf가 Apache-2.0 브라우저 엔진으로 들어갔다", () => {
  const t = byId.kitesurf;
  assert.ok(t, "kitesurf 항목이 없다");
  assert.equal(t.cat, "browser", "kitesurf: cat");
  assert.equal(t.role, "browser", "kitesurf: role");
  assert.equal(t.free, "partial", "kitesurf: 자체 배포는 Workers 유료라 부분 무료");
  assert.equal(t.injectable, true, "kitesurf: 팀 투입 가능");
  assert.match(t.name, /Cloudflare Kitesurf/);
  assert.match(t.scope, /Apache-2\.0/, "kitesurf: 라이선스");
  assert.match(t.scope, /Workers/, "kitesurf: Workers 위 실행");
  assert.match(t.scope, /무상태/, "kitesurf: 무상태 세션");
  assert.match(t.scope, /Chrome DevTools Protocol/, "kitesurf: CDP");
  assert.match(t.scope, /Puppeteer/, "kitesurf: Puppeteer 연결");
  assert.match(t.scope, /Blitz/, "kitesurf: Blitz 엔진");
  assert.match(t.scope, /Dynamic Workers/, "kitesurf: 유료 플랜 조건");
  assert.match(t.scope, /Workers 유료 플랜 필요/, "kitesurf: 유료 조건 명시");
  assert.match(t.scope, /베타 기간 무료/, "kitesurf: 관리형 베타 무료");
  assert.equal(t.source, "https://github.com/cloudflare/kitesurf", "kitesurf: 공식 출처");
});

test("카탈로그 — 11-28 신규 Loors가 유형·역할·라이선스와 함께 들어갔다", () => {
  const t = byId.loors;
  assert.ok(t, "loors 항목이 없다");
  assert.equal(t.name, "Loors");
  assert.equal(t.cat, "local", "Loors: cat");
  assert.equal(t.role, "local", "Loors: role");
  assert.equal(t.free, "free", "Loors: free");
  assert.equal(t.injectable, true, "Loors: 팀 투입 가능");
  assert.match(t.scope, /MIT/, "Loors: 라이선스 명시");
  assert.match(t.scope, /llama\.cpp/, "Loors: 내장 llama.cpp");
  assert.match(t.scope, /CUDA·Vulkan·Metal/, "Loors: GPU 백엔드");
  assert.match(t.scope, /GGUF/, "Loors: 로컬 GGUF");
  assert.match(t.scope, /100% 오프라인/, "Loors: 오프라인 실행");
  assert.match(t.scope, /OpenAI·Claude·Gemini·GitHub Models·OpenRouter·Ollama·LM Studio/, "Loors: 클라우드 모델 연결");
  assert.match(t.scope, /Rust \+ Tauri v2/, "Loors: 스택");
  assert.match(t.scope, /4\.4MB/, "Loors: 설치본 크기");
  assert.match(t.scope, /loors-cli/, "Loors: 헤드리스 CLI");
  assert.match(t.scope, /Visual Cyclic Harness Studio/, "Loors: 시각적 순환 워크플로우");
  assert.match(t.scope, /LLM Judge/, "Loors: LLM Judge 노드");
  assert.match(t.scope, /Human Gate/, "Loors: 승인 게이트 노드");
  assert.match(t.scope, /CDP/, "Loors: 공유 인터랙티브 브라우저");
  assert.match(t.scope, /CAPTCHA/, "Loors: 로그인·CAPTCHA 인계");
  assert.equal(t.source, "https://loors.dev/", "Loors: 공식 출처");
});

test("카탈로그 — 11-28 갱신 Browser Use가 1.0·BU 4.0 변경을 담는다", () => {
  const bu = byId["browser-use"];
  assert.ok(bu, "browser-use 항목이 없다");
  assert.equal(bu.cat, "browser", "browser-use: cat 유지");
  assert.equal(bu.role, "browser", "browser-use: role 유지");
  assert.equal(bu.free, "free", "browser-use: free 유지");
  assert.match(bu.one, /1\.0/, "browser-use: 1.0");
  assert.match(bu.one, /Chrome DevTools Protocol/, "browser-use: CDP");
  assert.match(bu.scope, /browser-use 1\.0/, "browser-use: 1.0 릴리스");
  assert.match(bu.scope, /BU 4\.0/, "browser-use: BU 4.0");
  assert.match(bu.scope, /80%/, "browser-use: 라이브러리 80% 경량화");
  assert.match(bu.scope, /파이썬 REPL/, "browser-use: 파이썬 REPL 직접 실행");
  assert.match(bu.scope, /\+33p/, "browser-use: 정확도 +33p");
  assert.match(bu.scope, /2\.7~5\.2배/, "browser-use: 비용 절감");
  assert.match(bu.scope, /2~3배/, "browser-use: 속도 향상");
  assert.match(bu.scope, /result\.judgement/, "browser-use: 실행 자동 판정");
  assert.match(bu.scope, /--cli-mcp/, "browser-use: CLI MCP");
  assert.match(bu.scope, /Browser\('chromium'\)/, "browser-use: 로컬호스트 실행");
  assert.match(bu.source, /browser-use\.com\/changelog\/27-11-2026/, "browser-use: 1.0 변경이력 출처");
});

test("카탈로그 — 11-27 반영분(신규 4종·갱신 2건)이 그대로 유지된다", () => {
  const expect = {
    nod: { cat: "assistant", role: "exec", free: "free", must: /Apache-2\.0/ },
    "browseros-neo": { cat: "browser", role: "browser", free: "free", must: /AGPL-3\.0/ },
    "daiv-3": { cat: "coding", role: "code", free: "partial", must: /Apache-2\.0/ },
    "free-claude-code": { cat: "local", role: "local", free: "free", must: /AGPL-3\.0/ },
  };
  for (const [id, want] of Object.entries(expect)) {
    const t = byId[id];
    assert.ok(t, id + " 항목이 없다");
    assert.equal(t.cat, want.cat, id + ": cat");
    assert.equal(t.role, want.role, id + ": role");
    assert.equal(t.free, want.free, id + ": free");
    assert.equal(t.injectable, true, id + ": 팀 투입 가능");
    assert.match(t.scope, want.must, id + ": 라이선스 명시");
  }
  assert.match(byId.opencode.scope, /Hy4 Flash/);
  assert.match(byId["devin-desktop"].scope, /SWE-2\.1/);
});

test("카탈로그 — 11-26 반영분(신규 6종·Antigravity)이 그대로 유지된다", () => {
  const six = {
    "prism-agent": { cat: "assistant", role: "exec", free: "partial", must: /Apache-2\.0/ },
    "localcode": { cat: "coding", role: "code", free: "free", must: /Apache-2\.0/ },
    "flashbrowse": { cat: "browser", role: "browser", free: "free", must: /Apache-2\.0/ },
    "go-bot": { cat: "assistant", role: "docs", free: "partial", must: /MIT/ },
    "dodaios": { cat: "local", role: "local", free: "partial", must: /Apache-2\.0/ },
    "agent-first-browse": { cat: "browser", role: "browser", free: "free", must: /Apache-2\.0/ },
  };
  for (const [id, want] of Object.entries(six)) {
    const t = byId[id];
    assert.ok(t, id + " 항목이 없다");
    assert.equal(t.cat, want.cat, id + ": cat");
    assert.equal(t.role, want.role, id + ": role");
    assert.equal(t.free, want.free, id + ": free");
    assert.match(t.scope, want.must, id + ": 라이선스 명시");
  }
  const ag = byId.antigravity;
  assert.match(ag.scope, /2026-11-30/);
  assert.match(ag.scope, /Gemini 4 Hydrogen/);
  assert.match(ag.source, /antigravity\.google/);
});

test("카탈로그 — Google Jules 종료 표시는 그대로 유지된다", () => {
  const jules = byId.jules;
  assert.equal(jules.status.tone, "sunset");
  assert.match(jules.status.label, /2026-12-31/);
  assert.match(jules.scope, /읽기 전용/);
});

test("카탈로그 — 12-09 신규 Openpals가 연락처마다 AI 봇을 두는 셀프호스트 채팅 앱으로 들어갔다", () => {
  const t = byId.openpals;
  assert.ok(t, "openpals 항목이 없다");
  assert.equal(t.cat, "assistant", "openpals: cat");
  assert.equal(t.role, "exec", "openpals: role");
  assert.equal(t.free, "free", "openpals: 오픈소스 무료");
  assert.equal(t.injectable, true, "openpals: 팀 투입 가능");
  assert.match(t.scope, /Apache-2\.0/, "openpals: 라이선스");
  assert.match(t.scope, /2026-12-07 1\.0 공개/, "openpals: 공개일");
  assert.match(t.scope, /Claude Code·Codex/, "openpals: 엔진");
  assert.match(t.scope, /Composio/, "openpals: 앱 연결");
  assert.match(t.scope, /agent-steps/, "openpals: 작업 반복");
  assert.equal(t.source, "https://github.com/borjasolerme/Openpals", "openpals: 공식 출처");
});

test("카탈로그 — 12-09 신규 OpenBorg가 에이전트마다 리눅스 데스크톱을 주는 셀프호스트로 들어갔다", () => {
  const t = byId.openborg;
  assert.ok(t, "openborg 항목이 없다");
  assert.equal(t.cat, "local", "openborg: cat");
  assert.equal(t.role, "local", "openborg: role");
  assert.equal(t.free, "partial", "openborg: 모델 비용 별도");
  assert.equal(t.injectable, true, "openborg: 팀 투입 가능");
  assert.match(t.scope, /MIT/, "openborg: 라이선스");
  assert.match(t.scope, /v1\.9\.0 2026-12-08/, "openborg: 릴리스");
  assert.match(t.scope, /Docker Compose/, "openborg: 설치");
  assert.match(t.scope, /noVNC/, "openborg: 화면 인계");
  assert.match(t.scope, /\$49\/월/, "openborg: 클라우드 가격");
  assert.equal(t.source, "https://openborg.org/", "openborg: 공식 출처");
});

test("카탈로그 — 12-09 신규 Hotline이 폰에서 부르는 셀프호스트 에이전트 팀으로 들어갔다", () => {
  const t = byId.hotline;
  assert.ok(t, "hotline 항목이 없다");
  assert.equal(t.cat, "assistant", "hotline: cat");
  assert.equal(t.role, "exec", "hotline: role");
  assert.equal(t.free, "free", "hotline: 오픈소스 무료(Ollama 경로)");
  assert.equal(t.injectable, true, "hotline: 팀 투입 가능");
  assert.match(t.scope, /Apache-2\.0/, "hotline: 라이선스");
  assert.match(t.scope, /v0\.51\.2 2026-12-07/, "hotline: 릴리스");
  assert.match(t.scope, /ACP/, "hotline: ACP 하네스");
  assert.match(t.scope, /Ollama/, "hotline: 로컬 모델");
  assert.equal(t.source, "https://github.com/1broseidon/hotline", "hotline: 공식 출처");
});

test("카탈로그 — 12-09 신규 Vesper가 계획·테스트·되돌리기를 갖춘 코딩 에이전트로 들어갔다", () => {
  const t = byId.vesper;
  assert.ok(t, "vesper 항목이 없다");
  assert.equal(t.cat, "coding", "vesper: cat");
  assert.equal(t.role, "code", "vesper: role");
  assert.equal(t.free, "free", "vesper: 오픈소스 무료");
  assert.equal(t.injectable, true, "vesper: 팀 투입 가능");
  assert.match(t.scope, /MIT/, "vesper: 라이선스");
  assert.match(t.scope, /v0\.47\.0 2026-12-07/, "vesper: 릴리스");
  assert.match(t.scope, /\/plan/, "vesper: 계획 모드");
  assert.match(t.scope, /\/undo/, "vesper: 되돌리기");
  assert.match(t.scope, /vesper\.db/, "vesper: 세션 저장");
  assert.equal(t.source, "https://github.com/Kernel-Hunter/vesper", "vesper: 공식 출처");
});

test("카탈로그 — 12-12 신규 Crush가 Charm의 1.0 터미널 코딩 에이전트로 들어갔다", () => {
  const t = byId.crush;
  assert.ok(t, "crush 항목이 없다");
  assert.equal(t.cat, "coding", "crush: cat");
  assert.equal(t.role, "code", "crush: role");
  assert.equal(t.free, "free", "crush: 도구 무료·모델 별도");
  assert.equal(t.injectable, true, "crush: 팀 투입 가능");
  assert.equal(t.initial, "Cr", "crush: 초기값");
  assert.equal(t.source, "https://github.com/charmbracelet/crush", "crush: 공식 출처");
  assert.match(t.scope, /FSL-1\.1-MIT/, "crush: 라이선스");
  assert.match(t.scope, /29,494/, "crush: GitHub 스타");
  assert.match(t.scope, /2026-12-10 v1\.0\.0/, "crush: 1.0 릴리스");
  assert.match(t.scope, /진짜 인터랙티브 터미널/, "crush: 터미널 인계");
  assert.match(t.scope, /2FA/, "crush: 키보드 넘김 시점");
  assert.match(t.scope, /ctrl\+t/, "crush: 키보드 전환");
  assert.match(t.scope, /auto-summarize-threshold/, "crush: 압축 설정");
  assert.match(t.scope, /Claude Channels/, "crush: 채널 푸시");
  assert.match(t.scope, /charms?bracelet\/tap\/crush|charmbracelet\/tap\/crush/, "crush: 설치 명령");
});

test("카탈로그 — 12-12 갱신 2건(Hermes 1.0.1·1.0.2, Copilot programmatic tool calling)이 반영됐다", () => {
  const hm = byId.hermes;
  assert.match(hm.scope, /v1\.0\.1·v1\.0\.2 정식/, "hermes: 정식 패치");
  assert.match(hm.scope, /311개 PR/, "hermes: 통합 PR 수");
  assert.match(hm.scope, /Microsoft Store/, "hermes: 스토어 앱");
  assert.match(hm.scope, /업데이트 채널/, "hermes: 업데이트 채널");
  assert.match(hm.scope, /v1\.0\.0 canary/, "hermes: 기존 canary 기록 유지");

  const cp = byId.copilot;
  assert.match(cp.scope, /2026-12-10 programmatic tool calling/, "copilot: 프리뷰 공지");
  assert.match(cp.scope, /run_program/, "copilot: 실행 도구");
  assert.match(cp.scope, /기본 꺼짐/, "copilot: 기본값");
  assert.match(cp.scope, /programmaticToolCalling on/, "copilot: CLI 켜기");
  assert.match(cp.scope, /2\.0\.11/, "copilot: SDK 최소 버전");
  assert.match(cp.scope, /Fusion 정식 출시/, "copilot: 12-07 반영분 유지");
});

test("카탈로그 — 12-11 신규 Lumo Code가 Proton의 GPL-3.0 프라이버시 코딩 에이전트로 들어갔다", () => {
  const t = byId.lumo;
  assert.ok(t, "lumo 항목이 없다");
  assert.equal(t.cat, "coding", "lumo: cat");
  assert.equal(t.role, "code", "lumo: role");
  assert.equal(t.free, "free", "lumo: 내 키·로컬 모델 무료");
  assert.equal(t.injectable, true, "lumo: 팀 투입 가능");
  assert.equal(t.initial, "Lu", "lumo: 초기값");
  assert.equal(t.source, "https://github.com/ProtonLumo/lumo-code", "lumo: 공식 출처");
  assert.match(t.scope, /GPL-3\.0-or-later/, "lumo: 라이선스");
  assert.match(t.scope, /2026-12-10 공개/, "lumo: 공개일");
  assert.match(t.scope, /GLM-5\.3/, "lumo: 기본 모델 계보");
  assert.match(t.scope, /lumo verify/, "lumo: 활동 기록 검증");
  assert.match(t.scope, /Hunting 모드/, "lumo: 헌팅 모드");
  assert.match(t.scope, /개인정보 모드/, "lumo: 개인정보 모드");
  assert.match(t.scope, /Lumo API 키가 필요/, "lumo: 무료 플랜의 키 조건");
});

test("카탈로그 — 12-11 신규 MiniMax Code가 일일 체크인 포인트로 쓰는 MIT 하네스로 들어갔다", () => {
  const t = byId["minimax-code"];
  assert.ok(t, "minimax-code 항목이 없다");
  assert.equal(t.cat, "coding", "minimax-code: cat");
  assert.equal(t.role, "code", "minimax-code: role");
  assert.equal(t.free, "partial", "minimax-code: 모델 비용 별도");
  assert.equal(t.injectable, true, "minimax-code: 팀 투입 가능");
  assert.equal(t.initial, "Mc", "minimax-code: 초기값");
  assert.equal(t.source, "https://github.com/MiniMax-AI/minimax-code", "minimax-code: 공식 출처");
  assert.match(t.scope, /MIT/, "minimax-code: 라이선스");
  assert.match(t.scope, /v0\.8\.5/, "minimax-code: 릴리스");
  assert.match(t.scope, /arXiv 2612\.13801/, "minimax-code: 기술 보고서");
  assert.match(t.scope, /run_code/, "minimax-code: PTC");
  assert.match(t.scope, /Bunny 코디네이터/, "minimax-code: 코디네이터");
  assert.match(t.scope, /하루 400/, "minimax-code: 무료 체크인 포인트");
  assert.match(t.scope, /상시 무료 플랜은 없고/, "minimax-code: 무료 플랜 없음");
});

test("카탈로그 — 12-11 신규 Cloudflare security-audit이 다중 에이전트 보안 감사 하네스로 들어갔다", () => {
  const t = byId["security-audit"];
  assert.ok(t, "security-audit 항목이 없다");
  assert.equal(t.cat, "coding", "security-audit: cat");
  assert.equal(t.role, "verify", "security-audit: role");
  assert.equal(t.free, "partial", "security-audit: 모델 비용 별도");
  assert.equal(t.injectable, true, "security-audit: 팀 투입 가능");
  assert.equal(t.initial, "Sa", "security-audit: 초기값");
  assert.equal(t.source, "https://github.com/cloudflare/security-audit-skill", "security-audit: 공식 출처");
  assert.match(t.scope, /MIT/, "security-audit: 라이선스");
  assert.match(t.scope, /84,208/, "security-audit: GitHub 스타");
  assert.match(t.scope, /2026-12-09 새 버전/, "security-audit: 새 버전 공개일");
  assert.match(t.scope, /읽기 전용 리뷰어/, "security-audit: 리뷰어 구조");
  assert.match(t.scope, /unclear/, "security-audit: 불명확 처리");
  assert.match(t.scope, /\$15~100/, "security-audit: 비용");
});

test("카탈로그 — 12-11 갱신 2건(Antigravity CLI 1.5.27·1.5.28, OpenCode 2.5.0·2.5.1)이 반영됐다", () => {
  const ag = byId.antigravity;
  assert.match(ag.scope, /1\.5\.27/, "antigravity: 1.5.27");
  assert.match(ag.scope, /promptCapabilities\.audio/, "antigravity: 음성 프롬프트");
  assert.match(ag.scope, /fail-closed/, "antigravity: 훅 fail-closed");
  assert.match(ag.scope, /1\.5\.28/, "antigravity: 1.5.28");
  assert.match(ag.scope, /agy login/, "antigravity: 셸 로그인");
  assert.match(ag.scope, /Usage Indicators/, "antigravity: 사용탕 표시");

  const oc = byId.opencode;
  assert.match(oc.scope, /v2\.5\.0/, "opencode: 2.5.0");
  assert.match(oc.scope, /하나의 연결로 공유/, "opencode: MCP 연결 풀");
  assert.match(oc.scope, /plugin\.use/, "opencode: 플러그인 정책");
  assert.match(oc.scope, /Efficiency·Balance·Intelligence/, "opencode: Copilot Auto 등급");
  assert.match(oc.scope, /v2\.5\.1/, "opencode: 2.5.1");
  assert.match(oc.one, /v2\.5/, "opencode: 한 줄 소개 갱신");

  const mu = byId.muse;
  assert.match(mu.scope, /주당 1억 토큰/, "muse: 보도된 무료 한도");
});

test("카탈로그 — 12-10 신규 Meta Muse가 한국에 출시된 무료 개인 에이전트로 들어갔다", () => {
  const t = byId.muse;
  assert.ok(t, "muse 항목이 없다");
  assert.equal(t.cat, "assistant", "muse: cat");
  assert.equal(t.role, "exec", "muse: role");
  assert.equal(t.free, "free", "muse: 무료 플랜");
  assert.equal(t.injectable, true, "muse: 팀 투입 가능");
  assert.equal(t.initial, "Mu", "muse: 초기값");
  assert.equal(t.source, "https://muse.ai/", "muse: 공식 출처");
  assert.match(t.scope, /2026-12-10 한국 정식 출시/, "muse: 한국 출시일");
  assert.match(t.scope, /한국어/, "muse: 한국어 지원");
  assert.match(t.scope, /Muse Secure VM/, "muse: 전용 클라우드 컴퓨터");
  assert.match(t.scope, /Sentinel/, "muse: 보안 에이전트");
  assert.match(t.scope, /Power \$20\/월/, "muse: 유료 플랜");
  assert.match(t.scope, /주 500M 토큰/, "muse: 토큰 한도");
  assert.match(t.scope, /한도 크기는 공개하지 않으며/, "muse: 무료 한도 비공개");
});

test("카탈로그 — 12-10 신규 Freebuff Buffy가 광고로 무료인 개인비서로 들어갔다", () => {
  const t = byId.freebuff;
  assert.ok(t, "freebuff 항목이 없다");
  assert.equal(t.cat, "assistant", "freebuff: cat");
  assert.equal(t.role, "exec", "freebuff: role");
  assert.equal(t.free, "free", "freebuff: 무료");
  assert.equal(t.injectable, true, "freebuff: 팀 투입 가능");
  assert.equal(t.initial, "Bu", "freebuff: 초기값");
  assert.equal(t.source, "https://freebuff.com/buffy", "freebuff: 공식 출처");
  assert.match(t.scope, /무료·무제한/, "freebuff: 무제한 표기");
  assert.match(t.scope, /광고/, "freebuff: 광고 기반");
  assert.match(t.scope, /자기 클라우드 컴퓨터/, "freebuff: 클라우드 컴퓨터");
  assert.match(t.scope, /Claude Code·Codex/, "freebuff: 코딩 작업 위임");
  assert.match(t.scope, /내가 승인한 건만/, "freebuff: 결제 승인");
});

test("카탈로그 — 12-10 신규 Hermes Agent가 스스로 스킬을 쌓는 무료 에이전트로 들어갔다", () => {
  const t = byId.hermes;
  assert.ok(t, "hermes 항목이 없다");
  assert.equal(t.cat, "assistant", "hermes: cat");
  assert.equal(t.role, "exec", "hermes: role");
  assert.equal(t.free, "free", "hermes: MIT·무료 플랜");
  assert.equal(t.injectable, true, "hermes: 팀 투입 가능");
  assert.equal(t.initial, "He", "hermes: 초기값");
  assert.equal(t.source, "https://hermesagent.com", "hermes: 공식 출처");
  assert.match(t.scope, /MIT/, "hermes: 라이선스");
  assert.match(t.scope, /2026-12-09 v1\.0\.0 canary/, "hermes: 릴리스");
  assert.match(t.scope, /무료 플랜 \$0/, "hermes: 무료 플랜");
  assert.match(t.scope, /agentskills\.io/, "hermes: 스킬 표준");
  assert.match(t.scope, /Honcho/, "hermes: 사용자 모델");
  assert.match(t.scope, /Singularity/, "hermes: 터미널 백엔드");
  assert.match(t.scope, /OpenClaw/, "hermes: 이사 도구");
});

test("카탈로그 — 12-10 신규 Domyn Agents가 컨테이너 격리 하네스로 들어갔다", () => {
  const t = byId.domyn;
  assert.ok(t, "domyn 항목이 없다");
  assert.equal(t.cat, "coding", "domyn: cat");
  assert.equal(t.role, "code", "domyn: role");
  assert.equal(t.free, "partial", "domyn: 모델 비용 별도");
  assert.equal(t.injectable, true, "domyn: 팀 투입 가능");
  assert.equal(t.initial, "Do", "domyn: 초기값");
  assert.equal(t.source, "https://github.com/DomynAI/domyn-agents", "domyn: 공식 출처");
  assert.match(t.scope, /Apache-2\.0/, "domyn: 라이선스");
  assert.match(t.scope, /2026-12-09 공개/, "domyn: 공개일");
  assert.match(t.scope, /domyn run/, "domyn: 실행 명령");
  assert.match(t.scope, /컨테이너에서 실행/, "domyn: 컨테이너 격리");
  assert.match(t.scope, /72\.0%/, "domyn: 평가 점수");
  assert.match(t.scope, /\$0\.060/, "domyn: 시험당 비용");
});

test("카탈로그 — 12-10 갱신 3건(Antigravity 1.5.26·OpenCode 2.4.6·OpenRouter Muse Ember 1.1)이 반영됐다", () => {
  const ag = byId.antigravity;
  assert.match(ag.scope, /1\.5\.26/, "antigravity: CLI 버전");
  assert.match(ag.scope, /mcpCapabilities\.http/, "antigravity: HTTP MCP");
  assert.match(ag.scope, /\/credentials/, "antigravity: 자격증명 패널");
  assert.match(ag.scope, /call_mcp_tool/, "antigravity: 지연 MCP 로드");
  assert.match(ag.scope, /always-proceed \(turbo\)/, "antigravity: 권한 프리셋 정리");

  const oc = byId.opencode;
  assert.match(oc.scope, /v2\.4\.6/, "opencode: 버전");
  assert.match(oc.scope, /오디오·영상 15개 형식/, "opencode: 미디어 읽기");
  assert.match(oc.scope, /experimental\.server\.pair/, "opencode: 원격 접속 차단 정책");
  assert.match(oc.scope, /psychoscript/, "opencode: Code Mode 엔진");

  const or = byId.openrouter;
  assert.match(or.scope, /muse-ember-1\.1:free/, "openrouter: Muse Ember 무료 라우트");
  assert.match(or.scope, /2026-12-15/, "openrouter: 무료 종료일");
  assert.match(or.scope, /\$0\.07/, "openrouter: 이후 단가");
});

test("카탈로그 — agents-catalog.js 사본이 JSON 과 같다", () => {
  const out = execFileSync(process.execPath, [join(root, "scripts", "catalog.mjs"), "--check"], { encoding: "utf8" });
  assert.match(out, /catalog in sync: 84 tools \/ 11 roles/);
});

test("카탈로그 — 갱신일은 ISO 날짜다", () => {
  assert.match(catalog.updated, ISO_DAY);
});
