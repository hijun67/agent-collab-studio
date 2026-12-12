/* 자동 생성 파일 — 원본은 free-tier-catalog.json 입니다. 직접 고치지 마세요. */
export const FREE_TIER_CATALOG = {
  "version": "1.7.0",
  "updated": "2026-12-12",
  "note": "무료 한도가 있는 AI 서비스 추천 목록 — 화면의 '🎁 무료 한도 추천' 메뉴와 /api/signup-requests 가 이 파일을 원본으로 쓴다. 일일 스캔은 services 배열에 항목을 추가·갱신하고 node scripts/free-tiers.mjs 로 사본을 다시 만든다.",
  "categories": [
    {
      "id": "api",
      "label": "🔑 API 키",
      "title": "API 키 · 개발용",
      "color": "#60a5fa",
      "hint": "키를 받아 ACS 무료 AI 풀·내 앱에 바로 연결"
    },
    {
      "id": "app",
      "label": "💬 앱·채팅",
      "title": "앱·채팅 · 바로 쓰기",
      "color": "#5eead4",
      "hint": "가입하면 웹·앱에서 무료로 사용"
    }
  ],
  "services": [
    {
      "id": "gemini-api",
      "name": "Google Gemini API",
      "en": "Gemini Developer API",
      "provider": "Google AI Studio",
      "cat": "api",
      "tone": "free",
      "badge": "무료 티어 · 카드 불필요",
      "limit": "무료 티어 — 프로젝트 단위 분당(RPM)·하루(RPD) 요청 한도, 태평양시간 자정 리셋. 무료 모델은 **Gemini 4 Hydrogen·3.8 Flash·3.6 Flash·3.5 Flash-Lite·3.1 Flash-Lite·Gemma 4** 등이고 **Gemini 4 Neon·Carbon·Argon은 무료 불가**. 2026-12-01부터 `gemini-2.5-pro` 요청은 3.8 Flash로, `gemini-2.5-flash`는 3.5 Flash-Lite로 자동 라우팅됩니다.",
      "why": "이 사이트의 무료 AI 풀에 이미 연결된 기본 엔진입니다. 키 하나만 있으면 협업 턴과 앱 생성이 Gemini로 이어져, Workers AI 하루 한도를 다 써도 멈추지 않습니다.",
      "needs": [
        "Google 계정"
      ],
      "card": false,
      "phone": false,
      "difficulty": "쉬움",
      "access": "즉시",
      "url": "https://aistudio.google.com/apikey",
      "docs": "https://aistudio.google.com/docs/rate-limits",
      "steps": [
        "aistudio.google.com 에 Google 계정으로 로그인",
        "Create API key → 프로젝트 선택",
        "키를 복사해 ACS의 🔑 API 키 → Gemini 칸에 저장"
      ],
      "note": "무료 티어의 입력·출력은 Google 제품 개선에 사용될 수 있습니다. 2026-12-06 구글이 X에서 '모든 레이트리밋 3배'를 예고했지만, **2026-12-08 확인 결과 3배가 된 것은 Decisions API(Gemini Decision 1)의 유료 티어뿐**이고 무료 티어(200 RPM·50,000 TPM·하루 10,000회)와 Gemini 4 Hydrogen·3.8 Flash 등 다른 모델의 한도는 그대로입니다. Gemini 4 Argon은 2026-12-15부로 AI Studio에서 선택할 수 없고 요청이 Carbon으로 넘어가며, 3.8 Flash의 유료 가격은 2027-01-01부터 두 배가 되지만 무료 티어 이용에는 영향이 없습니다. 결제 계정을 연결하면 유료 티어로 바뀝니다.",
      "checked": "2026-12-09"
    },
    {
      "id": "groq",
      "name": "Groq",
      "en": "GroqCloud API",
      "provider": "Groq",
      "cat": "api",
      "tone": "free",
      "badge": "무료 플랜 · 카드 불필요",
      "limit": "Free 플랜 — gpt-oss-120b 기준 분당 30회 · 하루 1,000회 · 분당 8K 토큰 · 하루 200K 토큰. 한도는 조직 단위로 공유.",
      "why": "이 사이트 무료 AI 풀의 2순위입니다. 응답이 매우 빨라 협업 턴이 길어질 때 대기 시간을 크게 줄여 줍니다.",
      "needs": [
        "이메일 또는 Google 계정"
      ],
      "card": false,
      "phone": false,
      "difficulty": "쉬움",
      "access": "즉시",
      "url": "https://console.groq.com/keys",
      "docs": "https://console.groq.com/docs/rate-limits",
      "steps": [
        "console.groq.com 가입(또는 Google 로그인)",
        "API Keys → Create API Key",
        "키를 복사해 ACS 무료 AI 풀 Groq 칸에 저장"
      ],
      "note": "무료 모델에서 Llama 계열은 빠지고 gpt-oss·Qwen 계열이 남아 있습니다. 앱이 Llama로 실패하면 gpt-oss로 바꾸세요.",
      "checked": "2026-12-05"
    },
    {
      "id": "openrouter",
      "name": "OpenRouter",
      "en": "OpenRouter :free models",
      "provider": "OpenRouter",
      "cat": "api",
      "tone": "free",
      "badge": "무료 모델 11종 · 카드 불필요",
      "limit": "무료 변형(`:free`) **11종** — 분당 20회·하루 50회, 누적 $10 이상 충전하면 하루 1,000회(2026-12-12 OpenRouter 모델 API 466종에서 직접 확인). 목록: `meta/muse-ember-1.1:free`(1,048,576 문맥, **2026-12-15 23:59 PT까지 무료** 뒤 입력 $0.07·출력 $0.35), `~recursive/flint-latest:free`·`recursive/flint-v1.1:free`(262K), `scaledown/toolcall:free`(1M), `liquid/lfm-3-1.7b:free`(262K), `nvidia/nemotron-3.5-super-vl:free`·`nvidia/nemotron-3.5-lightning:free`·`nvidia/nemotron-3-ultra-550b-a55b:free`(1M), `nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free`(256K), `google/gemma-4-26b-a4b-it:free`·`google/gemma-4-31b-it:free`(262K). 같은 날 0원이지만 `:free`가 아닌 `google/lyria-3-pro-preview`·`google/lyria-3-clip-preview`(음악)와 자동 라우터 `openrouter/free`가 따로 있음. **2026-12-11에 `particle-ai/particle-1:free`·`minimax/minimax-m3.1-flash:free`가 목록에서 빠졌음**.",
      "why": "여러 회사의 모델을 한 키로 부르는 게이트웨이입니다. 무료 모델만 골라 두면 한 모델이 막혀도 다음 모델로 넘어가며 협업을 이어 갈 수 있습니다.",
      "needs": [
        "Google·GitHub 또는 이메일 계정"
      ],
      "card": false,
      "phone": false,
      "difficulty": "쉬움",
      "access": "즉시",
      "url": "https://openrouter.ai/keys",
      "docs": "https://openrouter.ai/docs/api_reference/limits",
      "steps": [
        "openrouter.ai 가입 → Keys 메뉴",
        "Create Key (무료 모델만 쓸 거면 크레딧 불필요)",
        "ACS 무료 AI 풀 OpenRouter 칸에 저장"
      ],
      "note": "실패한 요청도 하루 무료 한도에 포함됩니다. 무료 목록은 12-11에 12종에서 11종으로 줄었고, 12-09에 한 번 늘었던 것처럼 자주 바뀌므로 키를 걸기 전에 `openrouter.ai/api/v1/models`나 무료 모델 페이지에서 `:free`를 다시 확인하는 게 좋습니다. Muse Ember 1.1은 무료 기간이 2026-12-15(태평양시간)까지이고, 무료 슬러그가 닫히면 유료 슬러그로 바꿔야 합니다. 같은 모델을 Nous Portal·Vercel AI Gateway·OpenCode Zen·Kilo Gateway·AIHubMix·AnyRouter에서도 무료로 부를 수 있습니다.",
      "checked": "2026-12-12"
    },
    {
      "id": "zai-glm",
      "name": "Z.ai GLM API",
      "en": "Zhipu GLM Flash API",
      "provider": "Z.ai (Zhipu AI)",
      "cat": "api",
      "tone": "free",
      "badge": "Flash 모델 $0 API",
      "limit": "GLM-4.7-Flash · GLM-4.5-Flash · GLM-4.6V-Flash — 입력·출력·캐시 모두 $0. 상위 GLM-5.3·5.4는 유료.",
      "why": "작은 Flash 모델을 사실상 계속 무료로 부를 수 있어 요약·분류·번역 같은 반복 작업에 알맞습니다. 한국어 문서 처리도 무난합니다.",
      "needs": [
        "이메일 또는 전화번호 계정"
      ],
      "card": false,
      "phone": false,
      "difficulty": "보통",
      "access": "즉시",
      "url": "https://z.ai/",
      "docs": "https://docs.z.ai/",
      "steps": [
        "z.ai 가입·로그인",
        "API Keys 메뉴에서 새 키 발급",
        "모델 이름을 GLM-4.7-Flash로 지정해 호출"
      ],
      "note": "무료는 Flash 계열만입니다. 채팅 화면(chat.z.ai)은 계정 없이도 GLM-5.3-Flash로 열립니다.",
      "checked": "2026-12-05"
    },
    {
      "id": "nous-portal",
      "name": "Nous Portal",
      "en": "Nous Research · free models",
      "provider": "Nous Research",
      "cat": "api",
      "tone": "free",
      "badge": "무료 모델 3종 · 카드 불필요",
      "limit": "무료 모델 — `stealth/tinsel-alpha`(1M 문맥)·`upstage/solar-mini-4-5:free`(512K)·`stepfun/step-3.7-flash:free`(250K), 입력·출력 $0. 무료 계정만 있으면 카드 없이 호출하고, 한도는 분당 50회·분당 50만 토큰(문서 기준). 무료 목록은 수시로 바뀝니다.",
      "why": "OpenRouter 밖에 하나 더 있는 무료 문입니다. 1M 문맥 Tinsel Alpha가 코딩·도구 호출용으로 무료라, 무료 AI 풀이 막힐 때 대체 키로 쓰기 좋습니다.",
      "needs": [
        "이메일 또는 Google 계정"
      ],
      "card": false,
      "phone": false,
      "difficulty": "보통",
      "access": "즉시",
      "url": "https://portal.nousresearch.com/models",
      "docs": "https://portal.nousresearch.com/api-docs",
      "steps": [
        "portal.nousresearch.com 가입(Google 또는 이메일)",
        "Models에서 무료 표시(:free) 모델 확인 → API 키 발급",
        "OpenAI 호환 base URL https://inference-api.nousresearch.com/v1 로 호출"
      ],
      "note": "무료 목록이 자주 바뀝니다 — 텐센트 Hy4는 11-30엔 무료였지만 12-02에 빠졌고, Solar Mini 4 → 4.5로 교체됐습니다. 유료 Nous 구독 없이 무료 모델만 쓸 수 있습니다.",
      "checked": "2026-12-06"
    },
    {
      "id": "cloudflare-workers-ai",
      "name": "Cloudflare Workers AI",
      "en": "Workers AI",
      "provider": "Cloudflare",
      "cat": "api",
      "tone": "free",
      "badge": "하루 10,000 Neurons",
      "limit": "하루 10,000 Neurons 무료(무료·유료 Workers 플랜 모두) — 00:00 UTC(한국 09:00) 리셋, 텍스트 생성 분당 300회.",
      "why": "이 사이트가 키 없이 쓰는 기본 엔진입니다. Cloudflare 계정과 API 토큰만 만들면 ACS와 내 다른 앱에서도 계속 무료로 부를 수 있습니다.",
      "needs": [
        "Cloudflare 계정",
        "API 토큰(Workers AI 권한)"
      ],
      "card": false,
      "phone": false,
      "difficulty": "보통",
      "access": "즉시",
      "url": "https://dash.cloudflare.com/profile/api-tokens",
      "docs": "https://developers.cloudflare.com/workers-ai/platform/pricing/",
      "steps": [
        "dash.cloudflare.com 가입·로그인",
        "My Profile → API Tokens → Create Token (Workers AI 템플릿)",
        "계정 ID와 토큰을 내 앱 환경변수에 저장"
      ],
      "note": "kimi·glm·deepseek 등 일부 최신 모델은 무료 한도가 남아도 유료 결제수단이 필요합니다.",
      "checked": "2026-12-05"
    },
    {
      "id": "vercel-ai-gateway",
      "name": "Vercel AI Gateway",
      "en": "AI Gateway",
      "provider": "Vercel",
      "cat": "api",
      "tone": "free",
      "badge": "매달 무료 크레딧 + 무료 모델",
      "limit": "Vercel 팀마다 매달 무료 크레딧 + 무료 모델 서브셋. 2026-12-10 기준 **`meta/muse-ember-1.1`**(구 `stealth/tinsel-alpha`, 1,048,576 문맥, 텍스트·이미지·오디오·영상 입력)이 **2026-12-15(태평양시간)까지 $0**이고 표준 과금은 그 뒤 자동 시작, Flint v1.1(262K)·Beam 1.0 Contributor·Nemotron 3.5 Lightning 등 프로모션 모델도 $0.",
      "why": "1M 문맥의 Muse Ember 1.1을 12-15까지 $0으로 쓸 수 있고, ZDR·프롬프트 미학습이 무료 기간에도 적용됩니다. Claude Code·Codex·Cursor에 명령 한 줄로 붙습니다.",
      "needs": [
        "Vercel 계정(GitHub·이메일)"
      ],
      "card": false,
      "phone": false,
      "difficulty": "쉬움",
      "access": "즉시",
      "url": "https://vercel.com/ai-gateway",
      "docs": "https://vercel.com/docs/ai-gateway/pricing",
      "steps": [
        "vercel.com 가입 → AI Gateway 열기",
        "API 키 생성",
        "모델 ID(예: recursive/flint-v1.1)로 호출"
      ],
      "note": "무료 크레딧은 첫 요청부터 시작됩니다. 크레딧을 구매하면 무료 티어가 끝나고 유료 티어로 바뀝니다. 12-15 뒤에도 계속 쓰려면 `meta/muse-ember-1.1`을 그대로 두면 표준 단가로 청구됩니다.",
      "checked": "2026-12-10"
    },
    {
      "id": "cohere",
      "name": "Cohere",
      "en": "Cohere Trial API",
      "provider": "Cohere",
      "cat": "api",
      "tone": "free",
      "badge": "Trial 키 · 월 1,000회",
      "limit": "Trial API 키 — 월 1,000회 호출 · Command 계열 분당 20회 · 임베딩 분당 2,000 입력 · 카드 불필요.",
      "why": "임베딩·리랭크·요약에 강합니다. 월 1,000회면 블로그 글 요약이나 뉴스 분류 같은 개인 작업에는 충분합니다.",
      "needs": [
        "이메일 계정"
      ],
      "card": false,
      "phone": false,
      "difficulty": "쉬움",
      "access": "즉시",
      "url": "https://dashboard.cohere.com/api-keys",
      "docs": "https://docs.cohere.com/docs/rate-limits",
      "steps": [
        "dashboard.cohere.com 가입",
        "API Keys에서 Trial 키 복사",
        "요약·임베딩 작업에 사용"
      ],
      "note": "Trial 키는 상업적·프로덕션 사용이 허용되지 않습니다. 필요하면 Production 키로 전환해야 합니다.",
      "checked": "2026-12-05"
    },
    {
      "id": "nvidia-nim",
      "name": "NVIDIA NIM",
      "en": "build.nvidia.com hosted NIM",
      "provider": "NVIDIA",
      "cat": "api",
      "tone": "free",
      "badge": "무료 프로토타입 키",
      "limit": "무료 API 키 — 호스팅 모델 80종 이상, 모델별 레이트리밋(계정 상단 표시, 포럼 기준 분당 40회). 크레딧 제도는 폐지.",
      "why": "카드 없이 최신 오픈 모델을 시험해 볼 수 있습니다. 다만 내부 테스트·평가용이라 실제 서비스에 쓰려면 별도 라이선스가 필요합니다.",
      "needs": [
        "NVIDIA Developer 계정(이메일)"
      ],
      "card": false,
      "phone": false,
      "difficulty": "보통",
      "access": "즉시",
      "url": "https://build.nvidia.com/",
      "docs": "https://docs.api.nvidia.com/nim/docs/run-anywhere",
      "steps": [
        "build.nvidia.com 가입(Developer Program)",
        "모델 페이지에서 Get API Key",
        "integrate.api.nvidia.com 로 호출"
      ],
      "note": "약관상 프로덕션 사용 금지·서비스 예고 변경 가능. 레이트리밋 수치는 공식 문서에 없어 계정 화면에서 확인해야 합니다.",
      "checked": "2026-12-05"
    },
    {
      "id": "alibaba-qwen",
      "name": "Alibaba Qwen (Model Studio)",
      "en": "Alibaba Cloud Model Studio",
      "provider": "Alibaba Cloud",
      "cat": "api",
      "tone": "trial",
      "badge": "모델별 100만 토큰 · 90일",
      "limit": "신규 계정 — 모델마다 100만 토큰 무료, 활성화 후 90일. 싱가포르 리전만 해당. Qwen4 Max·Qwen3.8 Max 포함.",
      "why": "모델별로 100만 토큰을 따로 주기 때문에 Qwen4·Qwen3.8 Max를 각각 넉넉히 시험할 수 있습니다. 한국어 문서·번역 실험에 좋습니다.",
      "needs": [
        "Alibaba Cloud 계정",
        "계정 정보(실명) 완성"
      ],
      "card": false,
      "phone": true,
      "difficulty": "어려움",
      "access": "즉시(계정 확인)",
      "url": "https://www.alibabacloud.com/product/modelstudio",
      "docs": "https://www.alibabacloud.com/help/en/model-studio/new-free-quota",
      "steps": [
        "Alibaba Cloud 가입 + 계정 정보 완성",
        "싱가포르 리전에서 Model Studio 활성화",
        "API Key 발급 후 Free Quota Only 켜기"
      ],
      "note": "무료 한도가 끝나면 자동으로 종량 과금으로 넘어갑니다. 'Free Quota Only'를 켜야 과금을 막을 수 있습니다.",
      "checked": "2026-12-05"
    },
    {
      "id": "cerebras",
      "name": "Cerebras Inference",
      "en": "Cerebras Cloud",
      "provider": "Cerebras",
      "cat": "api",
      "tone": "trial",
      "badge": "30일 $5 체험 · 카드 필요",
      "limit": "$5 일회성 크레딧 — 부여 후 30일 만료. gpt-oss-120b 기준 분당 5회 · 분당 30K 토큰 · 하루 100만 토큰. 상시 무료 티어는 없음.",
      "why": "초고속 추론으로 유명하지만 지금은 상시 무료가 아닙니다. 카드 등록이 부담되면 Gemini·Groq을 먼저 쓰는 편이 좋습니다.",
      "needs": [
        "신용카드(검증)",
        "이메일 계정"
      ],
      "card": true,
      "phone": false,
      "difficulty": "어려움",
      "access": "즉시(카드 검증)",
      "url": "https://cloud.cerebras.ai/",
      "docs": "https://inference-docs.cerebras.ai/support/rate-limits",
      "steps": [
        "cloud.cerebras.ai 가입",
        "결제수단 등록 → $5 체험 크레딧 지급",
        "30일 안에 API 키로 실험"
      ],
      "note": "30일이 지나면 자동 결제는 없지만 API가 멈춥니다. 계속 쓰려면 크레딧을 직접 구매해야 합니다.",
      "checked": "2026-12-05"
    },
    {
      "id": "gemini-app",
      "name": "Google Gemini",
      "en": "Gemini web/app",
      "provider": "Google",
      "cat": "app",
      "tone": "free",
      "badge": "무료 플랜",
      "limit": "무료 플랜 — Gemini 3.8 Flash 계열 일일 사용 한도. Deep Research·일부 상위 모델·확장 기능은 유료.",
      "why": "검색·문서·이미지 생성까지 한 화면에서 됩니다. 무료 한도가 차면 같은 Google 계정의 API 키로 이어 쓸 수 있습니다.",
      "needs": [
        "Google 계정"
      ],
      "card": false,
      "phone": false,
      "difficulty": "쉬움",
      "access": "즉시",
      "url": "https://gemini.google.com/",
      "docs": "",
      "steps": [
        "gemini.google.com 접속",
        "Google 계정으로 로그인",
        "바로 질문·문서 첨부"
      ],
      "note": "무료 사용량은 계정·지역·시기에 따라 달라집니다. 한도가 차면 API 키(Gemini API)로 넘어가세요.",
      "checked": "2026-12-05"
    },
    {
      "id": "chatgpt",
      "name": "ChatGPT",
      "en": "ChatGPT Free",
      "provider": "OpenAI",
      "cat": "app",
      "tone": "free",
      "badge": "무료 플랜",
      "limit": "Free — 최신 모델을 하루 몇 회씩 제한 사용. 모델·도구(이미지·음성·에이전트)마다 한도가 다르고, 고급 모델은 Plus 전용.",
      "why": "범용 비서로 코드·문서·이미지 작업을 무료로 시작할 수 있습니다. 초안 작성과 아이디어 정리에 가장 무난합니다.",
      "needs": [
        "이메일·Google·Apple 계정"
      ],
      "card": false,
      "phone": false,
      "difficulty": "쉬움",
      "access": "즉시",
      "url": "https://chatgpt.com/",
      "docs": "",
      "steps": [
        "chatgpt.com 접속",
        "이메일 또는 Google·Apple로 가입",
        "무료 플랜으로 시작"
      ],
      "note": "무료 한도가 차면 시간이 지나 다시 채워집니다. 자동화에 쓰려면 API 키가 별도로 필요합니다.",
      "checked": "2026-12-05"
    },
    {
      "id": "claude",
      "name": "Claude",
      "en": "Claude.ai Free",
      "provider": "Anthropic",
      "cat": "app",
      "tone": "free",
      "badge": "무료 플랜",
      "limit": "Free — 최신 Claude 모델을 하루 메시지 한도 안에서 사용. Projects·일부 도구·고급 모델은 Pro 전용.",
      "why": "긴 글·코드 리뷰에 강점이 있습니다. 블로그 글 다듬기나 코드 설명을 시킬 때 유용합니다.",
      "needs": [
        "이메일 또는 Google 계정"
      ],
      "card": false,
      "phone": false,
      "difficulty": "쉬움",
      "access": "즉시",
      "url": "https://claude.ai/",
      "docs": "",
      "steps": [
        "claude.ai 접속",
        "이메일 또는 Google로 가입",
        "무료 플랜으로 대화 시작"
      ],
      "note": "무료 한도는 짧은 편입니다. 코드 작업을 오래 하려면 Pro나 API 키가 필요합니다.",
      "checked": "2026-12-05"
    },
    {
      "id": "perplexity",
      "name": "Perplexity",
      "en": "Perplexity Free",
      "provider": "Perplexity AI",
      "cat": "app",
      "tone": "free",
      "badge": "무료 검색형 AI",
      "limit": "Free — 기본 검색·답변 무료. Pro 검색(고급 모델·심층 리서치)은 하루 제한 횟수.",
      "why": "출처 링크가 붙은 답을 줍니다. 블로그 글감·사실 확인·시장 조사에 다른 챗봇보다 낫습니다.",
      "needs": [
        "이메일 또는 Google 계정"
      ],
      "card": false,
      "phone": false,
      "difficulty": "쉬움",
      "access": "즉시",
      "url": "https://www.perplexity.ai/",
      "docs": "",
      "steps": [
        "perplexity.ai 접속",
        "가입 또는 게스트로 시작",
        "질문 후 출처 링크 확인"
      ],
      "note": "게스트로도 쓸 수 있지만 검색 기록·스레드 저장은 계정이 필요합니다.",
      "checked": "2026-12-05"
    },
    {
      "id": "kimi",
      "name": "Kimi",
      "en": "Kimi K3",
      "provider": "Moonshot AI",
      "cat": "app",
      "tone": "free",
      "badge": "무료 플랜 · 기본 크레딧",
      "limit": "Free — 기본 에이전트 크레딧, 프로젝트 2개·예약 작업 2개·저장공간 500MB. K3 1M 문맥 채팅 포함.",
      "why": "1M 문맥의 Kimi K3를 무료로도 쓸 수 있습니다. 논문·계약서·긴 코드베이스를 통째로 넣고 요약할 때 강합니다.",
      "needs": [
        "이메일 또는 전화번호"
      ],
      "card": false,
      "phone": true,
      "difficulty": "보통",
      "access": "즉시",
      "url": "https://www.kimi.com/",
      "docs": "https://www.kimi.com/en/help/membership/membership-overview",
      "steps": [
        "kimi.com 가입(이메일·전화 인증)",
        "무료 플랜으로 K3 채팅",
        "긴 문서 첨부해 요약·질문"
      ],
      "note": "무료 크레딧은 월 단위로 새로 채워지고 이월되지 않습니다. Kimi Code는 Plus 이상입니다.",
      "checked": "2026-12-05"
    },
    {
      "id": "mistral",
      "name": "Mistral (Vibe)",
      "en": "Mistral Vibe Free",
      "provider": "Mistral AI",
      "cat": "app",
      "tone": "free",
      "badge": "앱 무료 · API는 유료",
      "limit": "Vibe Free $0 — 제한된 메시지·웹 검색·**제한된 코딩 세션**, 기본 이미지 생성, 커넥터 100+, Mistral Studio 접근. Pro $14.99는 종일 코딩·확장 사고·심층 리서치, 학생 $5.99, Team $24.99·사용자. API는 유료라 키를 만들어도 결제 활성화 전에는 402가 납니다.",
      "why": "2026-12-05 Le Chat이 Vibe로 바뀌면서 채팅·업무·코딩이 한 앱이 됐습니다. 무료 플랜에서도 Mistral Large 4 기반 Vibe for code를 터미널에서 제한적으로 써 볼 수 있습니다.",
      "needs": [
        "이메일 계정"
      ],
      "card": false,
      "phone": false,
      "difficulty": "보통",
      "access": "즉시",
      "url": "https://mistral.ai/products/vibe",
      "docs": "https://docs.mistral.ai/admin/billing-usage/usage-limits/",
      "steps": [
        "vibe.mistral.ai 또는 앱에서 가입(기존 Le Chat 계정은 그대로 이어짐)",
        "Free 플랜으로 채팅·Vibe for code 체험",
        "API가 필요하면 결제를 활성화해야 함"
      ],
      "note": "Free·Pro 모두 공정 사용 한도가 있고 Mistral은 무료 메시지 수를 공개하지 않습니다. Free 모드에서 만든 API 키는 결제 활성화 전까지 모델 호출이 실패합니다(HTTP 402).",
      "checked": "2026-12-07"
    },
    {
      "id": "qwen-chat",
      "name": "Qwen Chat",
      "en": "Qwen Chat",
      "provider": "Alibaba Qwen",
      "cat": "app",
      "tone": "free",
      "badge": "무료 채팅 · 일일 한도",
      "limit": "Free — Qwen4·Qwen3.8 Max 등 최신 모델을 일일 한도 안에서 무료 사용. 이미지·문서 첨부 지원.",
      "why": "한국어·중국어 문서 처리와 이미지 이해가 좋고, 웹에서 바로 무료로 쓸 수 있습니다. Qwen API 무료 한도를 쓰기 전에 맛보기로 좋습니다.",
      "needs": [
        "Alibaba·이메일 계정"
      ],
      "card": false,
      "phone": false,
      "difficulty": "쉬움",
      "access": "즉시",
      "url": "https://chat.qwen.ai/",
      "docs": "",
      "steps": [
        "chat.qwen.ai 접속",
        "계정 로그인",
        "모델 선택 후 질문·문서 첨부"
      ],
      "note": "무료 한도는 모델·시기에 따라 달라집니다. API로 쓰려면 Model Studio 무료 한도 항목을 보세요.",
      "checked": "2026-12-05"
    },
    {
      "id": "ccode",
      "name": "CCode",
      "en": "CCode Free plan",
      "provider": "CCode",
      "cat": "app",
      "tone": "free",
      "badge": "매달 $10 크레딧 · 카드 불필요",
      "limit": "Free 플랜 $0 — GitHub를 연결하면 매달 **$10 크레딧**(5시간마다 $2·매주 $5·매달 $10으로 나눠 충전). GLM 5.4·GLM 5.3·GLM 5.3 Flash·Kimi K3.1 Pro·Qwen 4 Max·Qwen 3.8 Max·DeepSeek V4.1 Flash 7개 오픈 모델에 모델 정가로 차감되고, GLM 5.4 기준 약 650요청·DeepSeek V4.1 Flash 약 23,100요청. 카드 불필요, 한 GitHub 계정이 CCode 계정 하나를 엽니다.",
      "why": "Claude·GPT 구독 없이 터미널 코딩 에이전트를 매달 $0로 돌리는 가장 확실한 무료 경로입니다. 오픈 모델만 쓰므로 크레딧이 오래갑니다.",
      "needs": [
        "GitHub 계정"
      ],
      "card": false,
      "phone": false,
      "difficulty": "쉬움",
      "access": "즉시",
      "url": "https://ccode.si/",
      "docs": "https://ccode.si/docs/plans/free-plan",
      "steps": [
        "ccode.si 에서 GitHub로 가입(또는 이메일 가입 후 GitHub 연결)",
        "`npm i -g @ccode-si/cli` 로 설치(Node 18 이상)",
        "터미널에서 `ccode` 실행 → Free 표시 모델 선택"
      ],
      "note": "무료 크레딧은 CCode 앱 안에서만 쓰입니다. Claude·GPT 같은 유료 모델은 Starter $1/월부터이고, 내 키를 붙이면 플랜 없이도 됩니다.",
      "checked": "2026-12-06"
    },
    {
      "id": "fortytwo",
      "name": "Fortytwo",
      "en": "Fortytwo Engine · 무료 DeepSeek V4.1 Flash",
      "provider": "Fortytwo",
      "cat": "api",
      "tone": "free",
      "badge": "무료 모델 · 카드 없이",
      "limit": "`:free`가 붙은 모델은 잔액과 상관없이 무료 — `deepseek/deepseek-v4.1-flash-1017:free`(문맥 1,048,576·최대 출력 262,144, 도구 호출·구조화 출력)를 무료 등급에서 **분당 10회·시간 250회, 시간당 미캐시 입력 50만·출력 10만, 하루 미캐시 입력 300만·출력 100만 토큰**까지. 한도는 계정의 모든 키가 나눠 쓰고, 넘으면 429와 `Retry-After`.",
      "why": "OpenAI 호환이라 ACS 무료 AI 풀에 키만 넣으면 100만 문맥 작업의 보조 엔진으로 바로 쓸 수 있습니다. 무료 모델은 요청 내용이 서비스 개선에 쓰이므로 민감한 자료는 피하세요.",
      "needs": [
        "이메일 계정"
      ],
      "card": false,
      "phone": false,
      "difficulty": "보통",
      "access": "즉시",
      "url": "https://platform.fortytwo.network/",
      "docs": "https://docs.fortytwo.network/docs/limits",
      "steps": [
        "platform.fortytwo.network 가입",
        "API keys → Create API key (키는 한 번만 보임)",
        "base URL `https://api.fortytwo.network/v1` 에 키를 넣어 호출"
      ],
      "note": "공식 문서의 키 발급 절차는 크레딧 구매 화면을 먼저 안내하지만, 무료 모델은 **잔액 0에서도** 호출됩니다. 무료 모델 요청은 수집돼 모델 개선에 쓰일 수 있고, 예고 없이 바뀌거나 내려갈 수 있습니다.",
      "checked": "2026-12-07"
    },
    {
      "id": "dl-new",
      "name": "dl.new",
      "en": "Directionally Local · 코딩 에이전트 라우터",
      "provider": "Directionally Local",
      "cat": "api",
      "tone": "trial",
      "badge": "무료 10M 토큰/주 · 카드 불필요",
      "limit": "GitHub 로그인만 하면 **주당 10M DeepSeek V4.1 Flash 토큰**(95.5% 캐시 가정)이 무료이고 카드가 필요 없습니다. 첫 한도를 다 쓰면 50M 토큰을 한 번 더 채워 주고, 주간 예산은 월요일 00:00 UTC에 다시 찹니다. 넘으면 요청이 멈출 뿐 초과 요금은 없습니다. 유료는 Starter $7·Plus $20·Max $60.",
      "why": "Claude Code·OpenCode·Codex·Pi·T3 Code·Cline·Zed에 `dl claude` 한 줄로 붙여, 내 구독이 막혔을 때 DeepSeek V4.1 Flash로 코딩을 이어 갈 수 있습니다.",
      "needs": [
        "GitHub 계정(가입 기간 확인)"
      ],
      "card": false,
      "phone": false,
      "difficulty": "쉬움",
      "access": "즉시",
      "url": "https://dl.new/pricing",
      "docs": "https://dl.new/",
      "steps": [
        "`curl -fsSL https://dl.new | sh` 로 설치",
        "`dl` 실행 → 브라우저에서 GitHub 로그인",
        "쓸 에이전트 선택 (`dl claude`·`dl opencode`·`dl codex` …)"
      ],
      "note": "무료분은 체험 성격이라 언제든 중단될 수 있고, 새로 만들었거나 신고된 GitHub 계정은 거절될 수 있습니다. 토큰 수는 95.5% 캐시를 가정한 값이라 세션이 캐시를 덜 쓰면 더 빨리 줄어듭니다.",
      "checked": "2026-12-07"
    },
    {
      "id": "subq",
      "name": "SubQ Savant 1.4",
      "en": "Subquadratic · 4M 문맥 추론 모델",
      "provider": "Subquadratic",
      "cat": "api",
      "tone": "trial",
      "badge": "12/13까지 무료 · 카드 없이",
      "limit": "`subq-savant-1.4`(별칭 `subq-savant-latest`)가 **2026-12-13까지** 공식 API에서 입력·이미지 입력·캐시 입력·출력 모두 $0(추론 토큰은 출력으로 계산돼 무료). 한 요청에 **최대 4M 토큰**을 넣을 수 있고, 추론 강도·파일/이미지 입력·함수 호출·구조화 출력을 OpenAI 호환 Chat Completions·Responses로 제공. 12-14부터는 입력 $0.10·캐시 $0.01·출력 $0.50/1M이고, 같은 콘솔의 결정 모델 SubQ Snap 1.3도 현재 무료.",
      "why": "저장소 전체·긴 에이전트 기록·수백 개 문서를 쪼개거나 요약하지 않고 한 번에 넣어 조사·리뷰할 수 있습니다. ACS 무료 AI 풀에 키만 넣으면 긴 문맥 보조 엔진이 됩니다.",
      "needs": [
        "이메일 계정"
      ],
      "card": false,
      "phone": false,
      "difficulty": "쉬움",
      "access": "즉시",
      "url": "https://www.subq.ai/",
      "docs": "https://www.subq.ai/",
      "steps": [
        "SubQ 콘솔에서 가입 후 API 키 생성",
        "base URL `https://api.subq.ai/v1` 에 키를 넣기",
        "model `subq-savant-1.4`로 호출(4M 토큰까지 한 요청)"
      ],
      "note": "공식 페이지에 'Free until December 13 · ends December 13'으로 종료일이 명시돼 있습니다. 무료 기간이 끝나면 키를 쓰지 않는 한 청구는 없고 유료 단가로 바뀝니다.",
      "checked": "2026-12-08"
    },
    {
      "id": "scoutcode",
      "name": "ScoutCode Scout",
      "en": "Scout · 무료 데스크톱 코딩 에이전트",
      "provider": "ScoutCode",
      "cat": "app",
      "tone": "free",
      "badge": "하루 400회 · 카드·계정 없이",
      "limit": "Scout 데스크톱 앱에 내장된 무료 모델(Qwen 3.8 27B·GPT 6 Luna·Nemotron 3 Ultra·Nemotron 3.5 Super VL·MiniMax M3.1 Flash·Agnes 3.0 Flash·DeepSeek V4.1 Flash·Claude Haiku 5.5 등 9개)로 **계정 없이 하루 200회(분당 10회), 무료 계정 확인(Discord·Google·GitHub·PC) 시 하루 400회(분당 15회, 확인 전 300회)**. 회수는 에이전트가 밟는 단계(도구 호출 포함)마다 1회로 세므로 한 작업이 여러 회를 쓰고, 한 모델이 한도에 걸리면 같은 대화·파일로 다음 무료 모델이 이어받습니다. 카드·체험·API 키 없음.",
      "why": "구독 없이 코드 읽기·수정·테스트 실행을 맡길 수 있는 가장 단순한 무료 경로입니다. Windows·macOS·Linux 데스크톱 앱 하나로 끝납니다.",
      "needs": [
        "없음 — 계정 없이 시작(선택: Discord·Google·GitHub·PC 확인)"
      ],
      "card": false,
      "phone": false,
      "difficulty": "쉬움",
      "access": "즉시",
      "url": "https://scoutcode.dev",
      "docs": "https://github.com/gentraxyz/scoutcode",
      "steps": [
        "scoutcode.dev에서 Windows·macOS·Linux 설치 파일 내려받기(SmartScreen 경고는 More info → Run anyway)",
        "프로젝트 폴더 열기 — `SCOUT.md`·`AGENTS.md`·`CLAUDE.md`가 있으면 읽음",
        "요청을 쓰고 편집·명령은 diff 카드에서 승인"
      ],
      "note": "읽은 파일·명령 출력은 고른 모델 제공자에게 전송되고 ScoutCode는 요청 내용을 DB에 쓰지 않고 10분만 메모리에 둡니다. 설치 파일은 아직 코드 서명 전입니다.",
      "checked": "2026-12-08"
    },
    {
      "id": "requesty",
      "name": "Requesty",
      "en": "Requesty :free 게이트웨이",
      "provider": "Requesty",
      "cat": "api",
      "tone": "free",
      "badge": "무료 모델 13종 · 하루 200회 · 카드 불필요",
      "limit": "Free $0 — **모든 무료 모델**을 OpenAI 호환 게이트웨이(`https://router.requesty.ai/v1`)로, **하루 200회·분당 20회**(유료 전환 시 하루 1,000회·분당 60회, 한도는 무료 모델 전체 합산). 2026-12-10 문서 기준 무료 모델 13종 — `nvidia/nemotron-3-ultra-550b-a55b`·`nvidia/nemotron-3-super-120b-a12b`·`nvidia/nemotron-3-nano-30b-a3b`(1M 문맥), `nemotron-3-nano-omni-30b-a3b-reasoning`(131K), `poolside/laguna-xs.2`·`laguna-m.1`, `google/gemma-4-31b-it`(262K), `mistral/leanstral-1-5`, `nvidia/muse-glimmer-30b`, `novita/ling-3.1-flash` 등 입력·출력 $0. 라우팅·캐시·폴백·지출 추적·EU 데이터 거주지까지 무료 티어에 포함, 카드 불필요.",
      "why": "무료 모델만 골라 쓰는 두 번째 게이트웨이입니다. OpenRouter 하루 한도가 막히면 키 하나 더로 같은 OpenAI 호환 코드에서 넘어갈 수 있습니다.",
      "needs": [
        "이메일 계정"
      ],
      "card": false,
      "phone": false,
      "difficulty": "쉬움",
      "access": "즉시",
      "url": "https://www.requesty.ai/free-models",
      "docs": "https://docs.requesty.ai/features/free-models",
      "steps": [
        "requesty.ai에서 무료 계정 만들기(카드 없음)",
        "API 키 생성 → `https://router.requesty.ai/v1` OpenAI 호환 주소로 호출",
        "모델 ID를 무료 모델 중에서 고르기(무료 표시 확인)"
      ],
      "note": "무료 모델 목록은 제공자가 바꾸면 함께 바뀝니다(문서에는 13종, 사이트 요약에는 4종만 노출). 유료 모델은 제공자 정가에 5%를 더하지만 무료 티어에는 해당하지 않습니다. 무료 모델은 예고 없이 유료로 바뀔 수 있다고 문서에 적혀 있습니다.",
      "checked": "2026-12-10"
    },
    {
      "id": "muse",
      "name": "Meta Muse",
      "en": "뮤즈 · 메타의 개인 AI 에이전트",
      "provider": "Meta",
      "cat": "app",
      "tone": "free",
      "badge": "무료 사용 한도 · 2026-12-10 한국 출시",
      "limit": "**무료 $0** — 사용 한도가 있고 메타 고객센터는 숫자를 공개하지 않으며(한국 출시 보도는 주당 1억 토큰으로 전함), 리셋되면 다시 사용합니다. Power $20/월(주 500M Muse 토큰+하루 전화 10회), Maximum $100/월(주 3B+하루 20회). 한도에 닿으면 기다리거나 추가 토큰을 사면 되고 추가분은 만료되지 않습니다. iOS·안드로이드·웹·왓츠앱에서 사용, 한국어 지원.",
      "why": "한국어로 쓰는 메타의 개인 에이전트입니다. 무료 한도 안에서 메일 정리·예약·쇼핑을 맡기고 결제·발송만 직접 승인하는 방식으로 먼저 써 볼 수 있습니다.",
      "needs": [
        "메타 계정(페이스북·인스타그램 또는 이메일·전화)",
        "18세 이상"
      ],
      "card": false,
      "phone": false,
      "difficulty": "쉬움",
      "access": "즉시",
      "url": "https://muse.ai/",
      "docs": "https://www.meta.com/help/subscriptions/1021145227643680/",
      "steps": [
        "앱스토어·플레이스토어에서 Meta Muse 설치(또는 muse.ai 접속)",
        "메타 계정으로 로그인 — 한국은 2026-12-10부터",
        "이메일·캘린더 등 연결 앱과 권한을 고르고 첫 목표 지정"
      ],
      "note": "구독 혜택과 가용 범위는 지역·계정에 따라 다르고, 무료 사용 한도의 크기는 메타가 공개하지 않습니다. 실행은 사람마다 주는 Muse Secure VM에서 이뤄지고, 보내기·결제 전 승인과 감사 기록이 기본입니다. 2026-12-11 확인: 메타 고객센터는 여전히 무료 한도 숫자를 싣지 않고 앱 설정 → 구독에서 잔량·초기화 시점을 보라고만 안내합니다. 한국 보도(뉴스1·전자신문)는 무료 주당 1억 토큰과, 가입 48시간 안에 추천 코드를 넣으면 코드 주인·넣은 사람 모두에게 10억 토큰을 준다고 전합니다. 요금은 Power $20(주 5억)·Maximum $100(주 30억)이고 한국 결제 표기는 원화 기준 약 2만 9,000원·14만 9,000원입니다.",
      "checked": "2026-12-11"
    },
    {
      "id": "freebuff",
      "name": "Freebuff (Buffy)",
      "en": "Buffy · 광고로 무료인 개인비서",
      "provider": "Freebuff",
      "cat": "app",
      "tone": "free",
      "badge": "무료·무제한 · 광고 기반",
      "limit": "**무료·무제한**(제작사 표기) — 구독·크레딧 없이 방해가 적은 광고로 운영합니다. 자기 클라우드 컴퓨터와 브라우저, 수천 앱 연결(Gmail·캘린더·Slack·Notion·Linear·Stripe 등), 예약 실행, 결제는 승인한 건만. 웹·데스크톱·iOS·안드로이드·터미널.",
      "why": "개인비서를 돈 들이지 않고 오래 써 보고 싶을 때 부담이 가장 적습니다. 코딩 작업은 Freebuff 코딩 에이전트나 내 Claude Code·Codex로 넘겨 처리합니다.",
      "needs": [
        "Freebuff 계정(이메일)"
      ],
      "card": false,
      "phone": false,
      "difficulty": "쉬움",
      "access": "즉시",
      "url": "https://freebuff.com/buffy",
      "docs": "https://freebuff.com/docs/buffy",
      "steps": [
        "freebuff.com에서 계정 만들기",
        "웹·데스크톱·폰 앱 중 하나로 Buffy 스레드 열기",
        "Gmail·캘린더 등 연결하고 첫 잡일을 맡기기"
      ],
      "note": "무료·무제한은 제작사의 주장이고 화면에 광고가 붙습니다. 결제 카드는 승인용으로만 쓰이고, 사이트 로그인은 Buffy의 브라우저에서 이뤄집니다.",
      "checked": "2026-12-10"
    },
    {
      "id": "hermes",
      "name": "Hermes Agent",
      "en": "Hermes · Nous Research",
      "provider": "Nous Research",
      "cat": "app",
      "tone": "free",
      "badge": "MIT · 무료 플랜",
      "limit": "Nous Portal **Free $0**(pay as you go) — 무료 모델만, 표준 레이트리밋, 클라우드 머신 없음, 호스팅 도구(웹 검색·이미지·음성·클라우드 브라우저) 없음. Plus $20/월은 공유 사용량+4GB·25GB 클라우드 머신, Super $100(4GB·100GB), Ultra $200(8GB·100GB). 직접 설치하면 **MIT로 무료**이고 모델은 내 키·내 엔드포인트.",
      "why": "무료 모델만으로도 기억·스킬이 쌓이는 에이전트를 써 볼 수 있고, 텔레그램·슬랙·왓츠앱에서 부르는 용도로 특히 편합니다.",
      "needs": [
        "Nous Portal 계정 또는 모델 제공자 키"
      ],
      "card": false,
      "phone": false,
      "difficulty": "보통",
      "access": "즉시",
      "url": "https://hermesagent.com",
      "docs": "https://hermes-agent.nousresearch.com/docs",
      "steps": [
        "hermesagent.com에서 무료로 시작(클라우드 머신은 Plus부터) 또는 `curl -fsSL https://hermesagent.com/install.sh | bash`로 직접 설치",
        "`hermes model`로 무료 모델 또는 내 키 모델 선택",
        "텔레그램·슬랙 등 채널을 붙이고 첫 작업 맡기기"
      ],
      "note": "무료 플랜은 무료 모델만 쓰고 클라우드 머신·호스팅 도구가 빠집니다. 사용량은 하루·주·월 단위로 리셋됩니다. 학습 루프·벤치마크 수치는 제작사 주장입니다.",
      "checked": "2026-12-10"
    },
    {
      "id": "lumo",
      "name": "Lumo (Proton)",
      "en": "Lumo · Proton의 프라이버시 AI",
      "provider": "Proton",
      "cat": "app",
      "tone": "free",
      "badge": "무료 플랜 · 카드 불필요 · 스위스",
      "limit": "**Free $0** — 메시지와 채팅 기록, Skills·Projects·예약 작업, 이미지 생성이 제한된 범위에서 무료이고 **Lumo Code도 무료 플랜에 들어가지만 내 API 키가 필요**합니다(Proton Lumo API 키는 Ultra부터). Basic $9.99/월·Plus $19.99/월·Ultra $39.99/월(월 $50 API 크레딧+API 접근)로 한도가 늘어납니다. 요청은 스위스·EU에서 처리되고 모델 학습에 쓰지 않으며, Lumo 계정에 저장된 세션은 제로 액세스 암호화로 Proton도 읽지 못합니다.",
      "why": "가입만 하면 카드 없이 쓰는 프라이버시 우선 AI입니다. 무료 범위에서 일상 대화·문서 작업을 해 보고, 코딩까지 맡길 때만 내 키나 유료 플랜을 붙이면 됩니다.",
      "needs": [
        "Proton 계정(무료)"
      ],
      "card": false,
      "phone": false,
      "difficulty": "쉬움",
      "access": "즉시",
      "url": "https://lumo.proton.me/",
      "docs": "https://proton.me/ko/blog/lumo-code-api",
      "steps": [
        "lumo.proton.me 에서 Proton 계정으로 로그인(무료 가입)",
        "웹·데스크톱 앱(macOS·Windows·Linux)·아이폰·안드로이드 중 하나에서 대화 시작",
        "코딩까지 쓰려면 Lumo Code를 설치하고 내 Claude·OpenAI·OpenRouter 키나 Ollama·LM Studio 로컬 모델을 연결"
      ],
      "note": "무료 플랜은 메시지·이미지 생성·Skills·Projects·예약 작업 수가 제한되고, Lumo Code의 기본 Lumo 2.0 Max 모델을 쓰려면 Ultra($39.99/월, 월 $50 크레딧)가 필요합니다. 내 키·로컬 모델로 쓰는 Lumo Code는 도구 자체가 무료(GPL-3.0)입니다.",
      "checked": "2026-12-11"
    },
    {
      "id": "packet-ai",
      "name": "packet.ai Token Factory",
      "en": "packet.ai · GPU 임대사의 토큰 공장",
      "provider": "HOSTED AI (packet.ai)",
      "cat": "api",
      "tone": "trial",
      "badge": "12/16까지 토큰 $0 · 카드 없이 · 문자 인증",
      "limit": "**2026-12-16까지 입력·출력 토큰 전부 $0** — 오픈 웨이트 모델 `DeepSeek-V4.1-Flash-NVFP4`(131K 문맥)·`MiniMax-M3.1-Flash`(131K)·`Qwen2.5-1.5B-Instruct`(33K)를 OpenAI SDK 호환(base_url `https://api.packet.ai/v1`, 스트리밍·JSON 모드·도구 호출)으로 부를 수 있고, Kimi K3는 '곧'으로 예고. 유휴 시간 요금은 원래 없음. 신규·기존 계정 모두 해당하며 카드가 필요 없음. 12-16 이후 유료 단가는 1M 토큰당 DeepSeek 입력 $0.23·출력 $0.85, MiniMax $0.15·$0.60, Qwen $0.10·$0.10(2026-11 기준).",
      "why": "카드 없이 문자 인증 한 번으로 5일 동안 DeepSeek·MiniMax 최신 Flash를 공짜로 부를 수 있습니다. ACS 무료 AI 풀에 키를 넣어 글·요약·코드 생성 품질을 다른 제공자와 견줘 보는 단기 실험에 맞습니다.",
      "needs": [
        "이메일 또는 Google 계정",
        "휴대폰 문자 인증(SMS 1회)"
      ],
      "card": false,
      "phone": true,
      "difficulty": "쉬움",
      "access": "즉시",
      "url": "https://packet.ai/token-factory-free",
      "docs": "https://dash.packet.ai/",
      "steps": [
        "packet.ai Token Factory 페이지에서 'Get your free API key' → dash.packet.ai 가입",
        "휴대폰 번호로 온 SMS 코드 확인(안 하면 좋은 키도 401)",
        "모델 ID 확인 → API 키 생성 → base_url `https://api.packet.ai/v1` 에 키 넣어 호출"
      ],
      "note": "요청 한도(429 기준)는 공개하지 않고 대시보드에서만 보입니다. 약관상 프롬프트로 모델을 학습하지 않습니다. 12-16이 지나면 유료 단가로 넘어가므로 키를 쓰지 않으면 청구되지 않습니다.",
      "checked": "2026-12-12"
    },
    {
      "id": "scaledown",
      "name": "ScaleDown",
      "en": "ScaleDown · 압축·요약·분류 특화 5모델",
      "provider": "ScaleDown AI",
      "cat": "api",
      "tone": "trial",
      "badge": "12월 무제한 무료 · 한도 없음",
      "limit": "**2026년 12월 한 달 무제한 무료, 레이트리밋 없음**(공식 요금 페이지) — 일반 채팅 모델이 아니라 작업별 특화 모델 5종: 추출(Extract)·요약(Summarize)·분류(Classify)·압축(Compress)·도구 호출(Tool Call). 정가가 0원으로 표시되어 입력 텍스트 $0.05 → $0.00/1M, 이미지 입력 $0.15 → $0.00/1M, 출력은 원래 무료. 12월 이후 가격·종료 시점은 공식 페이지에 적혀 있지 않음(일부 소개 글은 신규 계정 1M~50M 무료 토큰으로 안내).",
      "why": "긴 문서·RAG 문맥을 큰 모델에 넣기 전에 압축·요약하고, 정해진 스키마로 값을 뽑아내는 일을 12월 동안 공짜로 돌릴 수 있습니다. ACS 글 요약·분류 파이프라인 앞단에 붙이기 좋습니다.",
      "needs": [
        "이메일 계정"
      ],
      "card": false,
      "phone": false,
      "difficulty": "쉬움",
      "access": "즉시",
      "url": "https://www.scaledown.ai/pricing/",
      "docs": "https://docs.scaledown.ai/",
      "steps": [
        "scaledown.ai에서 가입 후 대시보드에서 API 키 만들기",
        "5개 모델(extract·summarize·classify·compress·toolcall) 중 필요한 것을 골라 호출",
        "12월이 끝나기 전에 종료 시점·이후 단가를 다시 확인"
      ],
      "note": "일반 글 생성용 모델이 아니라 작업별 특화 모델이라 자유 대화에는 쓸 수 없습니다. 12월 프로모션의 종료 시점과 이후 가격이 공식 페이지에 없어 1월 전에 다시 확인해야 합니다. `scaledown/toolcall:free`로 OpenRouter에서도 부를 수 있습니다.",
      "checked": "2026-12-12"
    }
  ]
};

export const FREE_TIER_SERVICE_IDS = FREE_TIER_CATALOG.services.map((s) => s.id);
export const FREE_TIER_BY_ID = new Map(FREE_TIER_CATALOG.services.map((s) => [s.id, s]));
export function freeTierService(id) { return FREE_TIER_BY_ID.get(String(id || "")) || null; }
