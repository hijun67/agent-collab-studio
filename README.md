# Agent Collab Studio

피클(Lead) · 제미나이 태스크 · 코덱스 세 에이전트가 기본으로 협업하고, **무료 에이전트 가이드의 도구를 팀에 투입해 역할을 나눠 맡길 수 있는** 브라우저 앱입니다. 과제를 넣으면 마지막에 **하나의 결과물**로 종합합니다.

- 라이브: <https://agent-collab-studio.pages.dev>
- 상단 **내비게이션**으로 한 사이트에서 여섯 화면을 씁니다.
  - **✨ AI 콘텐츠 스튜디오(v4.0.0)** — AI 선택·로그인/키 연동 → 콘텐츠 추천 → 카드 선택 → **실제 제작 결과물**(블로그·카드뉴스·쇼츠 대본·SNS·미니 웹앱) → 내 제작함
  - **🤖 AI 목록 & 연동** — 실행 엔진 7종 + 외부 AI 디렉토리 84종, 상태 배지·키 연결·도구별 추천
  - **📁 내 제작함** — 로그인 계정의 KV 보관함(자동 저장·다시 열기·삭제)
  - **🛠️ 앱 빌드 · 협업** — 84종 무료 에이전트 가이드 · 팀 투입 · 10턴 협업 · 리포트 · 실제 프로젝트 생성 & 배포
  - **🎨 4컷 · 카드뉴스** — 기사 본문 이미지 + 본문 기반 AI 이미지 제작
  - **🎁 무료 한도(30곳)** — 무료 API 키·크레딧·플랜 비교와 가입 신청
