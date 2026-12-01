/* 자동 생성 파일 — 원본은 agents-catalog.json 입니다. 직접 고치지 마세요. */
window.ACS_CATALOG = {
  "version": "3.0.0",
  "updated": "2026-12-01",
  "note": "무료 에이전트 가이드(GUIDE) 44개 항목과 팀 투입 역할 정의. 일일 스캔은 tools 배열에 항목을 추가하고 injectable·role을 지정하면 된다. status(tone·label·note)가 있으면 카드에 상태 띠로 표시된다.",
  "roles": [
    {
      "id": "lead",
      "label": "총괄",
      "kind": "fixed",
      "hint": "목표·조율·최종 종합",
      "stages": [
        1,
        4,
        7,
        10
      ],
      "task": "범위·성공 기준 확정과 최종 종합",
      "output": "최종 결과물 리포트"
    },
    {
      "id": "exec",
      "label": "실행",
      "kind": "fixed",
      "hint": "실행 분해·일정·리소스",
      "stages": [
        2,
        5,
        8
      ],
      "task": "실행 5단계·일정 설계",
      "output": "실행 단계 초안·체크리스트"
    },
    {
      "id": "verify",
      "label": "검증",
      "kind": "fixed",
      "hint": "허점·리스크·품질 기준",
      "stages": [
        3,
        6,
        9
      ],
      "task": "리스크·품질 게이트 검증",
      "output": "리스크 점검·품질 기준"
    },
    {
      "id": "code",
      "label": "코드 구현/PR",
      "kind": "inject",
      "hint": "저장소를 고쳐 PR로 넘김",
      "stages": [
        2,
        5
      ],
      "task": "코드 변경 PR 3건 생성·셀프 리뷰",
      "output": "PR 3건 링크와 변경 요약"
    },
    {
      "id": "ide",
      "label": "IDE/CLI 실행",
      "kind": "inject",
      "hint": "편집기·터미널에서 직접 실행",
      "stages": [
        5,
        8
      ],
      "task": "IDE·CLI 실행 순서와 오류 수정 기록",
      "output": "실행 명령 순서와 오류 수정 로그"
    },
    {
      "id": "browser",
      "label": "브라우저 검증",
      "kind": "inject",
      "hint": "화면·로그인 흐름을 직접 확인",
      "stages": [
        3,
        6
      ],
      "task": "실제 화면 시나리오 3건 검증",
      "output": "화면 검증 시나리오와 확인 결과"
    },
    {
      "id": "local",
      "label": "로컬 추론/초안",
      "kind": "inject",
      "hint": "내 PC 모델로 초안·요약 생성",
      "stages": [
        2,
        7
      ],
      "task": "로컬 모델로 초안 3편 생성",
      "output": "로컬 모델 초안 3편"
    },
    {
      "id": "research",
      "label": "리서치/비교",
      "kind": "inject",
      "hint": "여러 서비스의 조건·가격 비교",
      "stages": [
        3,
        6
      ],
      "task": "무료 조건·가격 비교표 1장",
      "output": "무료 조건 비교표 1장"
    },
    {
      "id": "spec",
      "label": "스펙 설계",
      "kind": "inject",
      "hint": "요구사항을 스펙 문서로 고정",
      "stages": [
        2,
        6
      ],
      "task": "스펙 문서 3장(범위·인터페이스·완료 조건)",
      "output": "스펙 문서 3장"
    },
    {
      "id": "docs",
      "label": "문서/정리",
      "kind": "inject",
      "hint": "문서·안내문 정리",
      "stages": [
        7,
        8
      ],
      "task": "결과물 문서·README 정리",
      "output": "README·브리프 정리본"
    },
    {
      "id": "qa",
      "label": "테스트/QA",
      "kind": "inject",
      "hint": "재현·회귀 테스트로 확인",
      "stages": [
        3,
        9
      ],
      "task": "재현 절차·회귀 체크 12건 실행",
      "output": "회귀 체크 12건 결과"
    }
  ],
  "core": [
    "pickle",
    "gemini",
    "codex"
  ],
  "tools": [
    {
      "id": "pickle",
      "cat": "assistant",
      "name": "피클",
      "en": "Pickle",
      "free": "free",
      "badge": "무료 플랜",
      "one": "일정·웹·메일·생활 행정·배포까지 직접 처리하는 개인 비서형 에이전트.",
      "scope": "무료 플랜 제공 · 브라우저·일정·메일·생활 행정·사이트 배포를 도구로 직접 실행",
      "mission": {
        "title": "피클로 생활 행정 5건 일괄 처리",
        "goal": "2주 안에 미뤄 둔 서류 제출·예약·문의 5건을 피클에게 맡겨 직접 끝낸다",
        "context": "무료 플랜, 하루 30분, 예산 0원, 결제·계약은 본인 승인 후 진행"
      },
      "agentId": "pickle",
      "injectable": false,
      "self": false,
      "initial": "피",
      "color": "#5eead4",
      "limit": "",
      "role": "lead"
    },
    {
      "id": "gemini-tasks",
      "cat": "assistant",
      "name": "제미나이 태스크",
      "en": "Gemini Tasks",
      "free": "free",
      "badge": "무료 (한국 포함)",
      "one": "조사·정리·예약처럼 반복되는 일을 대신 실행하는 구글의 작업 에이전트. 2026-11-17부터 한국에서도 구독 없이 무료로 열렸다.",
      "scope": "2026-11-17부터 미국·일본·한국·캐나다·호주·인도에서 구독 없이 무료(Gemini 4 Hydrogen) · 18세 이상 개인 구글 계정과 기록(History) 켜기가 필요하고 회사·학교 계정은 안 됨 · 무료·AI Plus는 하루 1회까지 밤·낮·저녁 같은 넓은 시간대에 실행(정확한 시각·하루 여러 번은 Pro/Ultra), 활성 스케줄 10개까지(Pro/Ultra 50개) · 이메일 도착·주제 감시 모니터는 Pro/Ultra 전용 · 작업마다 격리된 가상 머신에서 실행, 결제 전 확인·구매 전 승인, 지출 상한 설정 · 미국에서는 사업자 전화 걸기·Google Pay 결제·문자로 지시·gemini@google.com 전달도 시작 · Gemini 앱·맥 앱·gemini.google.com에서 사용",
      "mission": {
        "title": "제미나이 태스크로 주간 조사 업무 자동화",
        "goal": "3주 안에 매주 반복되는 시장 조사 3건을 제미나이 태스크에 맡겨 보고서 초안까지 받는다",
        "context": "구글 계정 무료 사용, 평일 저녁 하루 1시간, 예산 0원, 조사 주제는 생활 금융"
      },
      "agentId": "gemini",
      "injectable": false,
      "self": false,
      "initial": "G",
      "color": "#60a5fa",
      "limit": "하루 1회 · 활성 10개",
      "role": "exec",
      "source": "https://support.google.com/gemini/answer/17094710"
    },
    {
      "id": "codex",
      "cat": "coding",
      "name": "코덱스",
      "en": "Codex · ChatGPT Free",
      "free": "partial",
      "badge": "부분 무료",
      "one": "코드를 읽고 고치고 테스트까지 돌리는 코딩 에이전트.",
      "scope": "ChatGPT 무료 플랜 데스크톱 앱에서 사용 가능 · 웹·CLI·IDE 확장은 유료",
      "mission": {
        "title": "코덱스 무료판으로 4컷 생성기 버그 3건 수정",
        "goal": "1주 안에 4컷 생성기의 이미지 저장·중복 클릭·모바일 레이아웃 문제 3건을 고쳐 다시 배포한다",
        "context": "ChatGPT 무료 플랜 데스크톱 앱만 사용, 평일 저녁 하루 2시간, 예산 0원, 코드는 GitHub 저장소 그대로"
      },
      "agentId": "codex",
      "injectable": false,
      "self": false,
      "initial": "C",
      "color": "#c4b5fd",
      "limit": "",
      "role": "verify"
    },
    {
      "id": "antigravity",
      "cat": "coding",
      "name": "Google Antigravity",
      "en": "Antigravity",
      "free": "partial",
      "badge": "주간 무료 할당량",
      "one": "편집기 안에서 계획·실행·검증을 나눠 돌리는 구글의 에이전트 IDE·CLI. 2026-11-30부로 무료 플랜 모델은 Gemini 4 Hydrogen 한 종만 남았다.",
      "scope": "무료 플랜(개인 구글 계정)에 주간으로 다시 차는 기준 할당량 + 주간 한도, 할당량은 프롬프트 수가 아니라 에이전트가 한 일의 양으로 계산 · 2026-11-30부로 Free·AI Plus에서 Claude Sonnet/Opus 4.6 · GPT-OSS-120b · Gemini 4 Argon · Gemini 3.8 Flash 제거, 기본 모델 Gemini 4 Hydrogen만 남음(계획·실행 모두 Hydrogen) · 무료 플랜에도 CLI(`agy`)·예약 작업·서브에이전트·병렬 백그라운드 에이전트·브라우저 사용이 포함되고 탭 자동완성은 무제한 · 모델 선택기에서 주간·5시간 남은 한도를 보고, 무료는 한도를 더 사거나 BYOK·내 엔드포인트를 붙일 수 없음 · 워크스페이스(회사) 계정은 별도 제한 · 2026-11-26 공개된 이슈(antigravity-cli #1890)에서 `agy` 1.5.17의 `--agent`(커스텀 에이전트)가 같은 토큰에 주간·5시간 쿼터를 정확히 4.00배 소모하는 것으로 측정됐고, 저장소 협력자가 \"의도된 동작\"이라고 답변 — 기본 에이전트(`agy acp`)는 예전과 같은 비율",
      "mission": {
        "title": "Antigravity 주간 할당량으로 뉴스 검색 앱 개선",
        "goal": "1주 안에 뉴스 검색 앱에 필터 1개를 추가하고 주간 무료 할당량 안에서 테스트까지 끝낸다",
        "context": "주간 무료 할당량만 사용, 무료 모델은 Gemini 4 Hydrogen 한 종, 평일 저녁 하루 1시간, 예산 0원, Windows 데스크톱"
      },
      "agentId": "antigravity",
      "injectable": true,
      "self": false,
      "initial": "A",
      "color": "#c4b5fd",
      "limit": "주간 무료 할당량",
      "role": "ide",
      "source": "https://antigravity.google/docs/models"
    },
    {
      "id": "jules",
      "cat": "coding",
      "name": "Google Jules",
      "en": "Jules",
      "free": "free",
      "badge": "읽기 전용 · 12/31 종료",
      "status": {
        "tone": "sunset",
        "label": "읽기 전용 · 2026-12-31 종료 예정",
        "note": "2026-11-11부터 읽기 전용으로 전환, 12-31 서비스 종료 후 Google Antigravity로 통합. Jules Tools로 세션·메모리·설정 내보내기만 가능"
      },
      "one": "GitHub 저장소를 맡기면 비동기로 고쳐 오던 코딩 에이전트. 지금은 읽기 전용이고 12월 31일에 끝난다.",
      "scope": "무료는 하루 15개 태스크였고, 2026-11-11부터 읽기 전용 · 2026-12-31 서비스 종료(Google Antigravity 통합) · 남은 기간에는 기존 세션 마무리와 Jules Tools 데이터 내보내기만 가능",
      "mission": {
        "title": "Jules 세션·설정을 Antigravity로 옮기기",
        "goal": "12월 31일 전에 Jules Tools로 세션·메모리·설정을 내 PC에 내보내고, 남은 작업을 Antigravity에서 이어 갈 목록으로 정리한다",
        "context": "Jules는 읽기 전용, 내보내기는 Jules Tools(npm), 평일 저녁 하루 30분, 예산 0원"
      },
      "agentId": "jules",
      "injectable": true,
      "self": false,
      "initial": "J",
      "color": "#c4b5fd",
      "limit": "읽기 전용 · 12/31 종료",
      "role": "code",
      "source": "https://jules.google/docs/changelog"
    },
    {
      "id": "copilot",
      "cat": "coding",
      "name": "GitHub Copilot Free",
      "en": "Copilot Free",
      "free": "free",
      "badge": "무료 티어",
      "one": "편집기 자동완성과 제한된 에이전트에, 크롬 확장으로 내 브라우저까지 조종하는 무료 티어.",
      "scope": "월 2,000회 자동완성 + 제한된 에이전트 사용 · 카드 등록 없이 시작 · 2026-11-17부터 Chrome 확장 연동 Browser Use(브라우저 제어) 퍼블릭 프리뷰 · 2026-11-30 JetBrains용 Copilot에 자동 작업을 만들어 정해진 일정으로 돌리는 Automation(미리보기)이 추가되고, Copilot 에이전트에서 Microsoft Foundry·Azure OpenAI 모델과 사고 강도(thinking effort)를 고를 수 있게 됨 · JetBrains 2025.2 지원은 끝나 2025.3 이상으로 올려야 계속 업데이트됨",
      "mission": {
        "title": "Copilot 무료로 블로그 도구 리팩토링",
        "goal": "2주 안에 블로그 이전 도구의 중복 코드 3곳을 정리하고 자동완성 월 한도 안에서 마무리한다",
        "context": "월 2,000회 자동완성 한도, VS Code, 평일 저녁 하루 1시간, 예산 0원"
      },
      "agentId": "copilot",
      "injectable": true,
      "self": false,
      "initial": "C",
      "color": "#c4b5fd",
      "limit": "월 2,000회 자동완성",
      "role": "code",
      "source": "https://github.blog/changelog/2026-11-17-let-github-copilot-interact-with-your-browser/"
    },
    {
      "id": "cursor",
      "cat": "coding",
      "name": "Grok Build (구 Cursor)",
      "en": "Grok Build · former Cursor",
      "free": "free",
      "badge": "무료 $0 · Grok Build",
      "one": "AI가 처음부터 붙어 있는 코드 에디터. 2026-11-30 \"Cursor\" 이름을 접고 SpaceX의 Grok Build로 통합됐고, 무료 플랜은 그대로 남았다.",
      "scope": "2026-11-30 Cursor가 Grok Build로 개명(SpaceX가 2026-08 Cursor 인수) — 데스크톱 앱은 \"Grok Build 데스크톱 앱\"이 되고, 터미널 쪽은 Cursor 에이전트 하네스와 서드파티 모델을 품은 Grok Build TUI로 합쳐짐 · 기존 IDE·에이전트 세션·서드파티 모델(Claude·Gemini·GPT·Kimi·DeepSeek·Qwen)은 그대로 동작하고 앱 아이콘도 Cursor 유지 · 무료 Free 플랜 $0 유지(에이전트 사용은 제한적), Plus $8 · Premium $30 · Super $100 · Ultra $200, 요금 페이지는 cursor.com/pricing에서 grok.com/pricing으로 이전 · 2026-12-07부터 Slack·GitHub·Linear·Jira에서 `@Cursor` 대신 `@Build`를 써야 하고, CLI·API에서 `agent`를 부르는 자동화는 고치지 않아도 됨 · 새 Agents Window(오픈 베타)는 화면을 다시 만들어 로딩이 빠르고 메모리를 덜 쓰며 반응이 3배, Projects는 한 에이전트가 여러 에이전트에 큰 일을 나눠 주는 팀 모드(베타), Apps는 만든 앱을 URL로 공개(클라우드 에이전트가 되는 유료 플랜), Agents SDK로 자체 에이전트를 코드로 만듦 · TUI는 `grok` 명령으로 실행하고 `/import-claude`·`/resume-claude`·`/resume-codex`로 Claude Code·Codex 작업을 넘겨받음",
      "mission": {
        "title": "Cursor 무료 티어로 랜딩 페이지 1장 만들기",
        "goal": "1주 안에 랜딩 페이지 1장을 Cursor로 작성하고 모바일 화면까지 확인한다",
        "context": "무료 티어 한도, 하루 1시간, 예산 0원, 정적 HTML/CSS"
      },
      "agentId": "cursor",
      "injectable": true,
      "self": false,
      "initial": "GB",
      "color": "#c4b5fd",
      "limit": "무료 $0 · 에이전트 제한",
      "role": "ide",
      "source": "https://grok.com/news/cursor-is-now-grok-build"
    },
    {
      "id": "kiro",
      "cat": "coding",
      "name": "AWS Kiro",
      "en": "Kiro",
      "free": "free",
      "badge": "무료 · 월 50크레딧",
      "one": "스펙을 먼저 쓰게 하는 스펙 주도 개발 에이전트. VS Code 확장·웹·CLI 어디서든 같은 .kiro 설정으로 돈다.",
      "scope": "월 50크레딧 무료(기간 제한 없음) · 무료는 Auto·Claude Sonnet 4.5·오픈웨이트 모델(DeepSeek 3.2·MiniMax M2.5·GLM-5·Qwen3 Coder Next)만 · 2026-11-20 VS Code 확장 정식 출시(모든 플랜 포함, VS Code 1.147+, 같은 `.kiro` 폴더의 스펙·스티어링·스킬·훅·MCP를 그대로 읽고 씀) · Kiro Web 클라우드 세션과 여러 세션·예약·서브에이전트를 묶는 오픈소스 Kiro Crew, CLI·모바일 앱 · 크레딧은 IDE·CLI·웹·모바일에서 똑같이 차감되고 추가 크레딧은 $0.04 · 첫 Pro 업그레이드 때 그달 무료 + 500 체험 크레딧(12개월)",
      "mission": {
        "title": "Kiro 월 50크레딧으로 스펙 문서 3장 작성",
        "goal": "이번 달 안에 다음 기능 스펙 문서 3장을 Kiro로 작성하고 크레딧 50개 안에서 끝낸다",
        "context": "월 50크레딧, 주말 하루 2시간, 예산 0원"
      },
      "agentId": "kiro",
      "injectable": true,
      "self": false,
      "initial": "K",
      "color": "#c4b5fd",
      "limit": "월 50크레딧",
      "role": "spec",
      "source": "https://kiro.dev/blog/kiro-for-vs-code/"
    },
    {
      "id": "opencode",
      "cat": "coding",
      "name": "OpenCode + Browse",
      "en": "OpenCode · MIT",
      "free": "free",
      "badge": "오픈소스 MIT",
      "one": "터미널에서 돌리는 오픈소스 코딩 에이전트. v2.4.0은 내 브라우저 로그인을 그대로 물려받고, v2.4.3은 예약·이벤트 자동화를 데스크톱 화면에서 관리한다.",
      "scope": "MIT 오픈소스 무료 · 계정 없이 무료 모델, 로컬 모델·다른 구독 연동 · v2.4.0 내장 데스크톱 브라우저가 Chrome·Edge·Firefox·Safari의 로그인·히스토리를 가져와 내가 열어 둔 탭을 그대로 읽고 조작(프로필 유지, 크로미움 확장 설치) · /automation으로 타이머·크론·MCP 이벤트에 프롬프트·스크립트·셸 명령 실행 · 로그인·2FA·결제는 사용자에게 넘김 · 2026-11-26 공지로 Hy4 Flash 모델이 그 주말까지 OpenCode 전용 무료(하루 10T tokens 처리량)로 제공 · 2026-11-29 v2.4.3 Automations 화면(사이드바·Home)에서 서버별 예약·이벤트 자동화의 대상 세션을 보고 일시정지·재개·삭제, 테마 11종 추가와 기존 35종 WCAG 2.2 대비 보정, 코드블록·터미널 기본 폰트 OpenMono",
      "mission": {
        "title": "OpenCode + Browse로 버그 2건 고치고 화면 확인",
        "goal": "1주 안에 OpenCode로 저장소 버그 2건을 고치고 OpenCode Browse로 로그인된 화면을 직접 확인해 배포한다",
        "context": "MIT 오픈소스 무료, 계정 없이 무료 모델, 하루 1시간, 예산 0원, 로그인·결제는 직접"
      },
      "agentId": "opencode",
      "injectable": true,
      "self": false,
      "initial": "OC",
      "color": "#c4b5fd",
      "limit": "MIT 무료 · 로컬 모델",
      "role": "code",
      "source": "https://opencode.ai/changelog"
    },
    {
      "id": "devin-desktop",
      "cat": "coding",
      "name": "Devin Desktop",
      "en": "구 Windsurf",
      "free": "free",
      "badge": "무료 $0",
      "one": "Windsurf가 이름을 바꾼 AI 코드 에디터. Tab 자동완성은 무제한이고, 12월 8일까지 새 SWE-2.1 모델을 무료로 쓴다.",
      "scope": "$0 Free 플랜(카드 불필요) · 무제한 Tab 자동완성·인라인 편집 + 일·주간으로 리셋되는 무료 에이전트 할당량(무료는 SWE 계열 모델만) · 2026-11-24 출시 SWE-2.1과 Cerebras 기반 SWE-2.1 Ultrafast가 2026-12-08까지 Devin Desktop과 CLI에서 무료",
      "mission": {
        "title": "Devin Desktop 무료 할당량으로 랜딩 페이지 다듬기",
        "goal": "2주 안에 Devin Desktop Free로 랜딩 페이지 문구와 레이아웃을 다듬고 모바일 화면까지 확인한다",
        "context": "무료 에이전트 할당량, Tab 자동완성 무제한, 평일 저녁 하루 1시간, 예산 0원"
      },
      "agentId": "devin-desktop",
      "injectable": true,
      "self": false,
      "initial": "DD",
      "color": "#c4b5fd",
      "limit": "무료 에이전트 할당량",
      "role": "ide",
      "source": "https://devin.ai/pricing"
    },
    {
      "id": "warp-free",
      "cat": "coding",
      "name": "Warp Free",
      "en": "Warp Agent CLI",
      "free": "free",
      "badge": "무료 $0",
      "one": "명령을 알아서 채워 주는 AI 터미널. 어느 터미널에서든 Warp Agent CLI로 같은 에이전트를 쓴다.",
      "scope": "$0 Free 플랜(카드 불필요) · AI 터미널 + Warp Agent CLI · 내 API 키(BYOK)·ChatGPT 구독으로 추론하고 더 쓸 땐 30일 주기로 정산되는 종량 결제",
      "mission": {
        "title": "Warp Agent CLI로 반복 배포 명령 3개 묶기",
        "goal": "1주 안에 Warp 터미널과 Warp Agent CLI로 반복 배포 명령 3개를 워크플로우로 묶어 실행한다",
        "context": "무료 플랜, 내 API 키(BYOK) 사용, 하루 30분, 예산 0원, 로컬에서만 실행"
      },
      "agentId": "warp-free",
      "injectable": true,
      "self": false,
      "initial": "W",
      "color": "#c4b5fd",
      "limit": "BYOK 무료 · 종량제",
      "role": "ide",
      "source": "https://www.warp.dev/pricing"
    },
    {
      "id": "comet",
      "cat": "browser",
      "name": "Perplexity Comet",
      "en": "Comet",
      "free": "free",
      "badge": "무료 다운로드",
      "one": "탭을 읽고 클릭·입력까지 대신하는 AI 브라우저 에이전트.",
      "scope": "무료로 내려받아 사용 · ChatGPT Work · Claude in Chrome은 유료",
      "mission": {
        "title": "Comet으로 경쟁사 가격 조사 자동화",
        "goal": "1주 안에 경쟁 서비스 5곳의 가격·무료 조건을 Comet으로 훑어 비교표 1장으로 만든다",
        "context": "무료 브라우저, 하루 30분, 예산 0원, 결제·로그인은 하지 않음"
      },
      "agentId": "comet",
      "injectable": true,
      "self": false,
      "initial": "Pe",
      "color": "#60a5fa",
      "limit": "무료 브라우저",
      "role": "browser"
    },
    {
      "id": "browser-use",
      "cat": "browser",
      "name": "Browser Use",
      "en": "browser-use",
      "free": "free",
      "badge": "오픈소스 MIT",
      "one": "파이썬으로 브라우저 조작을 자동화하는 오픈소스 라이브러리. 1.0은 Chrome DevTools Protocol 위에서 파이썬 REPL을 직접 돌린다.",
      "scope": "MIT 라이선스로 직접 실행 · 클라우드는 가입 시 1달러 무료 크레딧 · 2026-11-27 browser-use 1.0 + BU 4.0: 라이브러리의 80%를 덜어내고 Chrome DevTools Protocol(CDP) 위에서 파이썬 REPL을 직접 실행 — 같은 모델 기준 정확도 최대 +33p, 비용 2.7~5.2배 절감, 속도 2~3배 · BU 4.0이 기본 모델(1.0.6+, 단순 작업은 bu-4.0-mini·가장 어려운 작업은 bu-4.0-pro) · 실행마다 내 모델이 result.judgement(성공 여부·실패 사유·프롬프트 인젝션·캡차 플래그)를 자동 판정, judge=False로 끄기 · browser-use --cli-mcp로 서버·CI에서 자체 Chromium 실행, 로컬호스트·사설 IP는 Browser('chromium')",
      "mission": {
        "title": "Browser Use로 반복 조회 스크립트 만들기",
        "goal": "2주 안에 매일 확인하는 사이트 3곳을 자동으로 조회해 결과를 CSV로 남기는 스크립트를 만든다",
        "context": "오픈소스 MIT, 파이썬, 하루 1시간, 예산 0원, 클라우드는 무료 크레딧만"
      },
      "agentId": "browser-use",
      "injectable": true,
      "self": false,
      "initial": "B",
      "color": "#60a5fa",
      "limit": "오픈소스 · 무료 크레딧 1달러",
      "role": "browser",
      "source": "https://browser-use.com/changelog/27-11-2026"
    },
    {
      "id": "ollama",
      "cat": "local",
      "name": "Ollama + 오픈 모델",
      "en": "Ollama · Qwen 등",
      "free": "free",
      "badge": "완전 무료 · 로컬",
      "one": "내 PC·맥에서 오픈 모델을 무제한으로 돌리는 로컬 실행기.",
      "scope": "내 PC·맥에서 실행 · API 비용 0원, 모델 크기만큼 메모리 필요",
      "mission": {
        "title": "Ollama 로컬 모델로 블로그 초안 3편 생성",
        "goal": "2주 안에 Ollama와 Qwen 모델로 블로그 초안 3편을 만들고 발행 가능한 수준까지 다듬는다",
        "context": "내 PC에서 실행, API 비용 0원, 하루 1시간, 16GB 메모리"
      },
      "agentId": "ollama",
      "injectable": true,
      "self": false,
      "initial": "O",
      "color": "#fbbf24",
      "limit": "로컬 실행 · API 비용 0원",
      "role": "local"
    },
    {
      "id": "openrouter",
      "cat": "local",
      "name": "OpenRouter 무료 모델",
      "en": "OpenRouter",
      "free": "free",
      "badge": "무료 티어 · $10 충전 시 하루 1,000회",
      "one": "여러 모델을 한 API로 갈아 쓰는 라우터의 무료 모델. `openrouter/free`가 요청에 맞는 무료 모델로 알아서 보내 준다.",
      "scope": "무료 `:free` 모델은 분당 20회·하루 50회, 계정에 한 번 $10 이상 충전하면 하루 1,000회로 올라감(실패한 요청도 일일 한도에 포함) · `openrouter/free` 라우터가 도구 호출·이미지 이해·구조화 출력처럼 요청에 필요한 기능을 갖춘 무료 모델로 골라 보내고, 막히면 무료 모델 안에서만 폴백 · 2026-12-01 기준 무료 `:free` 모델 11종(도구 호출 지원 중심): ERNIE-5.5-Flash-Preview(1M) · Particle-1(1M) · Nemotron 3.5 Super VL(1M) · Nemotron 3.5 Lightning(1M) · Nemotron 3 Ultra(1M) · Nemotron 3 Nano Omni(256K) · Gemma 4 26B A4B · Gemma 4 31B · Flint(262K) · LFM3-1.7B(262K) · Free Models Router(200K) · 무료 목록은 자주 바뀜: Ling 3.2 Flash는 2026-11-26에 무료가 끝나고 MiniMax M3.1 Flash·Dots3-Note Preview 등도 유료로 돌아섰으며 새 무료 모델이 계속 들어옴 · 폴백 배열에 유료 모델을 넣으면 무료 모델이 막힐 때 그대로 청구되니 `:free`만 넣거나 `openrouter/free` 단독으로 쓸 것 · 한국 KT의 믿:음 K 3.0 Pro(2026-11-30 프리뷰 공개)는 무료 목록에 없고 입력 $0.20·출력 $0.80(100만 토큰)의 유료 모델",
      "mission": {
        "title": "OpenRouter 무료 모델로 뉴스 요약 실험",
        "goal": "1주 안에 OpenRouter 무료 모델 2개로 뉴스 요약 품질을 비교하고 쓸 모델 1개를 고른다",
        "context": "분당 20회·일 50회 한도, 하루 30분, 예산 0원"
      },
      "agentId": "openrouter",
      "injectable": true,
      "self": false,
      "initial": "Or",
      "color": "#fbbf24",
      "limit": "분당 20회 · 하루 50회(충전 시 1,000회)",
      "role": "research",
      "source": "https://openrouter.ai/collections/free-models"
    },
    {
      "id": "agent-collab-studio",
      "cat": "local",
      "name": "Agent Collab Studio",
      "en": "이 화면",
      "free": "free",
      "badge": "무료 · 설치 불필요",
      "one": "피클·제미나이 태스크·코덱스가 역할을 나눠 협업하는 다중 에이전트 워크플로우.",
      "scope": "API 키 0원 · 브라우저에서 바로 실행, 대화·결과물은 이 브라우저에만 저장",
      "mission": {
        "title": "Agent Collab Studio로 3자 협업 과제 설계",
        "goal": "이번 주 안에 실제로 진행할 과제 2개를 10턴 협업으로 돌려 실행안과 체크리스트를 뽑는다",
        "context": "API 키 0원, 브라우저만 사용, 하루 30분, 역할 분담은 피클·제미나이 태스크·코덱스"
      },
      "agentId": "agent-collab-studio",
      "injectable": false,
      "self": true,
      "initial": "AC",
      "color": "#5eead4",
      "limit": "",
      "role": "exec"
    },
    {
      "id": "linger",
      "cat": "local",
      "name": "Linger",
      "en": "Linger · 로컬 개인 에이전트",
      "free": "free",
      "badge": "오픈소스 · 로컬 무료",
      "one": "내 PC에서 125B급 모델을 돌려 토큰 비용 0원으로 움직이는 오픈소스 개인 에이전트.",
      "scope": "오픈소스 · PolyStrata 엔진으로 12GB GPU·64GB RAM에서 125B MoE 실행(로컬 추론이라 토큰 비용 0원) · macOS(Apple silicon)·Windows·Linux 패키지, Intel Mac은 Docker Compose · 위키 메모리·Chrome/데스크톱 제어·team.md 멀티 에이전트·백그라운드 위임",
      "mission": {
        "title": "Linger 로컬 모델로 메일 분류 위키 만들기",
        "goal": "2주 안에 Linger를 내 PC에 설치하고 밤마다 메일·회의를 위키 페이지로 정리해 다음 날 검색되는 상태까지 만든다",
        "context": "로컬 추론만 사용(토큰 비용 0원), 12GB GPU·64GB RAM, 하루 1시간, 데이터는 기기 밖으로 내보내지 않음"
      },
      "agentId": "linger",
      "injectable": true,
      "self": false,
      "initial": "L",
      "color": "#fbbf24",
      "limit": "로컬 추론 · 토큰 비용 0원",
      "role": "local",
      "source": "https://github.com/simplexai-labs/linger"
    },
    {
      "id": "ego-lite",
      "cat": "browser",
      "name": "ego(lite)",
      "en": "ego lite · Chromium",
      "free": "free",
      "badge": "무료 · 계정 불필요",
      "one": "이미 로그인된 내 크롬을 그대로 물려받아, 쓰던 사이트에서 에이전트가 대신 클릭·입력하는 무료 크로미움 브라우저.",
      "scope": "무료 앱(계정·구독·태스크 요금 없음, 계정가입 불필요) · macOS(Intel·Apple silicon)·Windows(베타), Linux는 예정 · 크롬 탭·북마크·비밀번호·확장·쿠키·프로필 복사(크롬 원본은 그대로) · /ego-browser 스킬로 Claude Code·Codex·Cursor·Gemini CLI 등 로컬 에이전트 연결, 에이전트마다 별도 Space에서 병렬 실행 · 모델·에이전트 비용은 본인 부담",
      "mission": {
        "title": "ego(lite)로 로그인된 사이트 조사 자동화",
        "goal": "1주 안에 ego lite에 크롬 데이터를 옮기고, 이미 로그인된 사이트 2곳의 자료 조사를 Codex에 /ego-browser로 맡겨 비교표로 받는다",
        "context": "무료 앱, 평일 저녁 하루 30분, 결제·삭제는 직접, 모델 비용은 쓰던 구독 안에서"
      },
      "agentId": "ego-lite",
      "injectable": true,
      "self": false,
      "initial": "E",
      "color": "#60a5fa",
      "limit": "무료 앱 · 모델 비용 별도",
      "role": "browser",
      "source": "https://lite.ego.app"
    },
    {
      "id": "amuse",
      "cat": "assistant",
      "name": "Replit Amuse",
      "en": "Amuse · Apache-2.0",
      "free": "partial",
      "badge": "오픈소스 · 셀프호스트",
      "one": "내 컴퓨터에서 혼자 돌아가는 개인 비서. 웹 조사·실시간 브라우저·알림·작은 앱을 맡고, 보내기·결제 전엔 승인 카드를 띄운다.",
      "scope": "Apache-2.0 오픈소스 · Docker Compose로 내 PC(127.0.0.1 전용, 로그인 없음)에 셀프호스트 · OpenAI API 키(BYOK)와 PostgreSQL 필요, 일 사용량 한도(기본 2,000 units)에서 자동 정지 · 승인 카드, 로컬 암호화 볼트, 웹 조사 출처, 리마인더·백그라운드 점검",
      "mission": {
        "title": "Amuse를 내 PC에 세우고 아침 점검 맡기기",
        "goal": "1주 안에 Docker로 Amuse를 띄우고 매일 아침 사이트 3곳을 확인해 중요한 것만 알려 주는 점검을 붙인다",
        "context": "OpenAI API 키(BYOK), 일 사용량 한도 2,000 units, 127.0.0.1 로컬 실행, 보내기·결제는 승인 카드로 직접"
      },
      "agentId": "amuse",
      "injectable": true,
      "self": false,
      "initial": "Am",
      "color": "#5eead4",
      "limit": "셀프호스트 · OpenAI 키 필요",
      "role": "local",
      "source": "https://github.com/replit/amuse"
    },
    {
      "id": "karpo-browser",
      "cat": "browser",
      "name": "Karpo-browser",
      "en": "Karpo · Apache-2.0",
      "free": "partial",
      "badge": "오픈소스 · System 1+2",
      "one": "클릭·입력 같은 단계는 27B 결정 모델이, 계획과 판단은 내 에이전트가 맡는 오픈소스 브라우저 에이전트.",
      "scope": "Apache-2.0 오픈소스(npm 설치·Chrome/CDP 연결, Node 22.18+) · System 1에 Karpo Decision 27B Act 가중치 공개, System 2는 Claude Code·Codex·MCP 클라이언트 · 공개 벤치마크 Browserbase v2 102개 과제에서 89%·과제당 201초·$0.096 · 결정 모델(System 1)과 System 2 모델 사용료는 본인 키로 지불",
      "mission": {
        "title": "Karpo-browser로 20단계 예약 조사 줄이기",
        "goal": "2주 안에 karpo-browser를 설치해 20단계가 넘는 웹 과제 2건을 돌리고 단계당 시간·비용을 기록한다",
        "context": "오픈소스 무료, System 1은 OpenRouter 결정 모델 키, 로컬 Chrome 연결, 과제당 예산 0.1달러"
      },
      "agentId": "karpo-browser",
      "injectable": true,
      "self": false,
      "initial": "Kp",
      "color": "#60a5fa",
      "limit": "오픈소스 · 모델 비용 별도",
      "role": "browser",
      "source": "https://karpo.ai/blog/karpo-browser"
    },
    {
      "id": "prism-agent",
      "cat": "assistant",
      "name": "Prism Agent",
      "en": "Prism · Apache-2.0",
      "free": "partial",
      "badge": "오픈소스 · BYOK",
      "one": "대화가 끝난 뒤에도 목표를 쫓고 정해 둔 시간에 일하는 오픈소스 개인 에이전트. 코딩은 Claude Code·Codex에 넘긴다.",
      "scope": "Apache-2.0 오픈소스 무료 · 맥·리눅스·윈도우·컨테이너에 설치(DB 없이 런타임 하나에 에이전트·데이터) · 목표가 끝날 때까지 여러 턴 이어 실행, 평문(\"매주 평일 9시\")·크론 스케줄과 하트비트 점검, 웹훅으로 일 받기 · 명령·파일 수정, Claude Code·Codex에 코딩 위임, 웹 읽기, 내 데스크톱·브라우저 조작 · 웹 UI·터미널·Slack·Teams·음성, Google Meet 참여 · 모델은 AWS Bedrock·Microsoft Foundry·OpenAI·Anthropic·OpenRouter·자체 LiteLLM(BYOK), 도구 위험 게이트와 잠금 모드",
      "mission": {
        "title": "Prism Agent로 주간 점검 상주시키기",
        "goal": "2주 안에 Prism을 VPS에 설치해 매주 월요일 9시 사이트 3곳 점검을 돌리고, 새 문제가 있을 때만 Slack으로 알림을 받는다",
        "context": "Apache-2.0 셀프호스트, 모델은 쓰던 OpenRouter·Bedrock 키(BYOK), 하루 30분, 예산 0원(모델 사용료 별도)"
      },
      "agentId": "prism-agent",
      "injectable": true,
      "self": false,
      "initial": "Pa",
      "color": "#5eead4",
      "limit": "셀프호스트 · 모델 BYOK",
      "role": "exec",
      "source": "https://www.mirantis.com/blog/prism-agent-is-open-source-an-ai-agent-that-keeps-working-after-the-conversation-ends/"
    },
    {
      "id": "localcode",
      "cat": "coding",
      "name": "Localcode",
      "en": "Localcode · Apache-2.0",
      "free": "free",
      "badge": "오픈소스 · Mac 로컬",
      "one": "애플 실리콘 맥 안에서만 돌아가는 100% 로컬 자율 코딩 CLI. 파일·테스트·Git까지 스스로 확인한다.",
      "scope": "Apache-2.0 오픈소스 무료 · Apple Silicon Mac(macOS 13+, 통합 메모리 16GB+) 전용, 클라우드 추론·API 키 없이 100% 로컬 · 12종 모델·169개 양자화 내장(Gemma 4 12B 4.7GB ~ DeepSeek V4 Flash 284B-A13B 161.9GB), RAM에 맞는 가장 큰 모델 자동 추천 · localcode 한 명령으로 파일 수정·셸 명령·테스트 실행·Git 작업·자가검증, 대화 넘어 작업 문맥 유지·앱 스캐폴딩·코드 검색 · 파일 내용·수정·실행 로그가 기기 밖으로 나가지 않음",
      "mission": {
        "title": "Localcode로 맥에서 오프라인 버그 수정",
        "goal": "1주 안에 16GB 맥에 Localcode를 설치해 저장소 버그 2건을 인터넷 없이 고치고 테스트 통과까지 확인한다",
        "context": "Apple Silicon Mac 16GB, Gemma 4 12B 로컬 모델, 하루 1시간, 예산 0원, 코드는 기기 밖으로 내보내지 않음"
      },
      "agentId": "localcode",
      "injectable": true,
      "self": false,
      "initial": "Lc",
      "color": "#c4b5fd",
      "limit": "Mac 16GB+ · 모델 비용 0원",
      "role": "code",
      "source": "https://emergent.sh/news/localcode-ships-one-command-local-coding"
    },
    {
      "id": "flashbrowse",
      "cat": "browser",
      "name": "flashbrowse",
      "en": "flashbrowse · Apache-2.0",
      "free": "free",
      "badge": "오픈소스 · Rust",
      "one": "순수 Rust 단일 바이너리 헤드리스 브라우저. 페이지를 접근성 트리로 압축해 에이전트가 읽는 토큰을 크게 줄인다.",
      "scope": "Apache-2.0 오픈소스 무료 · 순수 Rust 단일 바이너리(노드·파이썬·JVM·Playwright 불필요), CLI와 MCP stdio 서버 · CDP로 Chromium 제어, DOM이 조용해지고 접근성 트리가 두 번 같아질 때까지 기다려 같은 페이지는 같은 트리 · 접근성 트리를 문서 순서로 압축(하커뉴스 2,143토큰 vs Playwright 19,269토큰), 표 셀 누락 없이 본문 100% 유지 · Claude Code·Cursor·Codex에 MCP로 연결, --session-id로 여러 단계 유지, flashbrowse doctor 진단 · 이미지·폰트·트래커 차단(스크린샷 요청 때만 이미지 재요청)",
      "mission": {
        "title": "flashbrowse로 뉴스 목록 MCP 붙이기",
        "goal": "1주 안에 flashbrowse MCP를 Claude Code에 붙여 매일 보는 사이트 3곳의 새 글 제목을 토큰 한도 안에서 모아 CSV로 남긴다",
        "context": "오픈소스 무료, Chrome 설치, 하루 30분, 예산 0원"
      },
      "agentId": "flashbrowse",
      "injectable": true,
      "self": false,
      "initial": "Fb",
      "color": "#60a5fa",
      "limit": "오픈소스 · Chrome 필요",
      "role": "browser",
      "source": "https://dev.to/nhrdev/101-stars-building-a-pure-rust-browser-engine-for-llm-agents-f10"
    },
    {
      "id": "go-bot",
      "cat": "assistant",
      "name": "go-bot",
      "en": "go-bot · MIT",
      "free": "partial",
      "badge": "오픈소스 · 셀프호스트",
      "one": "내 서버에 Docker로 세우는 개인 비서. 브라우저·오피스 문서·장기 메모리·예약 작업을 웹과 모바일에서 쓴다.",
      "scope": "MIT 오픈소스 무료 · Go로 만든 셀프호스트 개인 에이전트, Docker(AMD64·ARM64)로 내 PC·서버에 설치 · 모델은 UI에서 OpenAI Responses·Anthropic Messages 호환 서비스로 지정(BYOK) · Chromium 브라우저 자동화·웹 검색, OfficeCLI로 Word·PPT·엑셀 읽기·작성·수정(완성 파일 내려받기), 이미지·영상은 Gemini API 플러그인 · 장기 메모리·대화 넘나드는 회상, 먼저 찾아보고 알려 주는 후속 제안, 예약 작업 · 대화별 실행 권한·사람 승인, 플러그인·스킬·MCP · 웹(영·중)·iOS·Android 클라이언트, Android APK 배포",
      "mission": {
        "title": "go-bot을 집 서버에 세우고 주간 보고 맡기기",
        "goal": "2주 안에 go-bot을 Docker로 띄우고 매주 금요일 매출 엑셀을 정리해 PPT 한 장으로 받아 본다",
        "context": "MIT 오픈소스, 모델은 쓰던 OpenAI·Anthropic 키(BYOK), 집 서버 Docker, 하루 30분, 예산 0원"
      },
      "agentId": "go-bot",
      "injectable": true,
      "self": false,
      "initial": "gb",
      "color": "#5eead4",
      "limit": "셀프호스트 · 모델 BYOK",
      "role": "docs",
      "source": "https://github.com/xyc999-ai/go-bot"
    },
    {
      "id": "dodaios",
      "cat": "local",
      "name": "Dodaios",
      "en": "Dodaios · Apache-2.0",
      "free": "partial",
      "badge": "오픈소스 · 데스크톱",
      "one": "내 컴퓨터를 에이전트로 바꾸는 오픈소스 데스크톱 앱. 화면·브라우저·터미널을 다루고 위험한 일은 먼저 묻는다.",
      "scope": "Apache-2.0 오픈소스 무료(계정·유료 등급 없음) · Windows·macOS·Linux 데스크톱 앱, 화면 없는 서버에서는 브라우저 UI · 모델은 쓰던 구독 로그인·API 키·로컬 모델 중 선택, 채팅·음성·컴퓨터 사용·에이전트마다 다른 제공자 지정 · 화면·마우스·키보드, 브라우저, 터미널, 연결 서비스 47종 플러그인, MCP, 코딩 에이전트 연동 · 긴 작업은 백그라운드 에이전트(격리된 Git 워크트리)로 넘김, 도구 호출마다 위험 등급을 매겨 위험한 것은 승인 요청 · 채팅·메모리·설정은 내 컴퓨터에 저장(승인 게이트는 샌드박스도 되돌리기도 아님)",
      "mission": {
        "title": "Dodaios로 데스크톱 반복 작업 맡기기",
        "goal": "1주 안에 Dodaios를 설치해 매달 반복하는 청구서 정리와 화면 캡처를 백그라운드 작업으로 넘기고, 위험한 단계만 직접 승인한다",
        "context": "Apache-2.0, 쓰던 Claude 구독으로 로그인, Windows 데스크톱, 하루 30분, 예산 0원"
      },
      "agentId": "dodaios",
      "injectable": true,
      "self": false,
      "initial": "Dd",
      "color": "#fbbf24",
      "limit": "셀프호스트 · 모델 BYOK",
      "role": "local",
      "source": "https://ainews.leverageai.com.au/case/dodaios-open-source-desktop-agent"
    },
    {
      "id": "agent-first-browse",
      "cat": "browser",
      "name": "Agent-first-browse",
      "en": "Agent-first-browse · Apache-2.0",
      "free": "free",
      "badge": "오픈소스 · delta snapshot",
      "one": "같은 페이지를 다시 읽지 않고 바뀐 부분만 에이전트에 보내는 오픈소스 브라우저 에이전트.",
      "scope": "Apache-2.0 오픈소스 무료 · 실제 Chromium을 제어하는 파이썬 브라우저 에이전트 · 같은 URL의 다음 단계에는 추가·변경·삭제된 요소와 짧은 요소 참조 목록만 전송(delta snapshot) — 스텝당 토큰 약 55% 절감, README 기준 35~79% · 가려진 링크 가지치기(쿠키 배너·모달 뒤 링크 제외), 페이지가 조용해질 때까지 대기, 비밀번호·OTP·PIN·카드번호 마스킹 · LangGraph 자율 실행 또는 Claude Code·Cursor·VS Code·Gemini CLI·Antigravity에 stdio MCP(7개 도구)로 연결, MCP 모드는 추가 모델 키 불필요 · 클릭 타임아웃 뒤 중복 클릭을 막는 의도 기록(intent journal)",
      "mission": {
        "title": "Agent-first-browse로 반복 조회 토큰 줄이기",
        "goal": "2주 안에 Agent-first-browse를 MCP로 붙여 매일 확인하는 목록 3곳을 돌리고 스텝당 토큰을 절반으로 줄인다",
        "context": "오픈소스 무료, Claude Code 구독으로 MCP 연결, 하루 30분, 예산 0원"
      },
      "agentId": "agent-first-browse",
      "injectable": true,
      "self": false,
      "initial": "Af",
      "color": "#60a5fa",
      "limit": "오픈소스 · 모델 별도",
      "role": "browser",
      "source": "https://mewcp.com/articles/agent-first-browse-shows-browser-agents-only-what-changed-on-the-page-cf1c7e"
    },
    {
      "id": "nod",
      "cat": "assistant",
      "name": "Nod",
      "en": "Nod · Apache-2.0",
      "free": "free",
      "badge": "오픈소스 · 로컬 앱",
      "one": "n8n Labs가 공개한 로컬 개인비서 앱. 샌드박스 브라우저로 송장·회의 준비·구독 해지를 맡고, 결제·발송·게시 전에는 반드시 나에게 확인한다.",
      "scope": "Apache-2.0 오픈소스 무료 · macOS 14+·Windows 11·Linux x64 데스크톱 앱, 내 PC에서 로컬 실행 · 모델은 ChatGPT Plus/Pro 구독 또는 본인 AI 키(BYOK) 연결 · 샌드박스 브라우저에서 송장 정리·회의 준비·구독 해지 같은 일을 여러 단계로 수행 · 결제·발송·게시처럼 되돌릴 수 없는 단계는 실행 전에 사용자 확인을 받음",
      "mission": {
        "title": "Nod로 송장·구독 정리 맡기기",
        "goal": "2주 안에 Nod를 설치해 밀린 송장 5건 정리와 안 쓰는 구독 2건 해지를 맡기고, 결제·해지 단계만 직접 승인한다",
        "context": "Apache-2.0 로컬 앱, ChatGPT Plus 구독으로 모델 연결, 하루 30분, 예산 0원, 결제·발송은 확인 후"
      },
      "agentId": "nod",
      "injectable": true,
      "self": false,
      "initial": "Nd",
      "color": "#5eead4",
      "limit": "오픈소스 · 모델 비용 별도",
      "role": "exec",
      "source": "https://www.opensourceprojects.dev/post/nod"
    },
    {
      "id": "browseros-neo",
      "cat": "browser",
      "name": "BrowserOS neo",
      "en": "BrowserOS neo · AGPL-3.0",
      "free": "free",
      "badge": "오픈소스 · $0",
      "one": "에이전트만을 위해 만든 두 번째 크로미움 브라우저. 쓰던 크롬의 로그인·북마크·확장을 한 번에 가져오고, Claude Code·Codex·Cursor가 MCP로 조종한다.",
      "scope": "AGPL-3.0 오픈소스 무료($0, 본인 AI 플랜·키 사용) · macOS·Windows·Linux · 기존 Chrome의 로그인·북마크·확장을 1클릭으로 가져오는 에이전트 전용 두 번째 Chromium 브라우저 · Claude Code·Codex·Cursor가 MCP로 제어 · 에이전트 작업과 내 브라우징을 분리",
      "mission": {
        "title": "BrowserOS neo로 로그인된 조사 자동화",
        "goal": "1주 안에 크롬 로그인을 BrowserOS neo로 옮기고, 이미 로그인된 사이트 3곳의 자료 조사를 Codex에 MCP로 맡겨 비교표 1장으로 받는다",
        "context": "무료(본인 AI 플랜 사용), 하루 30분, 예산 0원, 결제·게시는 직접"
      },
      "agentId": "browseros-neo",
      "injectable": true,
      "self": false,
      "initial": "BN",
      "color": "#60a5fa",
      "limit": "오픈소스 · 모델 비용 별도",
      "role": "browser",
      "source": "https://ntsot.com/browseros-neo-review/"
    },
    {
      "id": "daiv-3",
      "cat": "coding",
      "name": "DAIV 3.0",
      "en": "DAIV · Apache-2.0",
      "free": "partial",
      "badge": "오픈소스 · 셀프호스트",
      "one": "내 서버에서 GitHub·GitLab 이슈를 읽어 계획을 댓글로 남기고 PR/MR을 만드는 코딩 에이전트. CI가 실패하면 스스로 고친다.",
      "scope": "Apache-2.0 오픈소스 무료 · 자체 서버(Docker Compose)에 셀프호스트 · GitHub·GitLab에서 daiv 라벨이 붙은 이슈를 읽어 계획 댓글을 남긴 뒤 PR/MR 생성 · CI 실패 시 로그를 읽고 자가 수정해 다시 올림 · 모델은 Google·OpenRouter·vLLM/LiteLLM 등 BYOK, MCP 엔드포인트 지원",
      "mission": {
        "title": "DAIV 3.0으로 이슈→PR 자동화",
        "goal": "2주 안에 DAIV를 자체 서버에 띄우고 daiv 라벨 이슈 3건을 계획 댓글과 PR까지 자동으로 끝내고, CI 실패 1건을 스스로 고치게 한다",
        "context": "Docker Compose 셀프호스트, 모델은 OpenRouter 키(BYOK), 주말 하루 2시간, 예산 0원(모델 사용료 별도)"
      },
      "agentId": "daiv-3",
      "injectable": true,
      "self": false,
      "initial": "Dv",
      "color": "#c4b5fd",
      "limit": "셀프호스트 · 모델 BYOK",
      "role": "code",
      "source": "https://daivagent.com/blog/daiv-3/"
    },
    {
      "id": "free-claude-code",
      "cat": "local",
      "name": "Free Claude Code (FCC)",
      "en": "FCC · AGPL-3.0",
      "free": "free",
      "badge": "오픈소스 · 무료 티어 연결",
      "one": "Claude Code·Codex·OpenCode·Cline 등 12개 코딩 도구를 61개 무료 티어 프로바이더에 연결하는 로컬 프록시. 실제 Claude가 아니라 고른 무료 모델로 돌아간다.",
      "scope": "AGPL-3.0 오픈소스 무료 · 내 PC에서 도는 로컬 프록시(Alishahryar1/free-claude-code, 73k stars) · Claude Code·Codex·OpenCode·Cline 등 12개 코딩 도구를 NVIDIA NIM·OpenRouter·Groq·Gemini·Ollama 등 61개 무료 티어 프로바이더로 연결 · 실제 Claude 모델이 아니라 선택한 모델로 동작(도구 이름만 Claude Code)",
      "mission": {
        "title": "FCC로 코딩 도구를 무료 모델에 붙이기",
        "goal": "1주 안에 FCC 프록시를 띄워 Claude Code를 NVIDIA NIM·Gemini 무료 티어로 돌리고, 같은 과제를 두 프로바이더로 비교해 쓸 조합 1개를 고른다",
        "context": "오픈소스 무료, 무료 티어 API 키 1~2개, 하루 1시간, 예산 0원"
      },
      "agentId": "free-claude-code",
      "injectable": true,
      "self": false,
      "initial": "Fc",
      "color": "#fbbf24",
      "limit": "오픈소스 · 무료 티어 키",
      "role": "local",
      "source": "https://www.claudeagents.co/blog/free-claude-code-github"
    },
    {
      "id": "loors",
      "cat": "local",
      "name": "Loors",
      "en": "Loors · MIT",
      "free": "free",
      "badge": "오픈소스 MIT · 100% 로컬",
      "one": "Rust·Tauri로 만든 약 4.4MB 데스크톱 에이전트 스튜디오. 내장 llama.cpp로 100% 오프라인 실행하거나 원하는 클라우드 모델을 붙이고, 코딩 에이전트·테스트·LLM Judge·승인 게이트를 잇는 시각적 순환 워크플로우를 그린다.",
      "scope": "MIT 오픈소스 무료(계정·유료 등급 없음) · 내장 llama.cpp GPU(CUDA·Vulkan·Metal·CPU)로 로컬 GGUF 모델을 100% 오프라인 무료로 실행, 또는 OpenAI·Claude·Gemini·GitHub Models·OpenRouter·Ollama·LM Studio 연결 · Rust + Tauri v2 + React, 약 4.4MB 데스크톱 설치본(Windows 10/11 · macOS M1~M4 · Linux)과 헤드리스 서버·CI용 loors-cli 동반 · Visual Cyclic Harness Studio: Agent·Shell/Test·For Each·JSON Validator·LLM Judge·Loop Guard·Human Gate·Git Checkpoint·MCP·Webhook·Cron·Telegram 트리거를 캔버스에 연결하고 워크플로우 여러 개를 병렬 탭으로 실행 · 로그인·CAPTCHA를 사람이 넘겨받아 같은 세션에서 이어 가는 CDP 공유 인터랙티브 브라우저(순수 Rust, Node.js·Playwright 불필요) · 읽기 전용·Ask·Auto·Turbo 4단 승인 등급, 서브에이전트, MCP 서버, 라이브 Git diff",
      "mission": {
        "title": "Loors로 로컬 순환 워크플로우 짜기",
        "goal": "1주 안에 Loors를 설치해 내 GPU의 로컬 GGUF 모델로 코딩 에이전트 → 테스트 → LLM Judge → 승인 게이트 순환 워크플로우를 만들고, 같은 워크플로우를 loors-cli로 반복 실행한다",
        "context": "MIT 오픈소스 무료, 로컬 GPU 또는 무료 API 키, 하루 1시간, 예산 0원"
      },
      "agentId": "loors",
      "injectable": true,
      "self": false,
      "initial": "Lr",
      "color": "#fbbf24",
      "limit": "오픈소스 · 로컬 GGUF 또는 BYOK",
      "role": "local",
      "source": "https://loors.dev/"
    },
    {
      "id": "kittybrowser",
      "cat": "browser",
      "name": "KittyBrowser (kb)",
      "en": "KittyBrowser · MIT",
      "free": "free",
      "badge": "오픈소스 MIT · 터미널",
      "one": "터미널 팬 안에 진짜 크롬 화면을 kitty 그래픽 프로토콜 픽셀로 그리는 Rust 브라우저. 사람과 코딩 에이전트가 같은 화면을 보면서 `kb ctl`로 클릭·스크린샷·콘솔 디버깅을 함께 한다.",
      "scope": "MIT 오픈소스 무료(2026-11-13 공개, v0.2 초기 버전) · Rust 단일 kb 바이너리가 headless Chrome을 kitty graphics protocol 픽셀로 터미널 팬에 직접 렌더링(Ghostty·kitty·WezTerm·Rex — Terminal.app·iTerm2와 tmux·screen·Zellij 안에서는 불가, kitty 그래픽이 없으면 ASCII 모드로 폴백) · 텍스트 근사가 아니라 실제 레이아웃·폰트·이미지가 보이고 클릭·드래그·스크롤·입력·찾기·확대·복사가 그대로 동작 · kb ctl CLI: open(로드 대기·오류 보고)·check(콘솔 오류·실패 요청·오류 페이지면 exit 1)·click/type/press/scroll·screenshot·viewport(375x800 같은 폰 폭)·outline/text/find/links/tables·console/network/eval/style/storage·pick(사용자가 화면에서 요소를 클릭하면 셀렉터를 받음) · 선택적 MCP 서버 kb mcp on/off/status(Claude Code 등록 방법 출력, --read-only·--tools로 노출 도구 제한, kb mcp serve -i NAME으로 이름 붙인 kb만 제어) · 에이전트 스킬 kb skill install(~/.claude/skills/kb) · kb --headless로 팬 없이 백그라운드 실행(10분 무명령 자동 종료), --name 프로필로 로그인 유지 — 쿠키·기록은 ~/.kittybrowser에 따로 보관해 일상 Chrome과 섞이지 않음 · Homebrew·install.sh·cargo 설치, macOS·Linux(둘 다 빌드되고 macOS에서 상시 사용, Linux는 미검증), Windows는 WSL 2 + 리눅스 쪽 Chrome 필요",
      "mission": {
        "title": "KittyBrowser로 개발 서버 화면 같이 보기",
        "goal": "1주 안에 KittyBrowser를 Ghostty나 WezTerm 팬에 띄워 코딩 에이전트와 같은 화면에서 내 사이트의 콘솔 오류 0건과 390px 모바일 레이아웃을 확인한다",
        "context": "MIT 오픈소스 무료, kitty 그래픽 지원 터미널 + Chrome 설치, 하루 30분, 예산 0원"
      },
      "agentId": "kittybrowser",
      "injectable": true,
      "self": false,
      "initial": "Kb",
      "color": "#60a5fa",
      "limit": "오픈소스 MIT · kitty 그래픽 터미널 + Chrome",
      "role": "browser",
      "source": "https://github.com/graiz/kittybrowser"
    },
    {
      "id": "kitesurf",
      "cat": "browser",
      "name": "Cloudflare Kitesurf",
      "en": "Cloudflare Kitesurf · Apache-2.0",
      "free": "partial",
      "badge": "Apache-2.0 · Workers",
      "one": "Chromium 컨테이너 없이 Cloudflare Workers 위에서 HTML·CSS·JS를 직접 처리하는 AI 에이전트 전용 무상태 브라우저 엔진. CDP로 Puppeteer·chrome-devtools-mcp가 그대로 붙는다.",
      "scope": "Apache-2.0 오픈소스(2026-11-13 공개, 실험 단계) · Chromium 프로세스·컨테이너 없이 Workers에서 HTML 파싱·CSS 적용·페이지 JS 실행·스크린샷 렌더, 요청마다 새로 뜨는 무상태 세션 · Blitz(DOM·레이아웃·페인팅)·Stylo(CSS)·Boa(JS)·Linebender·Krilla(PDF) Rust를 WASM으로 컴파일한 스택, Engine(세션·클라이언트)·PageScript(페이지 JS)·PageRenderer(그리기) 3부 구조, kitesurf CLI 포함 · Chrome DevTools Protocol 서버라 Puppeteer(puppeteer-core로 ws 연결)·chrome-devtools-mcp·에이전트 하네스가 그대로 연결되고 DevTools에서 DOM·콘솔·네트워크를 바로 봄 · WebMCP 지원, kitesurf.dev 플레이그라운드에서 계정 없이 체험 · 관리형 Browser Run Kitesurf는 베타 기간 무료(계정별 한도), 직접 배포는 pnpm run dev(wrangler 로컬) 후 pnpm run deploy인데 페이지 격리용 Dynamic Workers 때문에 Workers 유료 플랜 필요 · 스크린샷 CPU 3.1배·메모리 4.7배, HTML 추출 CPU 3.8배·메모리 7.0배를 Chromium보다 적게 쓰는 대신 1.7~1.8배 느림 · 인증 기능이 없어 Workers URL을 Cloudflare Access 등으로 반드시 감싸야 하고, 로컬 실행 JS는 workerd라 신뢰할 수 없는 사이트를 열면 안 됨 · 아직 영상·WebGL·봇 챌린지·장기 로그인 세션은 불가",
      "mission": {
        "title": "Kitesurf로 스크린샷·본문 수집 파이프라인",
        "goal": "1주 안에 Kitesurf 플레이그라운드나 내 Workers 배포에 chrome-devtools-mcp로 붙어, 매일 보는 페이지 5곳의 스크린샷과 본문 HTML을 한 번에 모아 보고서로 만든다",
        "context": "관리형 베타 무료(계정 한도) 또는 Workers 유료 플랜, 하루 40분, 예산 0~5달러"
      },
      "agentId": "kitesurf",
      "injectable": true,
      "self": false,
      "initial": "Ks",
      "color": "#60a5fa",
      "limit": "Apache-2.0 · 관리형 베타 무료 / 자체 배포는 Workers 유료",
      "role": "browser",
      "source": "https://github.com/cloudflare/kitesurf"
    },
    {
      "id": "junie",
      "cat": "coding",
      "name": "JetBrains Junie Lite",
      "en": "Junie Lite · JetBrains",
      "free": "free",
      "badge": "무료 베이스라인",
      "one": "젯브레인즈 코딩 에이전트의 무료 베이스라인 티어. 카드 없이 GPT-6 Luna로 돌린다.",
      "scope": "무료 JetBrains 계정이면 카드 없이 사용 · Junie CLI와 JetBrains Air(IDE)에서 첫 요청부터 자동 적용, `/model`로 직접 선택 · 2026-11-24 Junie CLI 26.11.3부터 Junie Lite 모델이 OpenAI GPT-6 Luna(모델은 예고 없이 교체될 수 있고 티어 이름만 고정) · '사실상 무제한'이지만 쿼터 숫자는 비공개이고 모델 용량 한도에 닿으면 다른 모델로 넘어가지 않고 멈춤 · 추론은 JetBrains 인프라에서만 돌아 프롬프트·코드가 모델 제공자와 공유되지 않고 학습에도 쓰이지 않음 · Junie CLI는 `junie --agent`로 사용자 정의 에이전트 세션 시작, `/history`·`/models` 제공 · Junie API 키 인증·레거시 AI Enterprise·Central CLI·AI Seats·AI Assistant 플러그인에는 미포함 · 문서상 2026-12-31까지 제공",
      "mission": {
        "title": "Junie Lite로 잔손질 작업 묶어 처리",
        "goal": "2주 안에 이름 변경·테스트 뼈대·체인지로그 같은 잔손질 3건을 Junie Lite에 맡기고 유료 모델은 설계에만 쓴다",
        "context": "무료 JetBrains 계정, Junie CLI, 평일 저녁 하루 1시간, 예산 0원"
      },
      "agentId": "junie",
      "injectable": true,
      "self": false,
      "initial": "Ju",
      "color": "#c4b5fd",
      "limit": "무료 베이스라인 · 12/31까지",
      "role": "code",
      "source": "https://junie.jetbrains.com/docs/junie-lite.html"
    },
    {
      "id": "omi-cli",
      "cat": "coding",
      "name": "Omi CLI",
      "en": "Omi CLI · BuildItOmi",
      "free": "free",
      "badge": "무료 · 5시간·주간 한도",
      "one": "터미널에서 도는 코딩 에이전트. 5시간·주간으로 다시 차는 무료 사용량이 있고, 로컬 모델·내 키는 한도에 안 잡힌다.",
      "scope": "무료 계정에 5시간마다·매주 다시 차는 무료 사용량(양은 비공개), Pro $20·Pro+ $60·Max $200은 같은 방식의 더 큰 풀 · 2026-11-21 0.3.0부터 크레딧 대신 5시간·주간 한도, `omi usage`로 남은 양과 리셋 시각 확인, 한도에 닿으면 언제 돌아오는지 알려 줌 · DeepSeek·Google·OpenAI·Z.ai 13개 모델, 기본은 DeepSeek V4.1 Flash · `omi -m ollama:qwen3-coder`·`lmstudio:`처럼 로컬 모델로 돌리면 로그인 없이 실행되고 내 API 키(BYOK)로 부른 턴은 한도에 잡히지 않음 · 승인 후 적용되는 diff·`/undo`·실패한 테스트가 통과할 때까지 고치는 `/test` 루프 · 0.5.0 병렬 git worktree 서브에이전트·브라우저 테스트·`omi bg`·`omi cloud` · npm `@builditomi/cli` 0.6.3(2026-11-29)",
      "mission": {
        "title": "Omi CLI `/test` 루프로 테스트 통과시키기",
        "goal": "1주 안에 저장소 테스트 3건을 Omi CLI의 `/test` 루프로 통과시키고 diff는 직접 승인한다",
        "context": "무료 5시간·주간 한도, 필요하면 로컬 Ollama 모델, 하루 1시간, 예산 0원"
      },
      "agentId": "omi-cli",
      "injectable": true,
      "self": false,
      "initial": "Om",
      "color": "#c4b5fd",
      "limit": "5시간·주간 무료 한도",
      "role": "code",
      "source": "https://cli.builditomi.com/changelog"
    },
    {
      "id": "aira",
      "cat": "assistant",
      "name": "Aira",
      "en": "Aira · Apache-2.0",
      "free": "free",
      "badge": "오픈소스 Apache-2.0",
      "one": "쓰는 화면은 그대로 두고, 숨은 백그라운드 화면에서 안드로이드 앱과 웹을 조작하는 오픈소스 폰 비서.",
      "scope": "Apache-2.0 오픈소스 무료(저장소 2026-11-27 공개, 2026-11-29 v0.1.54 APK·SHA256SUMS 배포) · Aira 서버가 없어 대화·화면은 내가 고른 모델 제공자에게만 가고 API 키·기억은 폰에 암호화 저장 · OpenAI·Anthropic·Gemini·xAI·Groq·Mistral·OpenRouter·Cloudflare Workers AI·Ollama·LM Studio 등 프리셋과 OpenAI 호환 Custom, ChatGPT Plus/Pro·xAI·OpenRouter 계정 로그인도 가능 · 채팅·웹·파일은 Android 11+, 앱 조작은 Android 12+(14+ 권장)와 무선 디버깅 1회 페어링, 루트 불필요 · 앱 API 없이 화면을 보고 버튼을 찾아 탭·입력·스크롤, 로그인·인증번호·결제는 사람에게 넘김 · 데스크톱급 내장 브라우저에서 페이지를 보며 지시, 캡슐 두 번 탭으로 지금 화면을 보내 질문 · '매일 8시 날씨 확인, 비 오면 알려 줘' 같은 예약·조건 실행 · 실행 중 말로 끼어들어 고치고, 멈춘 뒤 '계속'으로 이어받기 · 대화마다 arm64 리눅스 샌드박스에서 Python·Node·셸 · 컴퓨터의 AI 에이전트가 CLI+Skill·MCP로 작업을 넘길 수 있음 · 기본 Ask 모드는 돈이 나가는 단계만 확인(Autonomous 모드 전환 가능) · 아이폰판 없음, 스크린샷을 막는 화면은 읽지 못함",
      "mission": {
        "title": "Aira로 아침 폰 루틴 자동화",
        "goal": "2주 안에 '평일 8시 날씨 확인해 비 오면 알려 줘'와 '택배 알림 읽어서 정리'를 Aira에 맡겨 매일 손대지 않게 만든다",
        "context": "안드로이드 14+ 폰, 내 모델 키, 무선 디버깅 1회 설정, 예산 0원"
      },
      "agentId": "aira",
      "injectable": true,
      "self": false,
      "initial": "Ar",
      "color": "#5eead4",
      "limit": "Apache-2.0 무료 · 내 모델 키",
      "role": "exec",
      "source": "https://github.com/ganguydhrubo/Aira"
    },
    {
      "id": "qm",
      "cat": "local",
      "name": "QM",
      "en": "QM · YC Labs",
      "free": "partial",
      "badge": "MIT · 셀프호스트",
      "one": "YC Labs가 MIT로 공개한 팀용 멀티 에이전트 하네스. 사람마다 자기 비서와 기억·파일·키·컴퓨터를 따로 받는다.",
      "scope": "MIT 오픈소스(2026-11-28 공개, 스스로 '초기 실험 소프트웨어'라 밝힘) · 내 클라우드에 셀프호스트 — Fly·AWS는 `qm` CLI, DigitalOcean·E2B·Render 원클릭, 로컬은 Docker · 모델은 Anthropic·OpenAI·OpenRouter 등 BYOK라 모델 비용은 따로 들어 부분 무료 · 사람마다 개인 워크스페이스와 별도 기억·파일·키체인·예약·앱·컴퓨터, 공유 채널·그룹·프로젝트에는 방 단위 기억 · 내 로그인과 권한으로 나를 대신해 일하고 모든 행동이 기록됨 · 관리자가 Strict(매번 승인)·Auto(사설망 차단, 기본)·Dangerous(승인 게이트 제거)를 고르고 명령별 차단·승인 규칙 추가 · 자리를 비워도 예약·감시·웹훅으로 계속(밤새 받은편지함 분류, CI 지켜보기, 주간 보고) · 웹·데스크톱 앱, Slack은 선택(같은 신원으로 이어짐) · Node 24+·npm·Git·Docker 필요 · 다중 테넌트 보안 검토를 대신하지 않으므로 공개 배포 전 자체 점검 필요",
      "mission": {
        "title": "QM을 로컬 도커로 띄워 팀 비서 2명 만들기",
        "goal": "1주 안에 노트북에 QM을 Docker로 띄워 나와 동료 몫 워크스페이스 2개를 만들고, 하나에 매일 아침 할 일 정리를 맡긴다",
        "context": "로컬 Docker, OpenRouter 무료 모델 키, 하루 1시간, 예산 0원"
      },
      "agentId": "qm",
      "injectable": true,
      "self": false,
      "initial": "Q",
      "color": "#fbbf24",
      "limit": "MIT · 셀프호스트 · 모델 비용 별도",
      "role": "local",
      "source": "https://github.com/yc-software/qm"
    },
    {
      "id": "gaia",
      "cat": "local",
      "name": "AMD GAIA",
      "en": "GAIA · AMD · MIT",
      "free": "free",
      "badge": "오픈소스 MIT · 로컬",
      "one": "AMD가 MIT로 공개한 PC용 에이전트 공장. 기본이 로컬 추론이라 클라우드 요금 없이 대화·문서·웹·기억·스킬을 한 에이전트로 돌린다.",
      "scope": "MIT 오픈소스 무료(2026-11-29 v0.27.0) · 기본 로컬 추론, 클라우드는 선택이며 `gaia config set network_policy local_ai_only`로 클라우드 모델을 전면 차단 · 하네스 둘: Python `gaiapy`(모든 도구)와 네이티브 C++ `gaiacpp`(베타, 즉시 뜨고 메모리 적게 씀) · 데스크톱 앱·터미널 UI, 데스크톱의 브라우저 창에서 보는 탭을 읽고 조작 · RAG(50+ 형식 문서 인덱싱·의미 검색)·Whisper 음성·Qwen3-VL 비전·MCP 클라이언트·`SKILL.md` 스킬 · `gaia eval agent --fix`가 실패 시나리오를 고쳐 다시 돌리는 에이전트 공장, SDK로 내 하네스 제작 · v0.27에서 16GB 이하 PC는 Qwen3.5-2B 기본, 구글·마이크로소프트 계정 여러 개 연결, 자격증명 암호화 보관함, `/research` 인용, `/스킬이름` 실행 · Ryzen AI 300 이상 권장(macOS는 Apple Silicon), Windows·Linux·macOS 설치본",
      "mission": {
        "title": "GAIA 로컬 문서 비서 만들기",
        "goal": "2주 안에 GAIA 데스크톱 앱에 내 문서 폴더를 인덱싱해 오프라인에서 근거 있는 답을 받고, 스킬 하나를 `/이름`으로 실행한다",
        "context": "로컬 추론만 사용, Ryzen AI 또는 Apple Silicon PC, 하루 1시간, 예산 0원"
      },
      "agentId": "gaia",
      "injectable": true,
      "self": false,
      "initial": "Ga",
      "color": "#fbbf24",
      "limit": "MIT 무료 · 로컬 추론",
      "role": "local",
      "source": "https://github.com/amd/gaia/releases/tag/v0.27.0"
    },
    {
      "id": "webbrain",
      "cat": "browser",
      "name": "WebBrain",
      "en": "WebBrain · GPL-3.0",
      "free": "free",
      "badge": "오픈소스 GPL-3.0",
      "one": "탭 옆 사이드 패널에서 페이지를 읽고 클릭·입력·이동까지 하는 브라우저 확장 에이전트. 기본 내장 모델은 키가 필요 없고 로컬 모델도 붙는다.",
      "scope": "GPL-3.0-or-later 오픈소스 무료 · Chrome·Firefox·Edge 확장(스토어 설치 또는 소스 빌드), 이미 로그인된 내 브라우저 세션을 그대로 사용 · 기본 `WebBrain Compass 1.0` 모델은 API 키·로컬 설치 없이 동작, 로컬은 llama.cpp·Ollama·LM Studio·vLLM·SGLang·LocalAI 등 OpenAI 호환 서버 연결, 클라우드는 OpenAI·Anthropic·Gemini·OpenRouter 등 내 키(Chromium 기준 제공자 카드 151개) · Ask(읽기 전용)·Act(클릭·입력·업로드·다운로드·폼)·Dev(소스·스타일·콘솔·네트워크·되돌릴 수 있는 편집) 3모드, 메시지 앞 `/ask`·`/act`·`/dev`로 직접 지정, Plan before Act로 실행 전 계획 검토 · 셀렉터 대신 접근성 트리로 페이지를 읽어 잘 깨지지 않고 PDF·표·폼 지원 · 사이트별 권한 관리·실행 중지, CAPTCHA·연결 읽기는 온라인 서비스 사용 · 2026-11-29 Show HN으로 공개",
      "mission": {
        "title": "WebBrain으로 매일 보는 사이트 5곳 훑기",
        "goal": "1주 안에 WebBrain Act 모드로 매일 보는 사이트 5곳을 돌며 새 글 제목과 링크를 모아 표로 만들고, Ask 모드로 근거 페이지를 확인한다",
        "context": "무료 내장 모델 또는 로컬 Ollama, 평일 아침 30분, 예산 0원"
      },
      "agentId": "webbrain",
      "injectable": true,
      "self": false,
      "initial": "Wb",
      "color": "#60a5fa",
      "limit": "GPL-3.0 무료 · 내장 모델",
      "role": "browser",
      "source": "https://github.com/webbrain-one/webbrain"
    },
    {
      "id": "agentiloop",
      "cat": "local",
      "name": "AgentiLoop Agent!",
      "en": "Agent! · macOS",
      "free": "free",
      "badge": "무료 · Swift 네이티브",
      "one": "맥 앱을 접근성 API로 직접 몰고 Xcode 빌드·셸·아이메시지까지 하는 스위프트 네이티브 에이전트. 온디바이스 Apple Intelligence로는 돈도 키도 안 든다.",
      "scope": "무료 배포(구독·텔레메트리 없음, GitHub 소스 공개 · 라이선스 Other) · macOS 14.6+ Apple Silicon·Intel, 서명·노타라이즈된 dmg/zip 또는 Homebrew `brew install --cask agentiloop-agent` · Claude·Codex·OpenAI·Gemini·Grok·Ollama(로컬·클라우드)·LM Studio·vLLM 등 27개 제공자 + 온디바이스 Apple Intelligence(무료 경로) · 접근성 API·AppleScript로 어떤 앱이든 이름으로 버튼·필드를 찾아 클릭·입력, Xcode 빌드·디버그, 사용자/루트 셸 · AgentScript로 스위프트 스크립트를 런타임에 컴파일해 라이브러리에 쌓아 재사용 · `/auto` 목표 모드는 진행 로그를 읽고 다음 단계를 스스로 골라 목표가 검증될 때까지 반복 · MCP·아이메시지로 결과 전송·음성 호출 'Agent!' · v0.0.10 CLI는 맥·윈도·리눅스 · 앱스토어가 아니라 직접 배포(Developer ID 서명, 소스 빌드는 ad-hoc이라 헬퍼 등록 안 됨)",
      "mission": {
        "title": "Agent!로 맥 반복 작업 3개 자동화",
        "goal": "1주 안에 'Xcode 빌드 고치기'·'앱에서 보고서 내보내기'·'아이메시지로 결과 보내기'를 Agent!에 맡겨 스크립트로 저장한다",
        "context": "무료 Apple Intelligence 또는 로컬 Ollama, 맥 1대, 하루 1시간, 예산 0원"
      },
      "agentId": "agentiloop",
      "injectable": true,
      "self": false,
      "initial": "Ag",
      "color": "#fbbf24",
      "limit": "무료 · Apple Intelligence 경로",
      "role": "local",
      "source": "https://github.com/AgentiLoop/Agent"
    },
    {
      "id": "aigo",
      "cat": "local",
      "name": "AI:GO 2.0",
      "en": "AI:GO · Lablup",
      "free": "free",
      "badge": "무료 · Apache-2.0",
      "one": "작업 폴더를 붙이면 내 PC 안에서 파일을 고치고 코드까지 돌리는 국산 로컬 AI 데스크톱. 계정도 로그인도 없이 무료다.",
      "scope": "래블업(Lablup)이 2026-11-27 공개한 v2.0.3(2026-11-30 카나리 2.1.0) · 개인·팀 무료, 회원가입·로그인 없이 내려받아 실행하고 빌드는 Apache-2.0(상업 사용 가능) · macOS 15+ Apple Silicon, Windows 10/11(x64·ARM64), Linux(glibc 2.39+, AppImage·deb·rpm), 헤드리스 `aigo-server`와 브라우저 WebUI · MLX·GGUF(llama.cpp Metal·CUDA·ROCm·Vulkan·SYCL)·macOS 26+ 내장 모델·stable-diffusion.cpp·whisper.cpp·vLLM·SGLang으로 로컬 모델을 돌리고 Ollama·LM Studio·Hugging Face 폴더를 복사 없이 그대로 불러옴 · 채팅창에 폴더를 붙이면 코워크 에이전트가 허가된 폴더의 파일을 읽고 고치며 Python·셸을 MXC OS 샌드박스(macOS Seatbelt·Linux Bubblewrap·Windows ProcessContainer) 안에서 실행 — 다른 폴더 접근과 네트워크는 기본 차단, 도커·VM 불필요 · 역할별 에이전트를 한 팀으로 묶는 스쿼드, 모든 실행 경로에 같은 도구 승인 정책을 적용해 결제·주문·전송·삭제는 매번 승인 · 데이터 허브가 PDF·DOCX·EPUB·Markdown·웹 문서를 로컬에서 색인해 출처가 달린 위키와 번역 용어집을 만듦 · Continuum Router가 Claude Code·Zed(`aigo acp`)에 OpenAI·Anthropic·MCP·ACP 게이트웨이를 열어 주고 기존 Claude Code·Codex 스킬·에이전트를 복사 없이 재사용 · 캘린더·미리 알림·연락처·Microsoft 365·IMAP/SMTP 연결(메일은 발송 직전에 잠시 대기해 되돌릴 수 있음) · 여러 대의 AI:GO를 노드로 묶어 큰 MLX 모델을 나눠 돌리기 · OpenAI·Anthropic·Gemini 같은 클라우드 모델은 내 키로 붙이며 그 턴만 해당 제공사에 과금",
      "mission": {
        "title": "AI:GO로 로컬 폴더 정리 자동화",
        "goal": "1주 안에 쌓인 문서 폴더를 코워크에 맡겨 이름 규칙 정리와 출처 위키까지 끝내고, 클라우드 없이 마무리한다",
        "context": "무료 · Apple Silicon 맥이나 윈도 PC 1대, 로컬 7B~14B 모델, 하루 1시간, 예산 0원"
      },
      "agentId": "aigo",
      "injectable": true,
      "self": false,
      "initial": "Ai",
      "color": "#fbbf24",
      "limit": "무료 · 계정 없음",
      "role": "local",
      "source": "https://go.backend.ai/ko/"
    },
    {
      "id": "mingent",
      "cat": "local",
      "name": "MinGent",
      "en": "MinGent · Windows",
      "free": "free",
      "badge": "오픈소스 MIT · 윈도",
      "one": "윈도에 원래 있는 컴파일러로 소스를 직접 빌드해 쓰는 데스크톱 에이전트. 패키지를 하나도 설치하지 않아 공급망 공격면이 없다.",
      "scope": "MIT 오픈소스 무료(무보증) · 2026-11-30 Show HN 공개, v1.7.0 · Windows 10/11 전용, 릴리스 zip을 받아 SHA-256을 확인하고 `Build-MinGent.bat`로 빌드(윈도 내장 csc.exe, 약 9.7만 줄 C#, 빌드 중 다운로드 없음) · Node.js·Python·패키지·MCP 서버를 하나도 설치하지 않아 공급망 공격면을 줄임(같은 목적의 OpenClaw 2026.11.1이 435개 패키지를 설치하는 것과 대비) · 자체 브라우저(윈도 내장 WebView2)로 검색·페이지 열기·클릭·입력, 윈도 접근성 API로 엑셀 같은 앱을 초록 테두리 안에서 조작, Word·Excel·PowerPoint·PDF를 자체 리더·라이터로 읽고 쓰기, PowerShell로 명령·빌드·테스트 · 로컬 모델은 llama.cpp 한 가지만 SHA-256 고정 릴리스로 받아 실행하고, OpenRouter·Claude·OpenAI·Gemini는 내 키, Ollama·LM Studio 등 OpenAI 호환 서버도 연결, 실험적으로 Gemini 계정 모델을 키 없이 브라우저 확장으로 사용 · Ask 모드는 명령·인터넷·작업 폴더 밖 파일 변경 전에 확인하고, Auto도 소프트웨어 설치·광범위 삭제·결제·비밀번호 전에는 확인 · 한 번 클릭으로 변경된 파일 되돌리기 · 계정 없음·텔레메트리 없음(저장한 것은 자기 폴더에만, '모두 지우기' 버튼), 오프라인 모드와 연결하는 주소 목록 공개, 업데이트는 TPM 칩 키와 보안 키 두 개 서명이 맞을 때만 내가 누를 때 설치 · 평범한 C#이라 원하는 기능을 AI에게 시켜 고치고 다시 빌드할 수 있음(`AGENTS.md`가 규칙을 알려 줌)",
      "mission": {
        "title": "MinGent로 윈도 반복 업무 3건 자동화",
        "goal": "1주 안에 '엑셀 정리하기'·'PDF 요약'·'빌드 실패 고치기'를 MinGent에 맡겨 다시 돌릴 수 있는 절차로 남긴다",
        "context": "무료 MIT · 윈도 10/11 PC 1대, 로컬 모델 또는 내 키, 하루 1시간, 예산 0원"
      },
      "agentId": "mingent",
      "injectable": true,
      "self": false,
      "initial": "Mg",
      "color": "#fbbf24",
      "limit": "무료 MIT · 윈도 전용",
      "role": "local",
      "source": "https://mingent.org/"
    },
    {
      "id": "janus",
      "cat": "coding",
      "name": "Janus",
      "en": "Janus · 무료 모델 라우터",
      "free": "free",
      "badge": "오픈소스 MIT · 터미널",
      "one": "요청마다 그날 가장 똑똑한 무료 모델로 갈아타는 터미널 코딩 에이전트. 한 모델이 막히면 다음 모델이 같은 요청을 이어받는다.",
      "scope": "MIT 오픈소스 무료 · npm `@janus-sh/janus` 0.3.2(2026-11-26), Node 22.19+ · 무료 키 하나면 시작(OpenRouter·Google Gemini·Groq), 내가 `janus setup`에 넣은 무료 키만 쓰고 셸에 있는 유료 키(OPENROUTER_API_KEY 등)는 무시해 돈이 새지 않음(`JANUS_ENV_KEYS=1`로 예외) · 무료 모델 순위 목록(`lib/free-models.json`)을 시작할 때 저장소에서 받아 두고, OpenRouter 키가 있으면 카탈로그를 직접 확인해 유료가 된 모델은 바로 건너뛰고 새 도구 호출 무료 모델은 그날 목록에 넣음(`/free`에 new 표시) · 한도에 걸린 모델은 1분, 일일 한도면 리셋까지 쉬게 하고 응답이 중간에 끊긴 모델도 쉬게 한 뒤 같은 요청을 다음 모델로 넘김 · 바닥글에 어느 모델이 답했는지 표시, `/model`로 직접 선택(`janus/free`가 자동) · `janus` 대화형, `janus -p \"fix the failing test\"` 한 번 실행, `janus -c` 이어하기, `janus setup` 키 관리, `janus doctor`로 지금 쓸 수 있는 키·모델 진단(키 값은 찍지 않음) · 엔진은 pi 1.6.1(MIT, 터미널 UI·도구·세션·제공자)이고 Janus는 무료 모델 라우터·키 설정·이름을 얹은 것 · 무료 티어는 내 데이터로 값을 치르므로 구글 무료 플랜과 무료 모델 제공사가 보낸 내용을 학습에 쓸 수 있음 — 비밀 파일이 있는 폴더에서는 돌리지 말 것 · Cerebras와 Mistral은 무료가 아니라 목록에서 빠짐 · 유지보수도 AI 에이전트가 하고 사람은 키만 쥠",
      "mission": {
        "title": "Janus로 무료 모델만 써서 버그 1건 고치기",
        "goal": "3일 안에 저장소 하나의 테스트 실패를 Janus에 맡겨 고치고, 어느 무료 모델이 답했는지와 한도에 걸린 횟수를 기록한다",
        "context": "무료 키 1~2개(OpenRouter·Gemini), Node 22.19, 하루 1시간, 예산 0원"
      },
      "agentId": "janus",
      "injectable": true,
      "self": false,
      "initial": "Jn",
      "color": "#c4b5fd",
      "limit": "무료 모델 · 내 키",
      "role": "code",
      "source": "https://github.com/janus-sh/Janus"
    },
    {
      "id": "symphony",
      "cat": "local",
      "name": "Symphony",
      "en": "Symphony · 자체 서버",
      "free": "free",
      "badge": "오픈소스 AGPL-3.0 · 티켓",
      "one": "티켓을 쓰고 Start만 누르면 내 PC의 샌드박스에서 코딩 에이전트가 일하고, 답과 질문은 티켓 댓글로 돌아온다.",
      "scope": "AGPL-3.0 무료 · 2026-11-30 Show HN 공개, Python 3.11+와 git, `uvx symphony-agent`(또는 `pip install symphony-agent`) 한 줄로 실행 · 계정·클라우드·데이터베이스가 없고 티켓은 내가 고른 폴더의 JSON 파일, 상태는 `state.json` · 이미 로그인해 둔 코딩 에이전트를 그대로 씀(OpenCode V2 기본, OMP, pi) — 모델은 짧은 이름으로 등록해 티켓마다 드롭다운에서 고름 · 턴마다 bubblewrap 샌드박스에서 실행해 티켓 체크아웃과 도구 캐시에만 쓸 수 있고 SSH 키·클라우드 자격증명 폴더·Symphony 설정·다른 티켓은 숨김, 최대 10턴 병렬(티켓마다 별도 클론, 기본 별도 브랜치) · 에이전트 질문은 선택지 카드로 떠서 눌러 답하면 같은 세션 컨텍스트로 이어짐, 턴이 도는 동안 단계와 도구 호출이 티켓 화면에 보임 · 첫 실행이 주소와 무작위 비밀번호를 찍고 브라우저 HTTP Basic 로그인(사용자명 칸은 무시) — 외부에 열려면 HTTPS 역프록시를 앞에 둬야 함 · 폰 화면에 맞춘 UI·앱 설치·푸시 알림, 쓰던 초안 자동 저장, 스크린샷·파일 첨부(이미지는 모델 이미지 입력으로), `.symphony/serve`가 있으면 수동 QA 버튼 · 자체 UI 대신 Linear 이슈 `Agent` 라벨/In Progress 또는 GitHub Projects `Symphony` 필드로도 같은 대화를 이어 감(데몬 하나가 트래커 하나) · 다른 에이전트가 티켓을 올리고 답하는 JSON API · 받아쓰기는 Soniox 키, 티켓 제목·한 줄 요약 자동 생성은 Anthropic 키가 있어야 함 · 샌드박스(bwrap)는 Linux 전용이라 맥에서는 경고와 함께 샌드박스 없이 돌고 Windows는 검증되지 않음 · 공개된 실사용 점검에서는 최신 OpenCode·pi가 Symphony가 넘기는 옵션을 지원하지 않아 턴이 끝나지 않았다는 보고가 있어 초기 단계로 봐야 함",
      "mission": {
        "title": "Symphony로 리팩터링 티켓 3건 병렬 처리",
        "goal": "1주 안에 저장소의 작은 개선 3건을 티켓으로 만들어 동시에 돌리고, 내가 답할 때만 멈추는 흐름을 정착시킨다",
        "context": "무료 AGPL-3.0 · 리눅스 PC(또는 맥), 이미 로그인한 OpenCode, 하루 1시간, 예산 0원"
      },
      "agentId": "symphony",
      "injectable": true,
      "self": false,
      "initial": "Sy",
      "color": "#fbbf24",
      "limit": "무료 AGPL-3.0 · 리눅스 샌드박스",
      "role": "code",
      "source": "https://symphony.stavros.io/"
    }
  ]
};