- **v4.0.0 — AI 콘텐츠 스튜디오 전면 개편** — 사이트 첫 화면을 "AI 로그인·연동 → 추천 → 제작 → 결과물"로 바꿨습니다. `POST /api/recommend`가 선택한 AI(또는 자동 무료 AI 풀)로 기획 카드 4~6개를 만들고, 카드를 누르면 `POST /api/produce`가 포맷별 완성본을 만듭니다. 결과물은 포맷별 뷰어(블로그 본문·카드뉴스 슬라이드+이미지 생성·쇼츠 컷 표·SNS 해시태그·미니 앱 라이브 미리보기+ZIP)로 보여 주고, 로그인 사용자는 `/api/archive`의 KV 보관함에 자동 저장합니다. 연결한 AI 키는 `/api/keys`가 **AES-GCM**으로 암호화해 KV에 저장하며 화면에는 끝 4자리만 보입니다. 모든 추천·제작은 실제 AI 호출로만 만들고, 모두 실패하면 가짜 결과 대신 사유·안내를 보여 줍니다.
- **v3.12.0 — 카탈로그 84종 · 무료 한도 30곳** — 2026-12-12 스캔에서 무료 에이전트 **Crush**를 더했습니다 — Charm이 **2026-12-10 v1.0.0**으로 올린 터미널 코딩 에이전트(**FSL-1.1-MIT** · 29,494★ · Go 단일 바이너리로 macOS·Linux·Windows·Android·BSD · 에이전트가 `git commit`·REPL·전체 화면 TUI를 모는 **진짜 인터랙티브 터미널**을 에디터 위에 띄우고 비밀번호·2FA 때만 키보드를 넘겨받음(ctrl+t) · 최근 대화는 그대로 두고 이전만 요약하는 압축 · Hyper·Anthropic·OpenAI·Gemini·OpenRouter·Bedrock·로컬 모델을 세션 중간에 교체 · LSP·MCP·Claude Channels·플러그인·헤드리스 HTTP API). 갱신 2건: **GitHub Copilot Free**(2026-12-10 **programmatic tool calling** 퍼블릭 프리뷰 — 모델이 `run_program`으로 짧은 자바스크립트를 실행해 도구 호출을 잇고 결과만 받음, 모든 플랜·기본 꺼짐, CLI 1.0.123+·앱 1.7.0+·VS Code 1.150.0+·SDK 2.0.11+), **Hermes Agent**(**v1.0.1·v1.0.2** 정식 — v1.0.0 이후 311개 PR, 맥·윈도·리눅스 데스크톱 빌드와 Microsoft Store·Docker·CLI를 같은 버전으로, MCP 통합 관리·업데이트 채널·통합 Models 설정). 무료 한도 추천에는 **packet.ai Token Factory**(**2026-12-16까지** 입력·출력 토큰 $0 · DeepSeek V4.1 Flash·MiniMax M3.1 Flash·Qwen2.5 1.5B · OpenAI 호환 · 카드 없이 문자 인증)와 **ScaleDown**(12월 한 달 무제한 무료 · 추출·요약·분류·압축·도구 호출 5모델 · 레이트리밋 없음)을 더하고, **OpenRouter** 무료 목록을 12-12 기준 **11종**으로 정정해 **30곳(API 17 · 앱·채팅 13)**입니다. 앱 버전은 v4.0.0 그대로이고 카탈로그만 v3.12.0입니다.
- **v3.11.0 — 카탈로그 83종 · 무료 한도 28곳** — 2026-12-10~11 스캔에서 무료 에이전트 3종을 더했습니다 — **Lumo Code**(Proton이 내부용으로 쓰던 터미널 코딩 에이전트를 **2026-12-10 GPL-3.0**으로 공개 · Rust 단일 바이너리 · macOS·Linux·Windows · 프로젝트 폴더 밖은 읽지도 쓰지도 않음 · 읽기 전용 계획·변경마다 승인·편집 허용 · `Ctrl+R` 파일별 diff와 줄 단위 코멘트 · `lumo verify` 서명된 활동 기록 · AGENTS.md·메모리·Skills·MCP·Zed ACP · Hunting 모드가 실패 CI·오류 트래커를 보다가 GitLab 초안 MR까지 · 내 Claude·OpenAI 키나 Ollama·LM Studio 로컬 모델로 무료, Proton 모델은 Ultra $39.99), **MiniMax Code**(MIT · **v0.8.5** 2026-12-07 + 기술 보고서 arXiv 2612.13801 · `mcode` TUI·헤드리스 `mcode exec`·TypeScript/Python SDK·ACP 다섯 표면이 한 런타임 · QuickJS WASM `run_code`로 도구 호출을 묶어 토큰 절감 · 서브에이전트·24시간 백그라운드 셸·`/btw`·Plan·`/goal`·`/advisor` · Bunny 코디네이터 프리뷰 · 상시 무료 플랜 없이 일일 체크인 포인트 하루 400), **Cloudflare security-audit**(MIT · 84,208★ · **2026-12-09 새 버전** · OpenCode·Claude Code·Codex·Pi 스킬 폴더에 복사 · 저장소를 약 12개 파일 단위로 쪼개 읽기 전용 리뷰어를 병렬 실행 · 발견마다 별도 검사관이 원문에서 근거 재확인 · 교차·의존성·수명주기·진입점·체인 패스 · SARIF·baseline 리포트, 감사당 모델 $15~100). 갱신 2건: **Google Antigravity**(CLI **1.5.27** 음성·영상·PDF 프롬프트와 훅 fail-closed, **1.5.28** `agy login`·`agy logout`·`/config` 사용량 표시·턴 단위 세션 분기), **OpenCode**(**v2.5.0** 원격 MCP 연결 공유·`plugin.use` npm 기준 검사·Copilot Auto 등급, **v2.5.1** 탭·세션 동작). 무료 한도 추천은 **Lumo(Proton)**(Free $0 · 카드 불필요 · 스위스 제로 액세스 암호화 · Lumo Code는 내 키 필요)를 더하고 **Meta Muse**의 무료 한도 설명(보도 기준 주당 1억 토큰·추천 코드 10억 토큰)을 보강해 **28곳(API 15 · 앱·채팅 13)**입니다. 앱·카탈로그 버전은 함께 **v3.11.0**입니다.
- **v3.10.0 — 카탈로그 80종 · 무료 한도 27곳** — 2026-12-09~10 스캔에서 무료 에이전트 4종을 더했습니다 — **Meta Muse(뮤즈)**(메타의 개인 AI 에이전트 · **2026-12-10 한국 정식 출시** · 아이폰·안드로이드·웹·왓츠앱·한국어 · 사람마다 Muse Secure VM을 주고 그 안에서 메일 정리·예약·쇼핑 · 보내기·결제 전 승인·감사 기록 · Sentinel 감시 · 무료는 사용 한도(크기 비공개), Power $20·Maximum $100), **Freebuff Buffy**(광고로 운영하는 무료·무제한 표방 개인비서 · 자기 클라우드 컴퓨터와 브라우저 · Gmail·Slack·Notion·Linear·Stripe 등 수천 앱 · 예약·이메일로 깨어남 · 내 Claude Code·Codex로 작업 채팅 대행 · 결제는 승인한 건만), **Hermes Agent**(Nous Research MIT · **2026-12-09 v1.0.0 canary**와 Hermes Web·Desktop·CLI 공개 · 복잡한 작업 뒤 스스로 스킬을 만들고 다듬는 학습 루프 · FTS5+LLM 요약 대화 검색 · Honcho 사용자 모델 · 텔레그램·디스코드·슬랙·왓츠앱·시그널·이메일을 게이트웨이 하나로 · Nous Portal 무료 플랜은 무료 모델만, 직접 설치하면 무료), **Domyn Agents**(Apache-2.0 · 엔터프라이즈에서 1년 넘게 쓰인 하네스를 CLI·파이썬 라이브러리로 공개 · 명령·파일·브라우저를 기본 컨테이너에서 실행하고 조율은 밖에서 · Terminal-Bench 2.1+DeepSWE v1.1 자체 평가 72.0%·시험당 $0.060). 갱신 3건: **Google Antigravity**(CLI **1.5.26** — HTTP MCP·`/credentials` 마스킹 패널·원격 대화 검색·MCP 도구 지연 로드), **OpenCode**(**v2.4.6** — 오디오·영상 15형식 읽기·첨부 과다 자동 복구·`experimental.server.pair` 차단), **OpenRouter 무료 모델**(**Muse Ember 1.1** `meta/muse-ember-1.1:free` · 1M 문맥 · 2026-12-15까지 무료). 무료 한도 추천은 **Requesty**(무료 모델 13종 · 하루 200회 · 카드 불필요)와 **Meta Muse·Freebuff·Hermes**를 더해 **27곳(API 15 · 앱·채팅 12)**, OpenRouter·Vercel AI Gateway를 12-10 기준으로 갱신했습니다. 앱·카탈로그 버전은 함께 **v3.10.0**입니다.
- **v3.9.0 — 카탈로그 76종 · 무료 한도 23곳** — 2026-12-08~09 스캔에서 무료·오픈소스 에이전트 4종을 더했습니다 — **Openpals**(Apache-2.0 · 연락처마다 AI 봇을 두는 셀프호스트 채팅 앱 · 봇마다 기억·스킬·자동화 · 이미 쓰는 Claude Code·Codex 구독으로 실행 · 2026-12-07 1.0 공개), **OpenBorg**(MIT · 에이전트마다 전용 리눅스 데스크톱 컨테이너 · noVNC로 지켜보다 키보드·마우스 인계 · Docker Compose · 내 키로 모델 선택 · v1.9.0), **Hotline**(MIT/Apache-2.0 · 내 기계의 에이전트 팀을 폰 문자·전화로 부르기 · 팀원마다 프로젝트 폴더·대화·리눅스 데스크톱 · ACP 하네스 · v0.51.2), **Vesper**(MIT · 계획 모드·테스트 증거·`/undo`를 갖춘 터미널+데스크톱 코딩 에이전트 · 17개 제공자 또는 Ollama 오프라인 · v0.47.0). 갱신: **Devin Desktop**(공식 문서 재확인 — SWE-2.1 무료는 2026-12-08 태평양시간까지, 12-09부터 1M 입력 $0.50·출력 $2.50), **Google Gemini API**(무료 한도 카드 — 12-06 예고한 레이트리밋 3배는 12-08 확인 결과 **Decisions API 유료 티어만** 적용, 무료 티어는 그대로). 무료 한도 추천은 23곳(API 14 · 앱·채팅 9) 그대로입니다. 앱·카탈로그 버전은 함께 **v3.9.0**입니다.
- **v3.8.0 — 카탈로그 72종 · 무료 한도 23곳** — 2026-12-07~08 스캔에서 무료·오픈소스 에이전트 2종을 더했습니다 — **ScoutCode Scout**(MIT · Rust/Tauri 데스크톱 앱 · 계정·카드 없이 하루 200회, 무료 계정이면 400회 · 내장 무료 모델 9개가 한도에 걸리면 같은 대화로 다음 모델이 이어받음 · 승인 모드 5종·diff 카드), **Dial**(MIT · 체크포인트·`/review files`로 바꾼 파일만 유지·되돌리기 · '끝났다' 전에 테스트 증거 제시 · 선택형 OS 샌드박스(bubblewrap·sandbox-exec·AppContainer) · MLX·GGUF·Ollama·LM Studio 또는 내 Claude/ChatGPT 구독). 갱신 2건: **Devin Desktop**(SWE-2.1 무료가 2026-12-08 태평양시간에 끝나고 12-09부터 1M 입력 $0.50·출력 $2.50, 2027-01-30 뒤 정가), **GitHub Copilot Free**(2026-12-07 **Copilot Fusion** 정식 출시 — 턴마다 모델·워크플로(Single·Cascade·Critique)를 고르는 라우터, Standard·High·Max, Artificial Analysis Coding Agent Index 17개 중 1위). 무료 한도 추천은 **SubQ Savant 1.4**(2026-12-13까지 무료 · 한 요청 4M 문맥 · 카드 불필요)와 **ScoutCode Scout**(앱 · 하루 400회)를 더해 **23곳(API 14 · 앱·채팅 9)**. 앱·카탈로그 버전은 함께 **v3.8.0**입니다.
- **v3.7.0 — 카탈로그 70종 · 무료 한도 21곳** — 2026-12-06~07 스캔에서 무료·오픈소스 에이전트 4종을 더했습니다 — **Mistral Vibe**(2026-12-05 Le Chat을 "큰 코드베이스용 코딩 에이전트"로 재구성 · Vibe Work·Vibe Code·Vibe Chat 한 제품 · CLI는 Apache-2.0 · Mistral Large 4 · 무료 $0에 제한된 코딩 세션), **OpenAgents Desktop**(Apache-2.0 · 로그인·결제 없이 로컬 Qwen4로 코딩 · 오프라인 · 모델 파일을 BitTorrent 모델 토렌트로 나눠 받음 · Terminal-Bench 155과제 · v1.0.0-rc11), **Friday**(MIT · 계정 불필요 · 이미 쓰는 Claude Code·Codex·Cursor 등 20여 에이전트에게 일을 나눠 주고 서로 검토·한도 넘김 인수 · Verified/Not proven 판정 · Docker 샌드박스 · v0.4.12), **opsh**(MIT · SSH로 리눅스 서버를 다루는 터미널 운영 에이전트 · 호스트 목록을 엔진이 강제하고 읽기 전용임을 증명한 명령만 자동 실행 · runbook). 무료 한도 추천은 **Fortytwo**(무료 `:free` DeepSeek V4.1 Flash · 하루 입력 300만·출력 100만 토큰 · 카드 불필요)와 **dl.new**(GitHub 로그인 · 주당 10M DeepSeek 토큰 무료 체험)를 더해 **21곳(API 13 · 앱·채팅 8)**, **Mistral**(Vibe 무료 플랜 = 제한된 코딩 세션)과 **OpenRouter**(12-07 무료 모델 목록)를 갱신했습니다. 앱·카탈로그 버전은 함께 **v3.7.0**입니다.
- **v3.6.0 — 카탈로그 66종 · 무료 한도 19곳** — 2026-12-05~06 스캔에서 무료·오픈소스 에이전트 4종을 더했습니다 — **OpenClaw**(MIT · OpenClaw Foundation · 유료 티어 없음 · 내 컴퓨터 Gateway가 왓츠앱·텔레그램·슬랙 등 20+ 채널로 부르는 개인 비서, v2026.12.3), **OpenHands**(MIT · 94,922★ · Docker 셀프호스트와 데스크톱 Agent Canvas, v1.49.0), **CCode**(GitHub만 연결하면 매달 $10 무료 크레딧으로 GLM·Kimi·Qwen·DeepSeek 7개 오픈 모델, 카드 불필요), **TradingAgents**(Apache-2.0 · 125,455★ · 주식·거시·퀀트·리스크 전문 에이전트 4명이 출처를 붙여 답하는 금융 리서치 터미널, 매매는 하지 않음). 갱신 5건: **Google Antigravity**(CLI 1.5.25 tmux 인라인 이미지·autoReview), **OpenCode**(v2.4.5 MCP 재연결·질문 UI), **AMD GAIA**(v0.27.2 Claude Code 플러그인·MCP 번들), **Devin Desktop**(SWE-2 Flash 무료 종료·SWE-2.1은 12-08까지), **OpenRouter 무료 모델**(Tinsel Alpha 추가). 무료 한도 추천은 **Nous Portal**(무료 모델 3종 · 카드 불필요)과 **CCode**를 더해 **19곳(API 11 · 앱·채팅 8)**, Gemini API·OpenRouter 한도를 12-06 기준으로 갱신했습니다. 앱·카탈로그 버전은 함께 **v3.6.0**입니다.
- **v3.5.0 — 🎁 무료 한도 AI 추천 · 가입 신청** — 상단 **🎁 무료 한도** 메뉴에서 무료 API 키·무료 크레딧·무료 플랜이 남아 있는 AI 서비스 **17곳(API 10 · 앱·채팅 7)** 을 무료 한도·추천 이유·가입 난이도·필요 조건·공식 링크와 함께 모았습니다. 카드의 **신청**을 누르면 `/api/signup-requests`가 Cloudflare KV(`SIGNUP_REQ:<id>`)에 접수하고, **내 신청 현황**에서 상태(신청 접수 → 가입 진행 중 → 가입 완료)와 취소를 관리합니다. 카드·전화 인증이 필요한 곳은 카드에 표시하고, 신청 API는 서비스 ID·중복·하루 상한·메모 길이를 검증합니다. `?summary=1`은 개인정보 없이 서비스별 건수만 돌려줘 일일 스캔이 대기 중인 신청을 확인합니다. 앱·카탈로그 버전은 함께 **v3.5.0**입니다.
- **카탈로그 v3.4.0** — **가이드 62종(신규 5 · 갱신 5)**. 2026-12-04~05 스캔에서 무료·오픈소스 에이전트를 5종 더했습니다 — **Orca**(MIT · 156,446★ · 내 Claude Code·Codex 구독 그대로 30여 CLI 에이전트를 병렬 워크트리로 굴리고 Slack·Linear·GitHub 봇과 폰 앱으로 시키기 · `orca serve` 원격 서버 · 노트북이 잠들어도 계속), **OpenWorker**(앤드류 응 MIT · 20,402★ · 로컬 우선 데스크톱 동료 + `@openworkerai/harness-sdk` · NVIDIA OpenShell 샌드박스·승인 카드·예약 브리핑), **SoduWork**(MIT · 9,959★ · 목표와 인수 조건을 먼저 적고 7개 하네스를 섞어 실행, 다른 모델이 교차 검토하고 사람이 서명), **Otari**(Mozilla AI Apache-2.0 게이트웨이 · 40개 이상 모델을 한 API로 · 요청 전 예산 검사·Agent Guardrails·세션 추적, 자체 호스팅 무료), **Qwen Code + Qwen4**(2026-12-04 Apache-2.0 Qwen4-35B-A3B · 1M 문맥 · Ollama `qwen4` 한 대로 토큰비 0원 · `ollama launch claude --model qwen4`). 갱신 5건: **코덱스**(CLI 0.174.0 `codex --cloud`·Agent Command Center·`/status` 탭), **Google Antigravity**(CLI 1.5.24 음성 받아쓰기·`/theme`·비엄격 모드의 `.env` 보호 우회 수정), **AWS Kiro**(12-02·04 보안 보강 — 클라우드 세션 HTTPS 전용·MCP 설치 링크 크기 제한), **OpenCode**(v2.4.5 핫픽스·모델 선택기 Free 섹션), **Grok Build (구 Cursor)**(Free $0 범위와 서드파티 모델 Premium 구간 명확화). 앱·카탈로그 버전은 함께 **v3.4.0**입니다.
- **카탈로그 v3.3.0** — **가이드 57종(신규 5 · 갱신 5)**. 2026-12-03~04 스캔에서 무료·오픈소스 에이전트를 5종 더했습니다 — **Rex**(Superlogical이 12-03 대기 명단을 없앤 무료 터미널 · 세션이 서버에 살아 연결이 끊겨도 이어지고 폰에서 진행을 확인·답하기 · 에이전트가 `rex run`·`wait`·`capture`로 터미널을 직접 몰고 계정·추적 없음), **Cindy**(TapTap Apache-2.0 · 10,964★ · PC에서 시작해 폰에서 이어 쓰고 Claude Code→Codex→Pi로 갈아타도 작업을 넘겨받음), **Dulus**(GPL-3.0 터미널 에이전트 · 모델 2~26개를 원탁에 앉혀 논쟁시키고 의장이 종합 · ~1,900 MCP·~69,000 스킬), **Strands harness**(AWS Apache-2.0 완성형 하네스 · 94,000회 벤치마크에서 토큰 28% 절감 · 12-01 Rust 프리뷰), **Vercel AI Gateway**(12-02 Flint 1.1이 무료 · 262K, Claude Code·Codex·Cursor에 바로 연결). 갱신 5건: **코덱스**(CLI 0.173.0 `onFailure: block` 훅·MCP 연결 공유), **AWS Kiro**(기억이 기기·클라이언트를 넘어 따라가고 Claude Code·Codex 기억 가져오기 · 공유 크루는 사람별 권한 없음), **OpenRouter 무료 모델**(12-04 기준 상위 16종 · Flint 1.1·Decider·Toolcall), **OpenCode**(v2.4.4 훅 응답·세션 딥링크), **Google Antigravity**(CLI 1.5.22~23 ACP 포크·`agy usage`). 앱·카탈로그 버전은 함께 **v3.3.0**입니다.
- **카탈로그 v3.2.0** — **가이드 52종(신규 4 · 갱신 3)**. 2026-12-02~03 스캔에서 무료·오픈소스 에이전트 4종을 더했습니다 — **MolmoWeb 2**(Ai2 Apache-2.0 웹 에이전트 4B·9B·27B · 실제 웹에서 RL · 27B가 Online-Mind2Web 75.3%·Odysseys 완전 수행 46.0%로 Claude Opus 4.6을 앞서고 유해 요청 95.5% 거부 · vLLM 서빙과 Chrome 사이드 패널 확장), **Freehand**(마이크로소프트 리서치 MIT 하네스 · 200단어 프롬프트·`bash` 도구 하나·모델이 직접 고치는 문맥 · Codex·Claude Code·Gemini CLI보다 평균 +5.1점·비용 49% 절감), **Resident**(Apache-2.0 아이폰 온디바이스 에이전트 · MLX로 1.7B~27B 모델을 기기에서 · MCP·스킬·기억·캘린더·깃허브 PR·단축어, 계정·서버 없음), **UniEmployee**(MIT 기업용 디지털 직원 플랫폼 · 직원 5층 모델·SKILL.md 규정·StateGraph SOP·HITL 승인·run 단위 재생 · 905★ · Docker Compose). 갱신 3건: **제미나이 태스크**(2026-12-02 190개국·지역으로 무료 확대, 동시 실행 15개), **AWS Kiro**(12-01 Amazon Ergo 프리뷰·Kiro reviewer는 유료 플랜 전용), **Browser Use**(12-02 1.0.11 캡차 이벤트 감지·MCP `browser_exec` 매핑). 앱·카탈로그 버전은 함께 **v3.2.0**입니다.
- **카탈로그 v3.0.0** — **가이드 44종(신규 4 · 갱신 4)**. 2026-11-30~12-01 스캔에서 무료·오픈소스 에이전트 4종을 더했습니다 — **AI:GO 2.0**(래블업의 국산 로컬 데스크톱, 회원가입·로그인 없이 무료 · Apache-2.0 · 코워크 에이전트가 허가 폴더의 파일을 고치고 Python·셸을 MXC OS 샌드박스에서 실행 · 스쿼드·데이터 허브·Continuum Router), **MinGent**(MIT · 윈도 내장 컴파일러로 소스 빌드, 패키지 0개 · WebView2 브라우저·접근성 API로 앱 조작 · llama.cpp 로컬 모델 · 계정·텔레메트리 없음), **Janus**(MIT · 터미널 코딩 에이전트, 요청마다 그날 가장 똑똑한 무료 모델로 전환 · 내가 넣은 무료 키만 사용), **Symphony**(AGPL-3.0 · 티켓을 쓰면 내 PC의 bubblewrap 샌드박스에서 이미 로그인한 OpenCode·OMP·pi가 일하고 답은 댓글로 · 최대 10턴 병렬, DB·클라우드 없음). 갱신 4건: **Cursor → Grok Build**(2026-11-30 개명, 무료 $0 유지 · 12-07부터 `@Build`), **GitHub Copilot Free**(11-30 JetBrains Automation 미리보기·Foundry/Azure OpenAI 모델), **Google Antigravity**(커스텀 에이전트 `agy --agent`는 토큰당 쿼터를 4배 소모 — 제작사가 의도된 동작이라고 답변), **OpenRouter 무료 모델**($10 충전 시 하루 1,000회 · `openrouter/free` 라우터 · 12-01 기준 무료 11종, KT 믿:음 K 3.0 Pro는 유료). 앱·카탈로그 버전은 함께 **v3.0.0**입니다.
- **카탈로그 v2.9.0** — **가이드 40종(신규 7 · 갱신 4)**. 2026-11-29~30 사이에 나온 무료·오픈소스 에이전트 7종을 더했습니다 — **JetBrains Junie Lite**(무료 JetBrains 계정으로 카드 없이 GPT-6 Luna, Junie CLI·JetBrains Air), **Omi CLI**(터미널 코딩 에이전트, 5시간·주간으로 다시 차는 무료 사용량 + 로컬 모델·BYOK는 한도 밖), **Aira**(Apache-2.0 안드로이드 폰 비서, 숨은 백그라운드 화면에서 앱·웹 조작), **QM**(YC Labs MIT 팀용 멀티 에이전트 하네스, 셀프호스트), **AMD GAIA**(MIT, 로컬 추론 기본 PC 에이전트 공장, v0.27 `gaiacpp`), **WebBrain**(GPL-3.0 브라우저 확장 에이전트, 키 없는 내장 모델·로컬 모델), **AgentiLoop Agent!**(무료 맥 네이티브, 27개 제공자 + Apple Intelligence). 갱신 4건: **Google Antigravity**(2026-11-30부로 무료 모델은 Gemini 4 Hydrogen 한 종, 무료 플랜에 CLI `agy`·예약 작업·서브에이전트 포함), **제미나이 태스크**(2026-11-17 한국 포함 무료 개방 · 하루 1회·활성 스케줄 10개), **AWS Kiro**(VS Code 확장·Kiro Web·Crew), **OpenCode**(v2.4.3 Automations 화면). 앱·카탈로그 버전은 함께 **v2.9.0**입니다.
- **카탈로그 v2.8.0** — **가이드 33종(신규 2)**. 일일 글로벌 스캔에서 찾은 브라우저 자동화형 무료·오픈소스 에이전트 2종을 더했습니다 — **KittyBrowser(kb)**(MIT · 터미널 팬에 headless Chrome 화면을 kitty 그래픽 프로토콜 픽셀로 그려 사람과 코딩 에이전트가 같은 화면을 보며 `kb ctl`·MCP로 클릭·스크린샷·콘솔 디버깅)와 **Cloudflare Kitesurf**(Apache-2.0 · Chromium 컨테이너 없이 Workers에서 HTML·CSS·JS·스크린샷을 처리하는 무상태 브라우저 엔진, CDP로 Puppeteer·chrome-devtools-mcp 연결). 앱·카탈로그 버전은 함께 **v2.8.0**입니다.
- **v2.7.0** — **앱·카탈로그 버전 표기 통일**. 헤더 배지(`index.html`)·`/api/health`·`/api/collab`·`package.json`이 v2.5.0에 멈춰 있어 카탈로그(2.7.0)와 어긋나던 표기를 2.7.0으로 맞췄습니다. 동작 변경은 없습니다.
- **카탈로그 v2.7.0** — **가이드 31종(신규 1 · 갱신 1)**. 일일 글로벌 스캔에서 찾은 무료·오픈소스 에이전트 **Loors**(MIT · 내장 llama.cpp로 100% 로컬 GGUF, 시각적 순환 워크플로우 스튜디오 + `loors-cli` 헤드리스 서버, 약 4.4MB 데스크톱)를 더했고, **Browser Use**에 2026-11-27 **browser-use 1.0 + BU 4.0**(CDP 위 파이썬 REPL 직접 실행 · 정확도 최대 +33p · 비용 2.7~5.2배 절감 · 실행 자동 판정 `result.judgement`)을 반영했습니다. 이번에 앱 버전도 **v2.7.0**으로 올려 헤더 배지(`v2.7.0`)·`/api/health`·`package.json`·카탈로그 표기를 하나로 맞췄습니다.
- **카탈로그 v2.6.0** — **가이드 30종(신규 4 · 갱신 2)**. 일일 글로벌 스캔에서 찾은 무료·오픈소스 에이전트 4종(**Nod** · **BrowserOS neo** · **DAIV 3.0** · **Free Claude Code**)을 더했고, OpenCode의 Hy4 Flash 이번 주 전용 무료(하루 10T tokens)와 Devin Desktop의 SWE-2.1·SWE-2.1 Ultrafast 무료(2026-12-08까지, Desktop·CLI)를 반영했습니다. 앱 동작 버전은 v2.5.0 그대로이고 카탈로그만 2.6.0입니다.
- **v2.5.0** — **결정론적 폴백 폐기 + 한도 배분 + 미리보기·리포트 수정**. ① 하드코딩 템플릿으로 협업 턴·리포트·프로젝트 앱을 지어내던 **로컬 결정론적 엔진을 완전히 제거**했습니다. 🤖 협업과 🛠️ 빌드는 이제 **실제 AI 응답으로만** 동작하고, 모든 AI(무료 풀 + BYOK)가 실패하거나 하루 한도가 소진되면 가짜 결과물 대신 **429/503 + "무료 AI 한도 소진·🔑 API 키 추가" 안내**를 보여 줍니다. ② **AI 예산을 나눠** 10턴 협업이 Workers AI 하루 10,000 neurons 를 다 써서 빌드가 막히던 문제를 고쳤습니다 — 협업은 사용자 무료 키를 먼저 쓰고 Workers AI 는 **경량 모델(8B·Gemma)** 로 마지막에, 빌드는 **70B 부터**. ③ **429(분당 제한)** 를 하루 소진으로 영구 차단하지 않고 Retry-After(최대 5초) 쿨다운 뒤 같은 모델을 다시 시도합니다. ④ 협업 프롬프트에 **순수 한국어(중국어·한자·일본어·베트남어 금지)·직전 발언 반복 금지·실제 구현 스펙 중심**을 넣고, 섞여 들어온 응답은 폐기합니다. ⑤ **미리보기 흰 화면** 수정 — sandbox iframe 에 `allow-same-origin` 없이(사이트 토큰 보호) `<head>` 가 없는 문서에도 localStorage shim 을 넣고, 프레임이 렌더 결과(요소 수·스크립트 오류)를 알려 화면에 표시합니다. ⑥ **`07-최종 결과물 리포트.md` 0바이트** 수정 — 정의되지 않은 `report.md` 대신 완성된 마크다운을 산출물에 저장합니다.
- **v2.4.0** — **가이드 26종 + 수동 API 키 버튼**. 일일 글로벌 스캔에서 찾은 무료·오픈소스 에이전트 6종(Prism Agent · Localcode · flashbrowse · go-bot · Dodaios · Agent-first-browse)을 가이드에 더했고, Google Antigravity(11-30부터 무료는 Gemini 4 Hydrogen 한 종)와 OpenCode(v2.4.0 내장 브라우저·`/automation`)를 갱신했습니다. 모바일에서 AI 설정으로 들어가던 작은 점이 보이지 않던 문제를 풀려고 상단에 **🔑 API 키** 버튼을 두었습니다 — 390px에서도 글자가 그대로 보이고, 누르면 AI 설정 모달의 **무료 AI 풀** 입력 영역이 화면 가운데로 오며 잠깐 강조됩니다. 고정 엔진에 **Groq(본인 키)**를 추가했습니다.
- **v2.3.2** — **Gemini 503(수요 급증) 재시도**. 무료 티어 Gemini는 503 *high demand*가 꾸준히 나는데, 풀이 바로 다음 모델로 넘어가면 막상 쓸 수 있는 모델을 놓치는 일이 생겼습니다. 5xx 응답은 350ms 뒤 **같은 모델에 한 번 더** 물어보고, 그래도 안되면 기존처럼 다음 모델·AI로 넘어갑니다.
- **v2.3.1** — **Gemini 모델 최신화**. 새로 만든 Gemini API 키(새 프로젝트)에서는 2.5 세대 모델(`gemini-2.5-flash`·`gemini-2.5-flash-lite`)이 더 이상 열리지 않아(404 *no longer available to new users*) 서버 키가 있어도 Gemini가 실패하던 문제를 고쳤습니다. 풀의 Gemini 모델을 **`gemini-3.5-flash-lite` → `gemini-3.8-flash` → `gemini-flash-latest`** 순으로 바꿨습니다(구글 권장: 새 프로젝트는 3.5 Flash-Lite).
- **v2.3** — **마지막 무료 AI까지 끝까지 순환** + **산출물·파일 한 번에 내려받기**. ① 유료(OpenAI)는 자동 순환에서 완전히 빠지고, 사용자가 직접 고르고 자기 키를 넣었을 때만 씁니다(무료 한도 엄수). ② 모델을 **라운드 로빈**으로 섞어 Workers AI가 4006(무료 소진)으로 막혀도 Groq → Gemini → OpenRouter → Cerebras → Mistral의 모든 모델까지 예산 안에서 도달합니다. ③ 시도 시간을 **프로바이더별로 나눠** 앞쪽 AI가 느려도 뒤쪽 무료 AI가 잘리지 않습니다. ④ 턴 안에서 소진된 프로바이더의 남은 모델은 다시 부르지 않고 그 시간을 다음 AI에 넘깁니다. ⑤ 산출물 탭에 항목별 **⬇ .md**와 **⬇ 전체 ZIP**, 빌드 편집기에 **⬇ 파일**·**⬇ ZIP**을 붙였습니다. ⑥ GitHub `main` 푸시 → Cloudflare Pages **자동 빌드·배포**를 연결했습니다(무료 플랜: 월 500 빌드).
- **v2.2** — **스마트 앱 생성기**. 빌드가 어떤 과제든 "실행 대시보드"만 만들던 문제를 고쳤습니다. 이제 과제 문장의 키워드·의도를 읽어 **실제로 동작하는 웹앱 7종**(포모도로 타이머 · 계산기 · 할 일 트래커 · 플래시카드 퀴즈 · 메모 노트 · 큐레이션 목록 · 실행 대시보드) 중 가장 맞는 것을 만들고, AI가 살아 있을 때도 대시보드가 아니라 과제가 요구한 기능(타이머·계산·추가/삭제·검색·채점·저장)을 구현하도록 프롬프트를 바꿨습니다. 새 과제 모달에 **⚡ 바로 앱 생성** 버튼(10턴 협업 건너뛰고 즉시 빌드)과 협업 속도 **즉시**를 추가했고, 제목과 목표가 붙어 나오던 버그를 없애 `<h1>`·`<title>` 에는 과제 제목만 나옵니다.
- **v2.1** — **☀️ 라이트 / 🌙 다크 모드 전환**. 헤더와 🎨 스튜디오 상단 바의 토글로 바꾸고 `localStorage`(`acs.theme.v1`)에 기억해 새로고침·재방문에도 유지합니다. 기본은 기존 다크 모드이고, 첫 페인트 전 `<head>` 인라인 스크립트로 저장된 테마를 적용해 깜빡임이 없습니다. 모바일 브라우저 상단 바 색(`theme-color`)도 함께 바뀝니다.
- **v2.0** — 무료 AI를 최대한 모아 두고 **당일 할당량이 소진되면 다음 무료 AI가 그 턴을 이어받는 자동 로테이션**과, 계획만 짜는 데서 끝나지 않고 **실제 파일 생성 → 코드 편집·미리보기 → ZIP/GitHub Pages/Cloudflare Pages 배포**까지 실행하는 파이프라인을 추가했습니다.
- 협업 모드는 각 턴의 발언·분석·검증·산출물과 최종 리포트를 **실제 AI 응답**으로만 생성합니다(`/api/collab` — Workers AI + Groq·Gemini·OpenRouter·Cerebras·Mistral 무료 키 + 로컬 Ollama). **v2.5.0 에서 결정론적 폴백 엔진을 없앴으므로**, 모든 AI 가 실패하면 턴을 지어내지 않고 실패 안내를 남깁니다. 발언마다 실제 응답한 AI 배지가 붙습니다.
- 4컷만화·카드뉴스 모드는 Cloudflare Pages Functions(`/api/*`)와 Workers AI를 씁니다. AI가 없거나 실패해도 폴백(시각 사전 프롬프트 · Pollinations · Canvas 아트)으로 끝까지 동작합니다.

## ✨ AI 콘텐츠 스튜디오 (v4.0.0)

첫 화면에서 세 단계로 끝납니다.

1. **AI 선택 · 로그인/키 연동** — 실행 엔진(Workers AI·Groq·Gemini·OpenRouter·Cerebras·Mistral·OpenAI BYOK)과 자동 무료 AI 풀. 카드마다 `실행 가능`·`내 키 연결됨`·`키 필요` 배지와 **[API 키 연결] / [이 AI로 추천받기]** 버튼. 로그인(구글·네이버·카카오·게스트)하면 키·선호·제작 이력이 계정 KV에 저장됩니다.
2. **AI 콘텐츠 추천** — 주제·키워드(비우면 오늘 날짜 기준 계절 키워드)와 포맷(전체·블로그·카드뉴스·쇼츠·SNS·미니 웹앱), 톤을 고르고 추천을 받으면 실제 AI가 만든 기획 카드 4~6개(제목·요약·포맷·타깃·차별화·추천 엔진)가 나옵니다.
3. **선택 → 제작 → 결과물 뷰어** — 카드를 누르면 즉시 제작. 실패하면 다음 무료 AI로 자동 전환하고 실제 사용한 제공자·모델을 표시합니다. 블로그는 구조화 렌더링+`.md`, 카드뉴스는 슬라이드 미리보기+`/api/generate-image` 이미지 생성, 쇼츠는 컷 표, SNS는 본문·해시태그, 미니 웹앱은 `/api/generate-project`로 실제 코드 생성 후 라이브 iframe·ZIP.

API: `POST /api/recommend` · `POST /api/produce` · `GET/POST/DELETE /api/archive` · `GET/POST/DELETE /api/keys` · `GET/POST /api/prefs`. 키는 요청에만 쓰거나 KV에 AES-GCM으로 암호화해 저장하고 평문을 응답·로그에 남기지 않습니다.

## 🤖 에이전트 협업 — 실제 AI 응답

과제를 넣으면 10턴(브리핑 → 과제 분해 → 심층 검증 → 중간 조율 → 수정 실행안 → 품질 게이트 → 산출물 → 실행 체크리스트 → 최종 검증 → 최종 종합)을 실제 AI가 이어갑니다. 담당 에이전트(피클 Lead · 제미나이 태스크 실행 · 코덱스 검증 · 투입 에이전트)마다 인격과 역할을 프롬프트에 넣어, 같은 과제라도 발언의 관점이 다릅니다.

- **입력 문맥** — 과제 제목·목표·배경/제약·대상·기간, 현재 턴 단계명·담당 에이전트·부여된 역할, 이전 발언 요약, 사용자의 중간 개입 지시, 팀 구성(고정 3인 + 투입 에이전트), 참고 실행 단계·지표·리스크.
- **출력** — 문단 2~3개 + 항목 2~4개 + 판단 콜아웃. 산출물이 있는 턴(과제 분해·수정 실행안·실행 브리프·첫 3일)은 Markdown 산출물을 함께 만들고, 마지막 턴은 실행 로드맵·리스크·체크리스트·품질 게이트·다음 단계를 AI가 다시 종합합니다. 결과는 `.md`/`.html` 내보내기에 그대로 들어갑니다.
- **엔진** — `/api/collab` → **무료 AI 풀 자동 로테이션**: Workers AI → Groq → Gemini → OpenRouter `:free` → Cerebras → Mistral → 로컬 Ollama → 로컬 엔진. **유료(OpenAI)는 자동 순환에서 제외**하고, 모델은 **라운드 로빈**(각 AI의 1번 모델부터)으로 섞어 마지막 무료 AI까지 도달합니다. 모델이 형식을 깨면 같은 모델에 한 번 더 요청하고, 그래도 안 되면 다음 AI로 넘깁니다.
- **BYOK(선택)** — 헤더 AI 버튼의 **무료 AI 풀**에서 프로바이더별 키를 넣으면 그 AI들이 풀에 합류합니다. 키는 `localStorage`(`acs.ai.v2`)에만 저장되고 서버에 저장하지 않습니다. 고정 엔진(한 AI로만 호출)도 그대로 지원합니다(`acs.ai.v1`).
- **투명한 폴백** — AI 호출이 실패·오프라인·할당량 초과면 기존 결정론적 엔진으로 그 턴을 만들고, 발언마다 `AI` / `로컬` 배지, 헤더에는 `AI 실시간` / `로컬 폴백` / `로컬 엔진` 상태를 표시합니다. 10턴과 리포트는 어떤 경우에도 끝까지 생성됩니다.

## 🧠 무료 AI 풀 — 당일 한도 소진 시 자동 전환

헤더의 **AI** 버튼을 열면 풀 전체가 한 화면에 나옵니다. 각 AI의 무료 범위, 현재 상태(연결됨 / 키 필요 / 오늘 한도 소진 / 확인 실패), 이 브라우저에서 이 AI로 만든 턴 수를 볼 수 있습니다.

| 순서 | AI | 무료 범위 | 키 | 한도 단위 |
|---|---|---|---|---|
| 1 | **Cloudflare Workers AI** | 10,000 neurons/일 | 불필요(서버 바인딩) | 프로바이더 |
| 2 | **Groq** | 1,000 req/일 | BYOK | 모델 |
| 3 | **Google Gemini** | 무료 티어(분당·일일) | BYOK | 모델 |
| 4 | **OpenRouter `:free`** | 무료 50 req/일 | BYOK | 모델 |
| 5 | **Cerebras** | 1M tokens/일 | BYOK | 모델 |
| 6 | **Mistral** | 무료 실험 티어 | BYOK | 모델 |
| — | **OpenAI** (자동 순환 제외 · 유료) | 유료(BYOK) | BYOK(직접 고를 때만) | 모델 |
| 7 | **로컬 Ollama** | 내 PC · 무제한 | 불필요 | 프로바이더 |
| 8 | **로컬 결정론적 엔진** | 항상 · 무료 | 불필요 | — |

- **소진 감지** — `429`, Workers AI `4006`/`5016`, `quota`, `rate limit`, `insufficient_quota` 같은 응답을 받으면 그 프로바이더(모델 단위 한도면 그 모델)를 **오늘 날짜로 `localStorage`에 표시**하고, **같은 턴을 다음 AI가 즉시 이어서** 만듭니다. 턴이 끊기지 않습니다.
- **유료는 자동에서 제외 (v2.3)** — `AI_POOL`의 `paid: true`(OpenAI)는 `buildAttempts`가 **자동·폴백 순환에서 완전히 빼고**, 사용자가 AI 설정에서 그 엔진을 직접 고르고 자기 키를 넣은 경우(`prefer` + 사용자 키)에만 호출합니다. 서버 환경변수에 유료 키가 있어도 자동 순환에는 쓰지 않습니다.
- **마지막 무료 AI까지 (v2.3)** — 시도 목록을 **라운드 로빈**으로 만들어(각 프로바이더의 첫 모델 → 두 번째 모델 …) Workers AI가 4006으로 막혀도 Groq·Gemini·OpenRouter·Cerebras·Mistral의 모든 모델까지 도달합니다. `runPool`은 남은 무료 프로바이더 수만큼 시간을 떼어 두고(`allocateTimeout`) 한 번의 시도 시간을 정하며, 이미 소진된 프로바이더의 남은 모델은 건너뛰어 그 시간을 다음 AI에 넘깁니다.
- **브라우저 쪽 판단** — Workers AI 하나만 소진돼도 전체를 로컬로 돌리지 않습니다. `freeProvidersLeft()`가 **오늘 아직 쓸 수 있는 무료 AI(서버 키·내 키 포함)**를 세고, 하나도 없을 때만 네트워크 왕복 없이 로컬로 갑니다. 모든 AI가 소진되면 헤더 배지가 `무료 AI 소진`으로 바뀝니다.
- **예산** — 협업 턴 30초(시도당 14초/리포트 16초), 프로젝트 생성 50초(시도당 20초). 브라우저 요청 타임아웃 38초는 서버 예산보다 길게 두어, 풀을 다 돌린 뒤의 `exhausted` 목록을 브라우저가 반드시 받습니다.
- **요청에 실어 보내는 것** — `keys`(프로바이더별 BYOK 키), `skip`(오늘 소진된 AI), `prefer`(고정 엔진). 서버는 `exhausted`를 돌려주고 브라우저가 오늘 소진으로 기록합니다.
- **표시** — 발언 배지에 실제 응답한 AI(`Workers AI` · `Groq` · `Gemini` · `OpenRouter` · `Ollama` · `로컬`), 툴팁에 모델명·응답 시간. 별도 **오늘 소진 초기화** 버튼으로 표시를 지울 수 있습니다.
- **전체 연결 테스트** — 풀의 각 AI에 아주 작은 요청을 보내 실제 연결을 확인합니다(Workers AI·BYOK는 `/api/ai-pool`, Ollama는 `localhost:11434/api/tags`).
- **Ollama 설정** — `OLLAMA_ORIGINS=https://agent-collab-studio.pages.dev ollama serve` 로 띄우면 브라우저가 직접 호출합니다. https 페이지에서 브라우저가 localhost를 막는 경우가 있으면 협업 턴은 서버 풀을, 프로젝트 생성은 서버 폴백을 씁니다.

## 🛠️ 빌드 · 배포 — 계획이 아니라 실제 파일

협업 화면 오른쪽 **🛠️ 빌드** 탭 또는 최종 리포트의 **실제 프로젝트 생성 & 배포** 버튼으로 엽니다.

1. **프로젝트 생성** — `/api/generate-project` 가 과제·최종 리포트를 무료 AI 풀에 보내 `index.html` · `style.css` · `app.js` · `README.md` 를 실제 동작 코드로 만듭니다. AI가 없거나 형식이 깨져도 **과제 맞춤형 스마트 로컬 생성기**가 같은 파일 세트를 만듭니다(v2.2).
   - **v2.2 — 결과물은 앱이다.** 과제 문장의 키워드·의도를 읽어 7가지 아키타입 중 맞는 것을 고릅니다: `pomodoro`(25/5/15 타이머 + 할 일) · `calculator`(실시간 계산·분해표·기록) · `todo`(우선순위·필터·진행률) · `quiz`(뒤집는 카드·점수·연속 정답) · `notes`(목록+편집기·검색·태그·.md) · `directory`(검색·분류·D-day·북마크·상세) · `dashboard`(계획·점검 과제 전용).
   - 모든 결과물은 4파일·외부 CDN 0개·`localStorage` 저장·다크/라이트 테마·390px 가로 스크롤 0을 지킵니다. 두 단계(markup → logic)로 나눠 만들 때는 markup 단계의 실제 id 목록을 logic 단계 프롬프트에 그대로 넘겨 DOM 계약이 깨지지 않게 했습니다.
2. **파일 · 편집 · 미리보기** — 파일 트리에서 파일을 고르고 코드를 직접 고친 뒤 **적용**하면, 샌드박스 `<iframe srcdoc>` 미리보기에서 CSS/JS가 인라인으로 합쳐져 **즉시 실행**됩니다. 편집한 파일은 ZIP과 배포에 그대로 반영됩니다.
3. **다운로드** — 파일 트리 위 **⬇ 파일**(지금 열린 파일 하나, 이름·확장자 그대로)과 **⬇ ZIP**(프로젝트 전체)이 있고, 배포 탭에도 ZIP 다운로드가 있습니다. ZIP은 외부 CDN 없이 브라우저에서 직접 만드는 store 방식(CRC32·UTF-8 파일명)입니다. **산출물 탭**은 항목마다 **⬇ .md**, 상단 **⬇ 전체 ZIP**(산출물 .md 묶음), 최종 리포트는 **.md 다운로드 / .html 보고서**로 받습니다.
4. **GitHub 업로드 + Pages 배포** — 브라우저가 GitHub REST API를 직접 호출합니다: 저장소 생성(`POST /user/repos`, 있으면 재사용) → 모든 파일 커밋(`PUT /contents/{path}`, 기존 파일은 sha로 갱신) → **GitHub Pages 활성화**(`POST /pages`) → `https://{계정}.github.io/{저장소}/` 라이브 URL 표시. 토큰(`repo` 권한)은 이 브라우저(`localStorage`)에만 저장됩니다.
5. **Cloudflare Pages 직접 배포** — `/api/deploy-cf` 프록시가 Direct Upload 6단계(토큰 확인 → 프로젝트 확보 → 업로드 JWT → 자산 업로드 → 해시 등록 → 배포 생성)를 실행하고 `https://{프로젝트}.pages.dev` 를 돌려줍니다. 자산 키는 wrangler와 같은 **`blake3(base64(내용)+확장자)` 32자 해시**(순수 JS BLAKE3 구현)이고, API 토큰은 요청에만 쓰고 저장하지 않습니다.

## 🎨 4컷만화 · 카드뉴스 (통합 스튜디오)

기사 하나를 넣으면 **기사 본문 사진을 정확히 골라** 4컷만화와 카드뉴스(4·6·8·10장)로 만듭니다. 이미지가 부족한 컷·카드는 **기사 본문을 읽어 만든 영문 장면 프롬프트**로 AI 이미지를 생성합니다.

| 단계 | 하는 일 |
|---|---|
| **1. 미러링 허브** | 기사 주소 입력 · 예시 기사 3종 · 분류별 피드(분류당 20건) · 파트너스 고수익 목록. 본문을 직접 붙여넣어도 됩니다. |
| **2. 4컷 만화** | 기사 본문 이미지를 컷에 배치(순서대로/개별 선택)하고 모자란 컷은 AI 이미지로. 실사·지브리풍·웹툰·이슈툰 4가지 화풍, 2×2·세로 1×4 합본, 컷별 해요체 문구, 합본/컷 PNG 저장. |
| **3. 카드뉴스** | 4·6·8·10장, 분할형/전면형, 7가지 테마·비율. **표지부터 마지막 장까지** 기사 본문 이미지와 본문 기반 AI 이미지를 고르게 배치합니다. 카드별 문구 편집·ZIP 저장. |
| **4. 채널** | 6개 채널(쓰레드·X·인스타·유튜브·틱톡·네이버) 문구·해시태그·첫 댓글 링크 패키지, 계정 자동입력, 9:16 슬라이드 영상. |

### 이미지가 좋아진 방식

1. **기사 본문 이미지 정제 추출** (`functions/api/_lib.js`의 `extractArticleImages`) — 본문 영역(`articleBody`·`bo_v_atc`·`article-body` 등)만 보고, 사이드바 추천기사·관련기사 썸네일·광고 배너·기자 프로필·1px 추적 픽셀은 걸러냅니다. 지연 로딩(`data-src`) 사진도 포함하고, 같은 사진의 CDN 중복은 하나로 묶습니다. 브라우저 캔버스에서 CORS 없이 그리도록 `/api/proxy-image`가 base64로 중계합니다.
2. **기사 본문 기반 영문 프롬프트** (`/api/build-prompts`) — 기사 제목·본문을 Workers AI(`@cf/meta/llama-3.2-3b-instruct`, 실패 시 다른 무료 텍스트 모델 → 시각 사전 폴백)로 보내 컷·카드마다 다른 **영문 장면 프롬프트**를 만듭니다. 한글이 섞이면 기사 기준 장면으로 되돌리고, 글자를 그리라는 표현은 걸러냅니다. 결과는 7일 캐시합니다.
3. **이미지 생성** (`/api/generate-image`) — Workers AI `flux-1-schnell` → 무료 Pollinations 순서로 시도하고, 모두 실패하면 스타일별 Canvas 아트로 대체합니다. 이미지에는 글자가 들어가지 않습니다.
4. **카드뉴스 전 카드 배치** — 기사 이미지를 카드 순서대로 먼저 배분하고, 남는 카드만 본문 기반 AI 이미지로 채워 표지에만 몰리지 않게 합니다.

## 에이전트

| 에이전트 | 역할 | 하는 일 |
|---|---|---|
| **피클** | Lead · 총괄 | 목표·제약·성공 기준을 세우고, 두 에이전트의 결과를 조율해 최종 결과물을 도출 |
| **제미나이 태스크** | Sub · 실행 | 5단계 실행 계획, 우선순위, 일정, 체크리스트, 필요 리소스 |
| **코덱스** | Sub · 검증 | 논리적 허점, 리스크 요인, 대안 시나리오, 품질 검증 기준 |
| **+ 투입 에이전트** | Sub · 부여된 역할 | 가이드 83개 중 79개(Google Jules, Google Antigravity, GitHub Copilot Free, Grok Build (구 Cursor), AWS Kiro, OpenCode + Browse, Devin Desktop, Warp Free, JetBrains Junie Lite, Omi CLI, Linger, Replit Amuse, Aira, QM, AMD GAIA, AgentiLoop Agent!, Perplexity Comet, ego(lite), Browser Use, Karpo-browser, WebBrain, Ollama, OpenRouter 무료 모델, Prism Agent, Localcode, flashbrowse, go-bot, Dodaios, Agent-first-browse, Nod, BrowserOS neo, DAIV 3.0, Free Claude Code (FCC), Loors, KittyBrowser (kb), Cloudflare Kitesurf, AI:GO 2.0, MinGent, Janus, Symphony, Octop, Cubebot, Seira, DR Tulu 2, MolmoWeb 2, Freehand, Resident, UniEmployee, Rex, Cindy, Dulus, Strands harness, Vercel AI Gateway, Orca, OpenWorker, SoduWork, Otari, Qwen Code + Qwen4, OpenClaw, OpenHands, CCode, TradingAgents, Openpals, OpenBorg, Hotline, Vesper, Meta Muse, Freebuff Buffy, Hermes Agent, Domyn Agents, Lumo Code, MiniMax Code, Cloudflare security-audit)를 골라 `코드 구현/PR`·`IDE/CLI 실행`·`브라우저 검증`·`로컬 추론/초안`·`리서치/비교`·`스펙 설계`·`문서/정리`·`테스트/QA` 또는 직접 입력한 역할을 맡깁니다 |

## 기능

- **과제 입력** — 제목·목표·배경/제약을 직접 씁니다. 화면에 늘 붙어 있던 추천 과제 카드는 걷어내고 입력창 중심으로 정리했습니다.
- **무료 에이전트 가이드** — 상단 버튼으로 열리는 드로어에서 에이전트 4가지 유형(개인비서 16 · 코딩 30 · 브라우저 11 · 로컬·멀티 27) 84개 도구를 비교 카드로 봅니다. 카드마다 무료 여부 배지, 무료 제공 범위·제한, 한 줄 특징이 있고, 공식 출처 링크가 있는 카드에는 ‘공식 출처 ↗’가 붙습니다. 종료·전환이 확정된 도구(Google Jules)는 카드에 **읽기 전용 · 2026-12-31 종료 예정** 상태 띠와 붉은 테두리로 표시되고, 요약 줄에 ‘종료·전환 예정’ 개수가 따로 잡힙니다. ‘이 도구 활용해 과제 만들기’는 그 도구에 맞는 과제를 채운 새 과제 창을, **‘+ 팀에 투입’**은 지금 팀(또는 다음 과제)에 그 도구를 합류시킵니다. 드로어 상단의 **현재 팀** 줄에서 역할을 바로 바꾸거나 뺄 수 있고, 유형별 필터(전체/개인비서/코딩/브라우저/로컬·멀티)를 지원합니다.
- **팀 투입 · 역할 부여** — 진입 경로 두 가지. ① **새 과제 창**의 ‘참여 에이전트 · 역할’에서 기본 3인은 고정으로 두고 72개 도구를 체크박스로 더한 뒤 에이전트별 역할을 드롭다운(또는 직접 입력)으로 지정합니다. ② **가이드 드로어**의 카드 버튼으로 실행 중인 과제에도 바로 합류. 투입된 에이전트는 왼쪽 ‘참여 에이전트’ 목록에 이름·무료 배지·부여된 역할로 표시됩니다.
- **투입 에이전트의 실제 협업** — 역할마다 발언 단계가 달라 자기 단계에서 턴을 가집니다(코드 → 과제 분해·수정 실행안, 브라우저 → 심층 검증·품질 게이트, 로컬 → 과제 분해·산출물, 리서치 → 검증·품질 게이트, 스펙 → 분해·품질 게이트, IDE → 수정 실행안·실행 체크리스트, 문서 → 산출물·체크리스트, QA → 검증·최종 검증). 태스크 보드 카드·기여도 지표·산출물·최종 리포트의 ‘참여 에이전트별 역할·산출물’ 표에도 함께 들어갑니다. 늦게 합류해 자기 단계를 놓친 에이전트는 마지막 검증 단계에서 한 번 짚고 마무리합니다.
- **과제 맞춤 협업 엔진** — 10턴: 브리핑 → 과제 분해 → 심층 검증 → 중간 조율 → 수정 실행안 → 품질 게이트 → 산출물 → 실행 체크리스트 → 최종 검증 → 최종 종합
- **수동 API 키 등록** — 상단 **🔑 API 키** 버튼(모바일에서도 글자 노출)이 AI 설정 모달을 바로 열고 **무료 AI 풀** 입력 영역을 화면 가운데로 끌어와 잠깐 강조합니다. 풀 키 저장·전체 연결 테스트·오늘 소진 초기화를 한 화면에서 합니다.
- **AI 실시간 / 로컬 폴백** — 헤더 AI 버튼이나 🔑 API 키 버튼에서 Workers AI(기본)·Groq·OpenAI·Gemini·OpenRouter를 고르고 연결을 확인합니다. 발언마다 `AI`/`로컬` 배지, 응답 중 로딩 표시, 실패해도 멈추지 않는 폴백
- **실시간 제어** — 자동 진행/일시정지, 다음 턴 실행, 속도 1x·2x·4x (진행 중 중복 실행 방지)
- **중간 개입** — 협업 중 지시를 넣으면 다음 턴에 인용과 함께 즉시 반영(범위 축소, 기간 연장, 비용 조건, 대상 변경 등 해석)
- **태스크 보드** — 대기 → 진행 중 → 검토 → 완료 자동 갱신, 진행률, 에이전트 기여도
- **산출물** — 실행 단계 초안, 체크리스트, 실행 브리프, 첫 3일 실행표, 최종 리포트 + 투입 에이전트별 산출물(PR 계획, 화면 검증 시나리오, 비교표, 스펙 문서, 회귀 체크 등)
- **최종 결과물** — 과제 요약 · 실행 로드맵 · 리스크 및 대응책 · 바로 실행할 체크리스트 · 품질 검증 기준, **Markdown 복사 / `.md` / `.html` 보고서** 내보내기
- **히스토리** — localStorage에 실행 기록 저장, 목록에서 다시 열기·삭제
- **반응형** — 1440px 데스크톱과 390px 모바일 모두 가로 오버플로 0

## 동작 방식

1. **분석** — 문장을 토큰화해 조사(을/를, 이/가 …)를 떼고 가중치(제목 3 · 목표 2 · 제약 1.4)로 핵심어를 뽑습니다. 도메인 10종(개발·콘텐츠·마케팅·기획·학습·커리어·재무·건강·여행·행사) 사전과 의도 9종(구축·개선·조사·확산·집필·학습·커리어·비교·계획)을 점수화해 고르고, 기간/예산/인원/도구/대상/금지 조건을 정규식으로 추출합니다.
2. **계획** — 선택된 도메인 지식 팩(5단계·리스크·체크리스트·지표·리소스·리서치·품질 기준)에 추출값을 채워 과제별 단계·일정·시간 상자를 만듭니다. 기간이 짧으면 범위를 자르는 A안, 길면 B안을 기본값으로 잡습니다.
3. **AI 발언** — 분석 결과와 팀 구성을 `/api/collab`으로 보내 그 턴 담당 에이전트의 발언·산출물을 실제 AI로 만듭니다. 실패하면 아래 로컬 규칙 엔진이 같은 턴을 즉시 대신 만듭니다.
4. **검증·종합** — AI의 리스크 지적과 대안을 반영해 결과물 리포트를 Markdown/HTML로 생성합니다. 저장은 `localStorage`(`acs.session.v1`, `acs.history.v1`, `acs.ai.v1`)에만 이뤄집니다.
5. **팀** — 고정 3인에 더해 투입된 에이전트가 자기 역할의 단계에서 발언하고, 태스크 카드와 산출물을 하나씩 맡습니다. 발언·완료 태스크 수가 기여도 지표와 최종 리포트 표에 그대로 반영됩니다.

로컬 규칙 엔진(도메인 지식 팩 · 과제별 단계·리스크·체크리스트)은 AI가 없을 때의 폴백이자, AI 프롬프트에 넣는 참고 계획입니다. 협업 화면은 이 엔진만으로도 10턴·태스크 보드·리포트를 끝까지 만들 수 있습니다.

가이드의 무료 범위·제한 정보와 에이전트 카탈로그는 2026년 12월 기준으로 `agents-catalog.json`에 두었고, 실제 정책은 각 서비스에서 바뀔 수 있습니다.

## 에이전트 카탈로그 (`agents-catalog.json`)

가이드 83개 항목과 팀 투입 역할 11종의 **원본**입니다. 새 에이전트를 추가할 때는 `tools` 배열에 항목(`name`·`cat`·`free`·`badge`·`scope`·`one`·`mission`·`role`·`injectable`·`initial`·`color`·`limit`)을 넣고 `role`에 역할 id를 지정하면 됩니다(`injectable: false`면 가이드에만 보이고 팀에는 들어가지 않습니다). 서비스 종료·전환이 확정된 도구는 `status: { tone, label, note }`를 넣으면 카드에 상태 띠와 붉은 테두리가 붙고 요약줄의 ‘종료·전환 예정’ 개수에 잡힙니다(현재 Google Jules).

`agents-catalog.js`는 JSON을 그대로 옮긴 실행용 사본입니다(파일 하나로 열어도 동작하도록).

```bash
node scripts/catalog.mjs          # JSON → agents-catalog.js 생성
node scripts/catalog.mjs --check  # 둘이 어긋나면 exit 1
```

## 파일

```
index.html        화면 구조 (모드 탭 + 두 모드의 마크업)
app.css           디자인 시스템 · 반응형 · 모드 바
app.js            분석 엔진 · 협업 턴 생성 · 무료 AI 풀 · 리포트 · 팀 투입 · 저장 (협업 모드)
build.js          🛠️ 빌드·배포 패널 — 파일 트리·편집·미리보기·ZIP·GitHub Pages·Cloudflare Pages
mode.js           🤖/🎨 모드 전환, 스튜디오 모듈 지연 로드
agents-catalog.json  에이전트·역할 원본 데이터 (일일 스캔으로 갱신)
agents-catalog.js    위 JSON의 실행용 사본 (자동 생성)
studio/           🎨 4컷만화 · 카드뉴스 스튜디오 (ES 모듈)
  app.js            화면 컨트롤러 (미러링·4컷·카드뉴스·채널)
  plan.js           기사 분석 · 4컷/카드 스토리보드 · 채널 문구
  canvas.js         컷 렌더러(Canvas) · 이미지 로더
  cards.js          카드뉴스 렌더러
  video.js          9:16 슬라이드 영상
  style.css         원본 스타일 (참고용)
  style-scoped.css  #studioRoot 아래로 가둔 배포용 스타일 (자동 생성)
functions/api/    Cloudflare Pages Functions — collab·generate-project·deploy-cf·ai-pool·mirror·feed·build-prompts 등
  collab.js         🤖 협업 턴·최종 리포트 실제 AI 응답 (무료 AI 풀 로테이션 · 로컬 폴백 신호)
  _collab.js        위 함수의 프롬프트·응답 정규화 (Node 테스트와 공유)
  _aiPool.js        무료 AI 풀 정의 · 키 수집 · 시도 순서 · 소진 감지 · 로테이션 엔진
  generate-project.js  협업 과제·리포트 → 실제 프로젝트 파일 세트 (AI → 로컬 폴백)
  _project.js       파일 경로 안전성 · AI 파일 정규화 · 폴백 프로젝트 생성기 · 프롬프트
  deploy-cf.js      Cloudflare Pages Direct Upload 프록시 (토큰 미저장)
  _blake3.js        Pages 자산 키용 순수 JS BLAKE3
  ai-pool.js        풀 현황 GET · 프로바이더별 연결 테스트 POST
wrangler.toml     Pages 설정 · Workers AI 바인딩(AI)
scripts/catalog.mjs  JSON → JS 사본 생성·검사
scripts/scope-css.mjs studio/style.css → style-scoped.css (전역 선택자 격리)
scripts/build.mjs    dist/ 생성 (배포용 파일만 복사)
package.json         npm run build / npm run check
```

## 로컬 실행

```bash
python3 -m http.server 8000      # 또는 아무 정적 서버
# http://localhost:8000
```

## 테스트

`.local-tests/agent-collab-studio/`에 있습니다(저장소에는 포함하지 않음).

```bash
node .local-tests/agent-collab-studio/test.js            # jsdom: 협업 엔진·가이드·팀 투입·모드 탭·Functions 구성 (424개)
node .local-tests/agent-collab-studio/functions.test.mjs  # 본문 이미지 정제 추출·영문 프롬프트·무관 장면 교체·이미지 폴백 (32개)
node .local-tests/agent-collab-studio/collab.test.mjs     # AI 협업 API: 프롬프트·응답 정규화·Workers AI·모델 폴백·BYOK·할당량 안내·키 인증 실패 안내 (98개)
node .local-tests/agent-collab-studio/ai.test.js          # jsdom: AI 응답 배선·산출물·리포트·폴백·XSS (64개)
node .local-tests/agent-collab-studio/pool.test.mjs       # BLAKE3 벡터·무료 AI 풀 로테이션·라운드 로빈·예산 배분·유료 제외·마지막 무료 AI까지 시도·/api/collab · /api/generate-project · /api/deploy-cf (167개)
node .local-tests/agent-collab-studio/ui.test.js          # headless: 협업 화면 조작·다운로드·오버플로·콘솔 에러·모드 전환 (138개)
node .local-tests/agent-collab-studio/ui-ai.test.js       # headless: AI 실시간 10턴·산출물·리포트·BYOK·390px·폴백 (38개)
node .local-tests/agent-collab-studio/ui-studio.test.js   # headless: 미러링→4컷→카드뉴스 전 카드 이미지→390px (25개)
node .local-tests/agent-collab-studio/ui-build.test.js    # headless: AI 풀·소진 전환·파일 생성·편집·미리보기·ZIP·GitHub Pages·Cloudflare·390px (60개)
node .local-tests/agent-collab-studio/ui-theme.test.js    # headless: 다크/라이트 토글 동기화·FOUC·390px (71개)
node .local-tests/agent-collab-studio/v22-ui.test.js      # headless: ⚡ 바로 앱 생성 · 즉시 협업 속도 · 제목/목표 분리 (19개)
node .local-tests/agent-collab-studio/v22-apps.test.js    # headless: 폴백 생성 앱 7종 실제 조작(타이머·할일·계산·퀴즈·노트·목록·대시보드)·390px·콘솔 오류 (46개)
node .local-tests/agent-collab-studio/v23.test.js         # headless: 유료 제외·Workers AI 소진 뒤에도 AI 계속·모두 소진 시 로컬·산출물 .md/ ZIP·빌드 파일 다운로드 (29개)
node --test tests/archetypes.test.mjs                     # 저장소 단위 테스트: 아키타입 분류·생성기 구조·제목/목표 버그·프롬프트·API (13개)
```

Playwright 테스트는 이 환경의 Chromium 라이브러리 경로가 필요합니다: `LD_LIBRARY_PATH=/workspace/tmp-acs/libs node ...`

## 배포

**자동 (기본)** — Cloudflare Pages 프로젝트 `agent-collab-studio`는 GitHub `hijun67/agent-collab-studio`의 `main`과 연결되어 있어, **`main`에 푸시하면 자동으로 빌드·배포**됩니다(무료 플랜: 월 500회 빌드, 빌드 명령 `npm run build`, 출력 `dist`). 빌드가 실패하면 새 버전은 올라가지 않고 **직전 정상 배포가 계속 서비스**됩니다.

```bash
git push origin main      # 자동 빌드·배포 트리거
```

**수동 (필요할 때)** — Direct Upload로도 올릴 수 있습니다.

```bash
npm run build
npx wrangler pages deploy dist --project-name agent-collab-studio --branch main
```

Cloudflare Pages 프로젝트 `agent-collab-studio`에 정적 자산과 `functions/`를 함께 업로드합니다. Workers AI 바인딩(`AI`)은 `wrangler.toml`의 `[ai]`로 선언하며, 대시보드 **Settings → Functions → AI bindings**에도 `AI`가 있어야 `/api/build-prompts`·`/api/generate-image`가 Workers AI를 씁니다(없으면 폴백).

## 🔐 로그인 · KV 작업 보관함

`functions/api/auth/*` 가 회원 세션과 프로필을 다룹니다. 세션 쿠키는 `ns_session`(7일, HMAC 서명), CSRF state 는 `ns_oauth_state`(10분)입니다.

**KV 바인딩** — 프로필은 `USER:<provider>:<id>` 키로 KV 에 저장하고, `/api/mirror`·`/api/feed`·`/api/build-prompts` 도 같은 KV 를 캐시로 씁니다. 바인딩 이름은 `ARCHIVE`(네임스페이스 `agent-collab-studio-kv`)이고 **`wrangler.toml` 에 `[[kv_namespaces]]`·`[[env.preview.kv_namespaces]]` 로 선언돼 있어야 합니다.** 선언이 없으면 `wrangler pages deploy` 가 대시보드에 걸어 둔 KV 바인딩을 지우고 올라가 `/api/auth/me` 가 `storage:"none"` 이 됩니다(2026-11-29 실측).

**Pages 변수·비밀** (Production·Preview 둘 다)

| 이름 | 용도 |
| --- | --- |
| `SESSION_SECRET` | 세션 서명 키(32바이트 hex). 없으면 게스트 세션을 만들지 못해 localStorage 로 폴백 |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | 구글 로그인 |
| `NAVER_CLIENT_ID` / `NAVER_CLIENT_SECRET` | 네이버 로그인 |
| `KAKAO_CLIENT_ID` / `KAKAO_CLIENT_SECRET` | 카카오 로그인(REST API 키 + 클라이언트 시크릿) |
| `NAVER_REDIRECT_URI` / `KAKAO_REDIRECT_URI` | (선택) 콜백 주소를 요청 origin 대신 고정값으로 |

**등록된 OAuth 앱과 콜백**

- 네이버: 개발자센터 `Agent Collab Studio`(개발 중 — 등록한 네이버 계정만 로그인 가능), 콜백 `https://agent-collab-studio.pages.dev/api/auth/callback/naver`
- 카카오: 디벨로퍼스 `뉴스픽 스튜디오`(앱 ID 1663416)의 REST API 키를 함께 쓰며, 리다이렉트 URI 에 `…/api/auth/callback/kakao` 를 추가 등록했습니다.
- 구글: **남은 일** — `moneycube-cones` 프로젝트의 OAuth 클라이언트에 `https://agent-collab-studio.pages.dev/api/auth/callback/google` 를 추가한 뒤 `GOOGLE_CLIENT_ID/SECRET` 를 넣으면 버튼이 살아납니다. (키가 없어도 앱은 `/?login=oauth_pending` 안내 + 게스트로 정상 동작)

**확인**

```bash
curl -s https://agent-collab-studio.pages.dev/api/health | grep -o '"kv":[a-z]*'   # kv:true
curl -s https://agent-collab-studio.pages.dev/api/auth/me                            # storage:"kv", providers
```
