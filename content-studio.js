/* ══════════════════════════════════════════════════════════════
   Agent Collab Studio v4.0.0 — AI 콘텐츠 스튜디오
   흐름: ① AI 선택·로그인/키 연동 → ② 추천(/api/recommend) → ③ 카드 선택
         → 제작(/api/produce) → 결과물 뷰어(포맷별) → 내 제작함(KV)
   - 고정 템플릿·결정론적 대체물 없음. 모든 카드·결과물은 서버가 실제 AI로 만든 것만 표시한다.
   ══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.prototype.slice.call((root || document).querySelectorAll(sel));
  const LS = 'acs.content.v1';
  const LS_KEYS = 'acs.content.keys.v1';
  const SS_SKIP = 'acs.content.skip.v1';

  function esc(value) {
    return String(value === null || value === undefined ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function writeJSON(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* 저장 실패 무시 */ }
  }
  function isoDay() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function fmtWhen(value) {
    if (!value) return '';
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return String(value).slice(0, 16);
    const p = (n) => String(n).padStart(2, '0');
    return d.getFullYear() + '.' + p(d.getMonth() + 1) + '.' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
  }
  function fmtMs(ms) {
    if (!ms) return '';
    return ms >= 1000 ? (Math.round(ms / 100) / 10) + '초' : ms + 'ms';
  }

  async function callApi(path, options) {
    const opts = options || {};
    const init = { method: opts.method || 'GET', credentials: 'same-origin', headers: {} };
    if (opts.body !== undefined) {
      init.headers['content-type'] = 'application/json';
      init.body = JSON.stringify(opts.body);
    }
    const res = await fetch(path, init);
    let data = null;
    try { data = await res.json(); } catch (e) { data = null; }
    return { status: res.status, ok: res.ok, data: data || {} };
  }

  const FORMATS = [
    { id: 'all', label: '전체', emoji: '🎲' },
    { id: 'blog', label: '블로그 글', emoji: '📝' },
    { id: 'cardnews', label: '카드뉴스', emoji: '🖼️' },
    { id: 'shorts', label: '쇼츠 대본', emoji: '🎬' },
    { id: 'sns', label: 'SNS 포스트', emoji: '💬' },
    { id: 'webapp', label: '미니 웹앱', emoji: '🧩' },
  ];
  const FORMAT_MAP = {};
  FORMATS.forEach((f) => { FORMAT_MAP[f.id] = f; });
  const ENGINE_LABELS = { 'workers-ai': 'Workers AI', groq: 'Groq', gemini: 'Gemini', openrouter: 'OpenRouter', cerebras: 'Cerebras', mistral: 'Mistral', openai: 'OpenAI', ollama: 'Ollama' };
  function engineShort(id) {
    if (!id) return '';
    const p = state.poolById[id];
    return (p && (p.short || p.label)) || ENGINE_LABELS[id] || String(id);
  }
  const CATS = [
    { id: 'all', label: '전체' },
    { id: 'assistant', label: '개인비서' },
    { id: 'coding', label: '코딩' },
    { id: 'browser', label: '브라우저' },
    { id: 'local', label: '로컬·멀티' },
  ];

  const state = {
    engine: 'auto',
    format: 'all',
    tone: '',
    topic: '',
    keys: readJSON(LS_KEYS, {}),
    pool: [],
    poolById: {},
    user: null,
    stored: [],
    cards: [],
    card: null,
    result: null,
    images: {},
    lastTried: [],
    busy: false,
    cat: 'all',
    q: '',
    archive: null,
    view: 'studio',
    producedApp: false,
  };

  /* ─────────── 설정 저장 ─────────── */
  function loadSettings() {
    const saved = readJSON(LS, {});
    state.engine = typeof saved.engine === 'string' ? saved.engine : 'auto';
    state.format = FORMAT_MAP[saved.format] ? saved.format : 'all';
    state.tone = typeof saved.tone === 'string' ? saved.tone : '';
    state.topic = typeof saved.topic === 'string' ? saved.topic : '';
  }
  function saveSettings() {
    writeJSON(LS, { engine: state.engine, format: state.format, tone: state.tone, topic: state.topic });
  }
  function localKeys() {
    const out = {};
    Object.keys(state.keys || {}).forEach((id) => {
      const v = String(state.keys[id] || '').trim();
      if (v) out[id] = v;
    });
    return out;
  }
  function skipList() {
    let saved = {};
    try { saved = JSON.parse(sessionStorage.getItem(SS_SKIP) || '{}'); } catch (e) { saved = {}; }
    const today = saved.day === isoDay() ? saved.list || [] : [];
    return today.slice(0, 40);
  }
  function addSkip(list) {
    if (!Array.isArray(list) || !list.length) return;
    const next = skipList();
    list.forEach((entry) => { if (entry && next.indexOf(entry) === -1) next.push(String(entry)); });
    try { sessionStorage.setItem(SS_SKIP, JSON.stringify({ day: isoDay(), list: next.slice(0, 40) })); } catch (e) { /* 무시 */ }
  }

  /* ─────────── 뷰 전환 ─────────── */
  function switchView(view) {
    state.view = view;
    const views = { studio: $('#viewStudio'), ai: $('#viewAi'), archive: $('#viewArchive') };
    const workspace = $('#workspaceMain');
    const nav = $('#mainNav');
    if (view === 'free') {
      if (window.__ACS && window.__ACS.freeTiers) window.__ACS.freeTiers.open();
      return;
    }
    document.body.classList.remove('view-studio', 'view-ai', 'view-archive', 'view-build', 'view-canvas');
    document.body.classList.add('view-' + view);
    Object.keys(views).forEach((key) => { if (views[key]) views[key].hidden = key !== view; });
    if (workspace) workspace.hidden = view !== 'build';
    if (view === 'canvas') {
      if (window.__setStudioMode) window.__setStudioMode('studio', { silent: true });
      else {
        const studioRoot = $('#studioRoot');
        if (studioRoot) studioRoot.hidden = false;
      }
      addBackButton();
      setTimeout(addBackButton, 400);
      setTimeout(addBackButton, 1200);
    } else {
      if (window.__setStudioMode) window.__setStudioMode('agent', { silent: true });
      const studioRoot = $('#studioRoot');
      if (studioRoot) studioRoot.hidden = true;
      document.body.classList.remove('mode-studio');
    }
    if (nav) {
      $$('.mainnav-btn', nav).forEach((btn) => {
        const on = btn.getAttribute('data-view') === view;
        btn.classList.toggle('is-active', on);
        btn.setAttribute('aria-selected', on ? 'true' : 'false');
      });
    }
    if (view !== 'canvas' && location.hash === '#studio') {
      try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* 무시 */ }
    }
    if (view === 'archive') loadArchive();
    if (view === 'ai') renderTools();
    const scroller = views[view] ? $('.v4-scroll', views[view]) : null;
    if (scroller) scroller.scrollTop = 0;
  }

  function addBackButton() {
    const actions = $('#studioRoot .top-actions');
    if (!actions || $('#v4BackToStudio')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'v4BackToStudio';
    btn.className = 'btn ghost';
    btn.textContent = '← AI 콘텐츠 스튜디오';
    btn.addEventListener('click', () => switchView('studio'));
    actions.insertBefore(btn, actions.firstChild);
  }

  /* ─────────── 풀 · 엔진 ─────────── */
  async function loadPool() {
    try {
      const { data } = await callApi('/api/ai-pool');
      state.pool = Array.isArray(data.pool) ? data.pool : [];
      state.poolById = {};
      state.pool.forEach((p) => { state.poolById[p.id] = p; });
      state.stored = Array.isArray(data.userKeys) ? data.userKeys : state.stored;
    } catch (e) {
      state.pool = [];
    }
    renderEngines();
    renderPoolPill();
    if (!$('#v4KeyOverlay').hidden) renderKeyList();
  }

  function engineState(p) {
    if (p.keyless) {
      return p.available
        ? { tone: 'ok', label: '실행 가능' }
        : { tone: 'off', label: '바인딩 없음' };
    }
    if (p.userKey) return { tone: 'ok', label: '내 키 연결됨' };
    if (p.serverKey || p.available) return { tone: 'ok', label: '실행 가능 · 서버 키' };
    if (state.keys[p.id]) return { tone: 'ok', label: '내 키(브라우저)' };
    return { tone: 'warn', label: '키 필요' };
  }

  function engineCardHtml(p, opts) {
    const st = engineState(p);
    const on = state.engine === p.id;
    const short = p.short || p.label;
    const model = (p.models && p.models[0]) || '';
    const keyBtn = p.keyless ? '' : '<button type="button" class="v4-engine-key" data-key-open="' + esc(p.id) + '">🔑 API 키 연결</button>';
    const pickBtn = opts && opts.pick === false ? '' : '<button type="button" class="v4-engine-key" data-engine-pick="' + esc(p.id) + '">이 AI로 추천받기</button>';
    return '<div class="v4-engine' + (on ? ' is-on' : '') + '" data-engine="' + esc(p.id) + '" role="button" tabindex="0" aria-pressed="' + (on ? 'true' : 'false') + '" aria-label="' + esc(short) + ' 선택">' +
      '<span class="v4-engine-top"><span class="v4-engine-name">' + esc(short) + '</span></span>' +
      '<span class="v4-engine-free">' + esc(p.free || '') + '</span>' +
      '<span class="v4-engine-models">' + esc(model) + '</span>' +
      '<span class="v4-engine-foot"><span class="v4-state ' + st.tone + '">' + esc(st.label) + '</span></span>' +
      '<span class="v4-engine-foot">' + keyBtn + pickBtn + '</span>' +
      '</div>';
  }

  function autoCardHtml() {
    const ready = state.pool.filter((p) => engineState(p).tone === 'ok');
    const on = state.engine === 'auto';
    return '<div class="v4-engine' + (on ? ' is-on' : '') + '" data-engine="auto" role="button" tabindex="0" aria-pressed="' + (on ? 'true' : 'false') + '" aria-label="자동 무료 AI 풀 선택">' +
      '<span class="v4-engine-top"><span class="v4-engine-name">자동 · 무료 AI 풀</span></span>' +
      '<span class="v4-engine-free">한도가 차면 다음 무료 AI가 이어받습니다</span>' +
      '<span class="v4-engine-models">' + esc(ready.map((p) => p.short || p.label).slice(0, 4).join(' → ') || '사용 가능한 AI 없음') + '</span>' +
      '<span class="v4-engine-foot"><span class="v4-state ' + (ready.length ? 'ok' : 'warn') + '">' + (ready.length ? '실행 가능 ' + ready.length + '개' : '키 필요') + '</span></span>' +
      '</div>';
  }

  function renderEngines() {
    const list = ($('#v4Engines') ? autoCardHtml() : '') + state.pool.map((p) => engineCardHtml(p)).join('');
    if ($('#v4Engines')) $('#v4Engines').innerHTML = list;
    if ($('#v4EnginesAll')) $('#v4EnginesAll').innerHTML = state.pool.map((p) => engineCardHtml(p, { pick: true })).join('') + ollamaCardHtml();
    const note = $('#v4EngineNote');
    if (note) {
      const ready = state.pool.filter((p) => engineState(p).tone === 'ok');
      note.textContent = ready.length
        ? '지금 실행 가능: ' + ready.map((p) => p.short || p.label).join(' · ') + '. 선택한 엔진으로 추천·제작하며, 실패하면 다음 무료 AI로 자동 전환합니다.'
        : '지금은 키가 연결된 엔진이 없습니다. [🔑 API 키 연결]로 Groq·Gemini·OpenRouter 키를 넣으면 바로 시작됩니다.';
    }
  }

  function ollamaCardHtml() {
    return '<div class="v4-engine" data-engine="ollama" role="button" tabindex="0" aria-pressed="false" aria-label="로컬 Ollama 안내">' +
      '<span class="v4-engine-top"><span class="v4-engine-name">로컬 Ollama</span></span>' +
      '<span class="v4-engine-free">내 컴퓨터에서 무료 · 무제한</span>' +
      '<span class="v4-engine-models">llama3.2 · qwen2.5 · gemma3</span>' +
      '<span class="v4-engine-foot"><span class="v4-state local">로컬 · 브라우저 직접 호출</span></span>' +
      '<span class="v4-engine-foot"><span class="v4-engine-free">서버 추천/제작에는 쓰이지 않습니다</span></span>' +
      '</div>';
  }

  function renderPoolPill() {
    const ready = state.pool.filter((p) => engineState(p).tone === 'ok');
    const text = ready.length ? 'AI 실행 준비 · ' + ready.length + '개 엔진' : 'AI 키 필요 · 연결하면 바로 실행';
    [$('#v4PoolState'), $('#v4PoolState2')].forEach((el) => {
      if (!el) return;
      el.textContent = text;
      el.classList.toggle('is-warn', !ready.length);
      el.classList.remove('is-checking');
    });
  }

  function pickEngine(id) {
    if (id === 'ollama') {
      toast('로컬 Ollama는 이 사이트 서버가 접근할 수 없어 추천/제작에는 쓰이지 않습니다. 4컷·앱 빌드의 로컬 엔진에서 사용하세요.');
      return;
    }
    state.engine = id;
    saveSettings();
    renderEngines();
    const note = $('#v4EngineNote');
    if (note && id !== 'auto') {
      const p = state.poolById[id];
      if (p && engineState(p).tone !== 'ok') {
        note.textContent = (p.short || p.label) + ' 키가 아직 없습니다 — [🔑 API 키 연결]로 키를 넣으면 이 엔진으로 추천·제작합니다.';
      }
    }
    markFlow(1);
  }

  /* ─────────── 포맷 · 입력 ─────────── */
  function renderFormats() {
    const wrap = $('#v4Formats');
    if (!wrap) return;
    wrap.innerHTML = FORMATS.map((f) =>
      '<button type="button" class="v4-fmt' + (state.format === f.id ? ' is-on' : '') + '" data-format="' + f.id + '" aria-pressed="' + (state.format === f.id ? 'true' : 'false') + '">' +
      '<span aria-hidden="true">' + f.emoji + '</span>' + esc(f.label) + '</button>'
    ).join('');
  }
  function pickFormat(id) {
    if (!FORMAT_MAP[id]) return;
    state.format = id;
    saveSettings();
    renderFormats();
  }

  function markFlow(step) {
    $$('#v4Flow li').forEach((li) => {
      const n = Number(li.getAttribute('data-flow'));
      li.classList.toggle('is-on', n === step);
      li.classList.toggle('is-done', n < step);
    });
  }

  /* ─────────── 추천 ─────────── */
  function setRecBusy(on) {
    const btn = $('#v4RecBtn');
    const spin = $('.v4-spin', btn);
    if (btn) btn.disabled = on;
    if (spin) spin.hidden = !on;
    if ($('#v4RecBtnText')) $('#v4RecBtnText').textContent = on ? 'AI가 기획 중…' : '✨ 추천받기';
  }
  function setStatus(el, text, tone) {
    if (!el) return;
    el.textContent = text || '';
    el.classList.remove('is-error', 'is-ok', 'is-busy');
    if (tone) el.classList.add('is-' + tone);
  }

  async function runRecommend(topicOverride) {
    if (state.busy) return;
    const topicInput = $('#v4Topic');
    const topic = String(topicOverride !== undefined ? topicOverride : (topicInput ? topicInput.value : '')).trim().slice(0, 160);
    state.topic = topic;
    state.tone = $('#v4Tone') ? $('#v4Tone').value : state.tone;
    saveSettings();
    state.busy = true;
    setRecBusy(true);
    setStatus($('#v4RecStatus'), '선택한 AI가 기획 카드를 만들고 있습니다… (' + (state.engine === 'auto' ? '자동 무료 AI 풀' : (state.poolById[state.engine] ? (state.poolById[state.engine].short || state.poolById[state.engine].label) : state.engine)) + ')', 'busy');
    markFlow(2);
    try {
      const { data } = await callApi('/api/recommend', {
        method: 'POST',
        body: {
          topic,
          format: state.format,
          tone: state.tone,
          prefer: state.engine,
          keys: localKeys(),
          skip: skipList(),
          count: 6,
        },
      });
      if (!data.ok) {
        setStatus($('#v4RecStatus'), data.message || '추천하지 못했습니다.', 'error');
        return;
      }
      state.cards = Array.isArray(data.cards) ? data.cards : [];
      renderCards(data);
      addSkip((data.exhausted || []).slice());
      if (state.user) {
        callApi('/api/prefs', { method: 'POST', body: { topic, format: state.format, tone: state.tone } }).catch(() => {});
      }
      setStatus($('#v4RecStatus'), '추천 완료 — ' + state.cards.length + '개 카드 · ' + (data.providerLabel || data.provider || 'AI') + (data.model ? ' (' + data.model + ')' : '') + ' · ' + fmtMs(data.ms) + '. 카드를 누르면 제작합니다.', 'ok');
      markFlow(3);
      const step3 = $('#v4Step3');
      if (step3 && step3.scrollIntoView) step3.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (error) {
      setStatus($('#v4RecStatus'), '요청을 보내지 못했습니다: ' + String((error && error.message) || error).slice(0, 140), 'error');
    } finally {
      state.busy = false;
      setRecBusy(false);
    }
  }

  function renderCards(meta) {
    const wrap = $('#v4Cards');
    if (!wrap) return;
    const engineText = meta && meta.provider ? ((meta.providerLabel || meta.provider) + (meta.model ? ' · ' + meta.model : '')) : '';
    wrap.innerHTML = state.cards.map((card, index) => {
      const fmt = FORMAT_MAP[card.format] || FORMAT_MAP.blog;
      return '<button type="button" class="v4-card-item" data-card="' + index + '" aria-label="' + esc(card.title) + ' — 제작하기">' +
        '<span class="v4-card-top">' +
          '<span class="v4-badge is-fmt">' + fmt.emoji + ' ' + esc(fmt.label) + '</span>' +
          (card.engine ? '<span class="v4-badge is-ai">추천 ' + esc(engineShort(card.engine)) + '</span>' : '') +
          '<span class="v4-card-go">제작 →</span>' +
        '</span>' +
        '<h4 class="v4-card-title">' + esc(card.title) + '</h4>' +
        '<p class="v4-card-summary">' + esc(card.summary || '') + '</p>' +
        '<span class="v4-card-meta">' +
          (card.audience ? '<span>👥 ' + esc(card.audience) + '</span>' : '') +
          (card.angle ? '<span>🎯 ' + esc(card.angle) + '</span>' : '') +
          (engineText ? '<span>🤖 ' + esc(engineText) + '</span>' : '') +
        '</span>' +
        '</button>';
    }).join('');
    if ($('#v4CardsEmpty')) $('#v4CardsEmpty').hidden = state.cards.length > 0;
  }

  /* ─────────── 제작 ─────────── */
  function showProduce(card) {
    const box = $('#v4Produce');
    if (!box) return;
    box.hidden = false;
    $('#v4ProduceActions').hidden = true;
    if ($('#v4ProduceTitle')) $('#v4ProduceTitle').textContent = '제작 중…';
    if ($('#v4ProduceMeta')) $('#v4ProduceMeta').textContent = (FORMAT_MAP[card.format] || {}).label || card.format;
    setStatus($('#v4ProduceStatus'), '선택한 AI가 완성본을 만들고 있습니다. 포맷에 따라 20~50초 걸립니다.', 'busy');
  }
  function hideProduce() {
    const box = $('#v4Produce');
    if (box) box.hidden = true;
  }

  async function produceCard(card, options) {
    const opts = options || {};
    if (state.busy) return;
    state.busy = true;
    state.card = card;
    state.producedApp = false;
    state.images = {};
    $$('.v4-card-item').forEach((el) => el.classList.toggle('is-picked', el.getAttribute('data-card') === String(state.cards.indexOf(card))));
    showProduce(card);
    const prefer = state.engine !== 'auto' ? state.engine : (card.engine || 'auto');
    try {
      const { data } = await callApi('/api/produce', {
        method: 'POST',
        body: {
          card,
          format: card.format,
          topic: state.topic,
          tone: state.tone,
          prefer,
          keys: localKeys(),
          skip: opts.skip || skipList(),
        },
      });
      if (!data.ok) {
        showProduceFail(data);
        return;
      }
      addSkip((data.exhausted || []).slice());
      hideProduce();
      state.result = data;
      renderResult(data);
      markFlow(3);
      const result = $('#v4Result');
      if (result && result.scrollIntoView) result.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (error) {
      showProduceFail({ message: '요청을 보내지 못했습니다: ' + String((error && error.message) || error).slice(0, 160) });
    } finally {
      state.busy = false;
    }
  }

  function showProduceFail(data) {
    state.lastTried = (data && data.tried) || [];
    if ($('#v4ProduceTitle')) $('#v4ProduceTitle').textContent = '제작하지 못했습니다';
    $('#v4ProduceActions').hidden = false;
    const detail = state.lastTried.length
      ? ' — ' + state.lastTried.slice(0, 4).map((t) => (t.provider || '') + ' ' + (t.model || '') + ' ' + (t.kind || '')).join(' · ')
      : '';
    setStatus($('#v4ProduceStatus'), (data && data.message ? data.message : 'AI가 응답하지 않았습니다.') + detail, 'error');
    const skipBtn = $('#v4RetryOther');
    if (skipBtn) skipBtn.hidden = !state.lastTried.length;
  }

  async function retryOther() {
    if (!state.card) return;
    const skip = skipList();
    state.lastTried.forEach((t) => {
      if (!t || !t.provider) return;
      const key = t.model ? t.provider + ':' + t.model : t.provider;
      if (skip.indexOf(key) === -1) skip.push(key);
    });
    addSkip(skip);
    hideProduce();
    await produceCard(state.card, { skip });
  }

  /* ─────────── 결과물 뷰어 ─────────── */
  function renderResult(data) {
    const result = $('#v4Result');
    if (!result) return;
    result.hidden = false;
    const fmt = FORMAT_MAP[data.format] || FORMAT_MAP.blog;
    $('#v4ResFormat').textContent = fmt.emoji + ' ' + fmt.label;
    const aiBadge = $('#v4ResAi');
    if (data.provider) {
      aiBadge.hidden = false;
      aiBadge.textContent = '🤖 ' + (data.providerLabel || data.provider) + (data.model ? ' · ' + data.model : '');
    } else {
      aiBadge.hidden = true;
    }
    $('#v4ResTitle').textContent = (data.content && data.content.title) || data.title || '제작 결과';
    const bits = [];
    if (data.topic) bits.push('주제: ' + data.topic);
    if (data.ms) bits.push('제작 ' + fmtMs(data.ms));
    if (data.card && data.card.audience) bits.push('타깃: ' + data.card.audience);
    if (data.createdAt) bits.push('저장 ' + fmtWhen(data.createdAt));
    $('#v4ResMeta').textContent = bits.join(' · ');
    const saved = $('#v4Saved');
    saved.textContent = data.saved ? '✓ 내 제작함에 저장됨' : (state.user ? '' : '로그인하면 자동 저장');
    saved.classList.toggle('is-saved', Boolean(data.saved));
    const body = $('#v4ResBody');
    body.innerHTML = resultBodyHtml(data);
    if (data.format === 'webapp') {
      if (data.project) renderAppInto(body, data.project);
      else bindAppButton();
    }
    if (data.format === 'cardnews') bindSlideImages();
  }

  function resultBodyHtml(data) {
    const c = data.content || {};
    const format = data.format;
    if (format === 'blog') {
      const sections = (c.sections || []).map((s) =>
        '<h4>' + esc(s.heading) + '</h4><p>' + esc(s.body) + '</p>'
      ).join('');
      const conclusion = c.conclusion ? '<h4>맺음말</h4><p>' + esc(c.conclusion) + '</p>' : '';
      return '<article class="v4-blog">' +
        (c.subtitle ? '<p class="v4-blog-sub">' + esc(c.subtitle) + '</p>' : '') +
        sections + conclusion + tagsHtml(c.tags) + '</article>';
    }
    if (format === 'cardnews') {
      const slides = (c.slides || []).map((s, i) =>
        '<article class="v4-slide">' +
          '<div class="v4-slide-img" data-slide-img="' + i + '"><span class="v4-slide-no">' + esc(s.no) + '</span>' +
            '<span class="v4-slide-empty">아직 이미지가 없습니다<br />[이미지 생성]을 누르면 AI가 만듭니다</span>' +
          '</div>' +
          '<div class="v4-slide-body"><h5>' + esc(s.headline) + '</h5><p>' + esc(s.body) + '</p>' +
            (s.imagePrompt ? '<p class="v4-slide-prompt">' + esc(s.imagePrompt) + '</p>' : '') +
            '<div class="v4-slide-tools"><button type="button" class="btn btn-sm" data-slide-gen="' + i + '">🖼️ 이미지 생성</button></div>' +
          '</div>' +
        '</article>'
      ).join('');
      return '<div class="v4-slides">' + slides + '</div>' +
        (c.caption ? '<div class="v4-caption"><b>게시 캡션</b><p>' + esc(c.caption) + '</p></div>' : '') +
        tagsHtml(c.tags);
    }
    if (format === 'shorts') {
      const rows = (c.scenes || []).map((s) =>
        '<tr><td>' + esc(s.time) + '</td><td>' + esc(s.scene) + '</td><td>' + esc(s.narration) + '</td><td>' + esc(s.caption) + '</td></tr>'
      ).join('');
      return (c.hook ? '<p class="v4-shorts-hook"><b>훅(0~3초)</b> — ' + esc(c.hook) + '</p>' : '') +
        '<div class="v4-table-wrap"><table class="v4-table"><thead><tr><th>시간</th><th>장면</th><th>나레이션</th><th>자막</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
        (c.cta ? '<p class="v4-shorts-hook" style="margin-top:12px"><b>마무리</b> — ' + esc(c.cta) + '</p>' : '') +
        tagsHtml(c.tags);
    }
    if (format === 'sns') {
      return '<div class="v4-sns"><p class="v4-sns-body">' + esc(c.body) + '</p>' +
        (c.hashtags && c.hashtags.length ? '<div class="v4-sns-tags">' + c.hashtags.map((t) => '<span>' + esc(t) + '</span>').join('') + '</div>' : '') +
        '</div>';
    }
    /* webapp */
    const features = (c.features || []).map((f) => '<li>' + esc(f) + '</li>').join('');
    return '<div class="v4-app-grid">' +
      '<div class="v4-app-spec">' +
        '<h4>' + esc(c.title || '미니 웹앱') + '</h4>' +
        (c.summary ? '<p>' + esc(c.summary) + '</p>' : '') +
        (c.goal ? '<p><b>목표</b> — ' + esc(c.goal) + '</p>' : '') +
        (c.context ? '<p><b>사용자·화면</b> — ' + esc(c.context) + '</p>' : '') +
        (features ? '<b style="font-size:11px;color:var(--muted)">기능</b><ul>' + features + '</ul>' : '') +
        '<div class="v4-slide-tools"><button type="button" class="btn btn-primary btn-sm" id="v4GenApp">🧩 앱 생성 (실제 코드)</button><button type="button" class="btn btn-sm" id="v4AppZip" hidden>⬇ ZIP</button></div>' +
        '<p class="v4-status" id="v4AppStatus"></p>' +
      '</div>' +
      '<div class="v4-app-preview"><div class="v4-app-preview-head"><span>라이브 미리보기</span><span id="v4AppMeta">앱을 생성하면 여기에 실행됩니다</span></div><iframe class="v4-app-frame" id="v4AppFrame" sandbox="allow-scripts allow-forms allow-modals allow-popups" title="미니 웹앱 미리보기"></iframe></div>' +
      '</div>';
  }

  function tagsHtml(tags) {
    if (!tags || !tags.length) return '';
    return '<div class="v4-tags">' + tags.map((t) => '<span>#' + esc(String(t).replace(/^#/, '')) + '</span>').join('') + '</div>';
  }

  /* 카드뉴스 이미지 */
  function bindSlideImages() {
    $$('#v4ResBody [data-slide-gen]').forEach((btn) => {
      btn.addEventListener('click', () => generateSlide(Number(btn.getAttribute('data-slide-gen')), btn));
    });
  }
  async function generateSlide(index, btn) {
    const data = state.result;
    if (!data || !data.content || !data.content.slides) return;
    const slide = data.content.slides[index];
    if (!slide) return;
    const holder = $('#v4ResBody [data-slide-img="' + index + '"]');
    if (btn) { btn.disabled = true; btn.textContent = '생성 중…'; }
    if (holder) holder.innerHTML = '<span class="v4-slide-no">' + esc(slide.no) + '</span><span class="v4-slide-empty">AI가 이미지를 만들고 있습니다…</span>';
    const prompt = slide.imagePrompt || 'clean editorial background, abstract shapes, soft gradient, no text, high quality';
    try {
      const { data: res } = await callApi('/api/generate-image', {
        method: 'POST',
        body: { prompt, width: 1080, height: 1350, provider: 'free' },
      });
      if (res && res.ok && res.dataUrl) {
        state.images[index] = res.dataUrl;
        if (holder) holder.innerHTML = '<span class="v4-slide-no">' + esc(slide.no) + '</span><img src="' + res.dataUrl + '" alt="' + esc(slide.headline) + ' 슬라이드 이미지" />';
        if (btn) { btn.disabled = false; btn.textContent = '🔁 이미지 다시'; }
      } else {
        if (holder) holder.innerHTML = '<span class="v4-slide-no">' + esc(slide.no) + '</span><span class="v4-slide-empty">이미지를 만들지 못했습니다<br />' + esc((res && (res.reason || res.message)) || '잠시 뒤 다시 시도해 주세요') + '</span>';
        if (btn) { btn.disabled = false; btn.textContent = '🖼️ 다시 시도'; }
      }
    } catch (error) {
      if (btn) { btn.disabled = false; btn.textContent = '🖼️ 다시 시도'; }
    }
  }

  /* 미니 웹앱 */
  async function generateApp() {
    const data = state.result;
    if (!data) return;
    const btn = $('#v4GenApp');
    if (btn) { btn.disabled = true; btn.textContent = '생성 중… (30~60초)'; }
    setStatus($('#v4AppStatus'), '무료 AI가 실제 코드를 만들고 있습니다…', 'busy');
    const c = data.content || {};
    const mission = data.mission || {
      title: c.title || '미니 웹앱',
      goal: c.goal || (data.card && data.card.summary) || c.summary || '',
      context: [c.context, c.deliverable, c.features ? '기능: ' + c.features.join(', ') : ''].filter(Boolean).join(' / '),
      audience: (data.card && data.card.audience) || '',
      deliverable: c.deliverable || '동작하는 미니 웹앱',
    };
    try {
      const { data: res } = await callApi('/api/generate-project', {
        method: 'POST',
        body: {
          mission,
          prefer: state.engine !== 'auto' ? state.engine : 'auto',
          keys: localKeys(),
          skip: skipList(),
        },
      });
      if (!res.ok || !res.project) {
        setStatus($('#v4AppStatus'), (res.message || '앱을 만들지 못했습니다.') + (res.tried ? ' (' + res.tried.slice(0, 3).map((t) => t.provider + ' ' + t.kind).join(' · ') + ')' : ''), 'error');
        if (btn) { btn.disabled = false; btn.textContent = '🧩 다시 앱 생성'; }
        return;
      }
      data.project = res.project;
      addSkip((res.exhausted || []).slice());
      renderAppInto($('#v4ResBody'), res.project);
      if ($('#v4AppStatus')) setStatus($('#v4AppStatus'), '앱 생성 완료 — ' + (res.provider || 'AI') + (res.model ? ' (' + res.model + ')' : '') + '. 미리보기에서 바로 동작합니다.', 'ok');
      const meta = $('#v4AppMeta');
      if (meta) meta.textContent = (res.provider || '') + (res.model ? ' · ' + res.model : '');
      persistProject(data, res.project);
    } catch (error) {
      setStatus($('#v4AppStatus'), '앱 생성 요청 실패: ' + String((error && error.message) || error).slice(0, 140), 'error');
      if (btn) { btn.disabled = false; btn.textContent = '🧩 다시 앱 생성'; }
    }
  }

  function bindAppButton() {
    const btn = $('#v4GenApp');
    if (btn) {
      btn.addEventListener('click', generateApp);
      btn.disabled = false;
      btn.textContent = '🧩 앱 생성 (실제 코드)';
    }
  }

  function renderAppInto(root, project) {
    if (!root) return;
    const frame = $('#v4AppFrame', root);
    if (frame) frame.srcdoc = previewDoc(project.files || []);
    const meta = $('#v4AppMeta', root);
    if (meta) meta.textContent = (project.title || project.name || '생성된 앱') + ' · 파일 ' + (project.files || []).length + '개';
    const zip = $('#v4AppZip', root);
    if (zip) {
      zip.hidden = false;
      zip.onclick = () => downloadZip((project.files || []), (project.name || 'app') + '.zip');
    }
    const spec = $('.v4-app-spec', root);
    if (spec && !$('.v4-files', spec)) {
      const files = document.createElement('div');
      files.className = 'v4-files';
      files.innerHTML = (project.files || []).map((f) => '<span>' + esc(f.path) + '</span>').join('');
      spec.appendChild(files);
    }
    const btn = $('#v4GenApp', root);
    if (btn) { btn.disabled = false; btn.textContent = '🔁 앱 다시 생성'; btn.onclick = generateApp; }
  }

  async function persistProject(data, project) {
    if (!state.user) return;
    try {
      const payload = {
        id: data.archiveId || undefined,
        title: (data.content && data.content.title) || data.title || '미니 웹앱',
        format: data.format || 'webapp',
        topic: data.topic || '',
        provider: (data.provider || '') + (data.project && data.project.provider ? '' : ''),
        model: data.model || '',
        summary: (data.content && data.content.summary) || '',
        card: data.card || null,
        content: data.content || null,
        markdown: data.markdown || '',
        project,
      };
      const { data: res } = await callApi('/api/archive', { method: 'POST', body: payload });
      if (res && res.ok) {
        data.archiveId = res.id;
        data.saved = true;
        if ($('#v4Saved')) $('#v4Saved').textContent = '✓ 내 제작함에 저장됨 (앱 코드 포함)';
      }
    } catch (e) { /* 저장 실패는 결과물을 막지 않는다 */ }
  }

  /* 복사 · 다운로드 */
  async function copyResult() {
    const data = state.result;
    if (!data) return;
    const text = data.markdown || markdownFallback(data);
    try {
      await navigator.clipboard.writeText(text);
      flashButton($('#v4CopyBtn'), '✓ 복사됨');
    } catch (error) {
      const area = document.createElement('textarea');
      area.value = text;
      document.body.appendChild(area);
      area.select();
      try { document.execCommand('copy'); flashButton($('#v4CopyBtn'), '✓ 복사됨'); } catch (e) { toast('복사하지 못했습니다.'); }
      area.remove();
    }
  }
  function markdownFallback(data) {
    const c = data.content || {};
    return String(data.title || c.title || '') + '\n\n' + (c.body || c.summary || '');
  }
  function downloadMd() {
    const data = state.result;
    if (!data) return;
    const text = data.markdown || markdownFallback(data);
    const blob = new Blob([text], { type: 'text/markdown;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = slug((data.content && data.content.title) || data.title || 'content') + '.md';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 3000);
  }
  function slug(text) {
    return String(text || 'content').replace(/[\\/:*?"<>|\s]+/g, '-').slice(0, 50) || 'content';
  }
  function flashButton(btn, text) {
    if (!btn) return;
    const old = btn.textContent;
    btn.textContent = text;
    setTimeout(() => { btn.textContent = old; }, 1400);
  }

  /* 미리보기 문서 · ZIP (build.js 와 같은 규칙, 이 파일은 독립 실행) */
  const PREVIEW_SHIM = [
    '(function(){',
    'var KEY="__acs";',
    'try{window.localStorage.getItem(KEY);}catch(e){',
    'var m={};var s={getItem:function(k){return m[k]==null?null:m[k];},setItem:function(k,v){m[k]=String(v);},removeItem:function(k){delete m[k];},clear:function(){m={};},key:function(i){return Object.keys(m)[i]||null;},get length(){return Object.keys(m).length;}};',
    'try{Object.defineProperty(window,"localStorage",{configurable:true,get:function(){return s;}});}catch(_){try{window.localStorage=s;}catch(__){}}',
    '}',
    'window.addEventListener("error",function(e){try{var d=document.getElementById("__acsErr");if(!d){d=document.createElement("div");d.id="__acsErr";d.style.cssText="position:fixed;left:12px;right:12px;bottom:12px;z-index:2147483647;background:#7f1d1d;color:#fff;font:12px/1.5 -apple-system,sans-serif;padding:10px 12px;border-radius:10px;white-space:pre-wrap";document.body.appendChild(d);}d.textContent="미리보기 오류: "+((e&&e.message)||"");}catch(x){}});',
    '})();'
  ].join('');

  function previewDoc(files) {
    const map = {};
    const lower = {};
    (files || []).forEach((file) => {
      if (!file || typeof file.path !== 'string') return;
      map[file.path] = file.content;
      lower[file.path.toLowerCase()] = file.content;
      const baseName = file.path.split('/').pop();
      if (baseName && lower[baseName.toLowerCase()] == null) lower[baseName.toLowerCase()] = file.content;
    });
    let html = map['index.html'];
    if (!html) {
      Object.keys(map).forEach((path) => { if (!html && /\.html?$/i.test(path)) html = map[path]; });
    }
    if (!html) return '<!DOCTYPE html><html lang="ko"><body><p style="font:13px -apple-system,sans-serif;padding:16px">index.html 이 없습니다.</p></body></html>';
    const lookup = (raw) => {
      const ref = String(raw || '').trim().replace(/^\.\//, '').replace(/^\//, '').split(/[?#]/)[0];
      if (!ref) return null;
      if (map[ref] != null) return map[ref];
      if (lower[ref.toLowerCase()] != null) return lower[ref.toLowerCase()];
      const baseName = ref.split('/').pop();
      return baseName && lower[baseName.toLowerCase()] != null ? lower[baseName.toLowerCase()] : null;
    };
    const inlineScript = (js) => String(js).replace(/<\/script/gi, '<\\/script');
    let doc = html.replace(/<link\b[^>]*href=["']([^"']+)["'][^>]*>/gi, (match, href) => {
      if (/^(https?:)?\/\//i.test(href) || href.indexOf('data:') === 0) return match;
      const css = lookup(href);
      if (css == null) return match;
      return '<style>\n' + String(css).replace(/<\/style/gi, '<\\/style') + '\n</style>';
    });
    doc = doc.replace(/<script\b([^>]*)\bsrc=["']([^"']+)["']([^>]*)>\s*<\/script>/gi, (match, pre, src, post) => {
      if (/^(https?:)?\/\//i.test(src)) return match;
      const js = lookup(src);
      if (js == null) return match;
      const attrs = (pre + ' ' + post).replace(/\s+/g, ' ');
      const type = /type=["']module["']/i.test(attrs) ? ' type="module"' : '';
      return '<script' + type + '>\n' + inlineScript(js) + '\n</script>';
    });
    const injection = '<base target="_blank"><script>' + PREVIEW_SHIM + '<\/script>';
    if (/<head[^>]*>/i.test(doc)) doc = doc.replace(/<head([^>]*)>/i, '<head$1><meta charset="utf-8" />' + injection);
    else if (/<html[^>]*>/i.test(doc)) doc = doc.replace(/<html([^>]*)>/i, '<html$1><head><meta charset="utf-8" />' + injection + '</head>');
    else doc = '<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8" />' + injection + '</head><body>' + doc + '</body></html>';
    return doc;
  }

  const CRC_TABLE = (function () {
    const table = new Uint32Array(256);
    for (let n = 0; n < 256; n += 1) {
      let c = n;
      for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      table[n] = c >>> 0;
    }
    return table;
  })();
  function crc32(bytes) {
    let crc = 0xffffffff;
    for (let i = 0; i < bytes.length; i += 1) crc = CRC_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
    return (crc ^ 0xffffffff) >>> 0;
  }
  function buildZip(files) {
    const encoder = new TextEncoder();
    const chunks = [];
    const central = [];
    let offset = 0;
    const dosTime = 0;
    const dosDate = ((2026 - 1980) << 9) | (1 << 5) | 1;
    (files || []).forEach((file) => {
      const name = encoder.encode(file.path);
      const data = encoder.encode(file.content);
      const crc = crc32(data);
      const local = new Uint8Array(30 + name.length);
      const view = new DataView(local.buffer);
      view.setUint32(0, 0x04034b50, true);
      view.setUint16(4, 20, true);
      view.setUint16(6, 0x0800, true);
      view.setUint16(8, 0, true);
      view.setUint16(10, dosTime, true);
      view.setUint16(12, dosDate, true);
      view.setUint32(14, crc, true);
      view.setUint32(18, data.length, true);
      view.setUint32(22, data.length, true);
      view.setUint16(26, name.length, true);
      view.setUint16(28, 0, true);
      local.set(name, 30);
      chunks.push(local, data);
      const header = new Uint8Array(46 + name.length);
      const cv = new DataView(header.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, dosTime, true);
      cv.setUint16(14, dosDate, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, data.length, true);
      cv.setUint32(24, data.length, true);
      cv.setUint16(28, name.length, true);
      cv.setUint32(42, offset, true);
      header.set(name, 46);
      central.push(header);
      offset += local.length + data.length;
    });
    const centralSize = central.reduce((sum, part) => sum + part.length, 0);
    const end = new Uint8Array(22);
    const ev = new DataView(end.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(8, files.length, true);
    ev.setUint16(10, files.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, offset, true);
    return new Blob(chunks.concat(central, [end]), { type: 'application/zip' });
  }
  function downloadZip(files, name) {
    if (!files || !files.length) return;
    const blob = buildZip(files);
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name || 'app.zip';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 3000);
  }

  /* ─────────── 로그인 ─────────── */
  async function loadMe() {
    try {
      const { data } = await callApi('/api/auth/me');
      state.user = data && data.authenticated ? data.user : null;
      if (state.user) {
        state.stored = [];
        const keys = await callApi('/api/keys');
        if (keys.data && keys.data.ok) state.stored = keys.data.keys || [];
        const prefs = await callApi('/api/prefs');
        if (prefs.data && prefs.data.ok && prefs.data.prefs) applyPrefs(prefs.data.prefs);
      }
    } catch (e) {
      state.user = null;
    }
    renderAuth();
    renderEngines();
    renderPoolPill();
    if (!$('#v4KeyOverlay').hidden) renderKeyList();
  }
  function applyPrefs(prefs) {
    const hasLocal = readJSON(LS, {});
    if (!hasLocal || !hasLocal.topic) {
      if (prefs.topic && $('#v4Topic')) $('#v4Topic').value = prefs.topic;
      if (prefs.topic) state.topic = prefs.topic;
    }
    if (prefs.format && FORMAT_MAP[prefs.format] && (!hasLocal || !hasLocal.format)) {
      state.format = prefs.format;
      renderFormats();
    }
    if (prefs.tone && $('#v4Tone')) { $('#v4Tone').value = prefs.tone; state.tone = prefs.tone; }
  }
  function renderAuth() {
    const label = $('#v4AuthLabel');
    const pill = $('#v4UserPill');
    const btn = $('#v4AuthBtn');
    if (pill) pill.hidden = true;
    if (state.user) {
      if (label) label.textContent = state.user.name || '내 계정';
      if (btn) btn.title = (state.user.provider || '') + ' 로그인됨 · 계정 메뉴';
      if ($('#v4LogoutBtn')) $('#v4LogoutBtn').hidden = false;
      if ($('#v4AuthNote')) $('#v4AuthNote').textContent = (state.user.name || '내 계정') + '으로 로그인되어 있습니다. 연결한 키·선호·제작 이력이 계정 보관함(KV)에 저장됩니다.';
    } else {
      if (label) label.textContent = '로그인 / 회원가입';
      if (btn) btn.title = '구글·네이버·카카오로 로그인하면 키·선호·제작 이력이 계정에 저장됩니다';
      if ($('#v4LogoutBtn')) $('#v4LogoutBtn').hidden = true;
      if ($('#v4AuthNote')) $('#v4AuthNote').textContent = '구글·네이버·카카오로 로그인하면 연결한 AI 키·선호 분야·제작 이력이 계정 보관함(KV)에 저장됩니다.';
    }
  }
  function toggleAuthPop(force) {
    const pop = $('#v4AuthPop');
    if (!pop) return;
    const next = typeof force === 'boolean' ? force : pop.hidden;
    pop.hidden = !next;
    const btn = $('#v4AuthBtn');
    if (btn) btn.setAttribute('aria-expanded', next ? 'true' : 'false');
  }
  async function guestLogin() {
    const btn = $('#v4GuestBtn');
    if (btn) btn.disabled = true;
    try {
      const { data } = await callApi('/api/auth/guest', { method: 'POST', body: {} });
      if (data && data.authenticated) {
        setStatus($('#v4AuthStatus'), '게스트 세션으로 시작했습니다.', 'ok');
        await loadMe();
        toggleAuthPop(false);
      } else {
        setStatus($('#v4AuthStatus'), (data && data.message) || '게스트 세션을 시작하지 못했습니다 — 이 브라우저에만 저장합니다.', 'error');
      }
    } catch (e) {
      setStatus($('#v4AuthStatus'), '게스트 세션 요청에 실패했습니다.', 'error');
    } finally {
      if (btn) btn.disabled = false;
    }
  }
  async function logout() {
    try { await callApi('/api/auth/logout', { method: 'POST', body: {} }); } catch (e) { /* 무시 */ }
    state.user = null;
    state.stored = [];
    renderAuth();
    renderEngines();
    renderArchiveNote();
    toggleAuthPop(false);
    toast('로그아웃했습니다. 연결한 키는 이 브라우저에 남아 있습니다.');
  }

  /* ─────────── 키 모달 ─────────── */
  function storedHint(id) {
    const row = (state.stored || []).find((k) => k.id === id);
    return row ? row.hint : '';
  }
  function renderKeyList() {
    const wrap = $('#v4KeyList');
    if (!wrap) return;
    const list = state.pool.filter((p) => !p.keyless);
    wrap.innerHTML = list.map((p) => {
      const hint = storedHint(p.id) || (state.keys[p.id] ? '…' + String(state.keys[p.id]).slice(-4) : '');
      const st = engineState(p);
      return '<div class="v4-key-row" data-key-row="' + esc(p.id) + '">' +
        '<div class="v4-key-top"><span class="v4-key-name">' + esc(p.short || p.label) + ' <span class="v4-key-free">' + esc(p.free || '') + '</span></span>' +
        '<span class="v4-state ' + st.tone + '">' + esc(st.label) + '</span></div>' +
        '<div class="v4-key-input-row">' +
          '<input type="password" class="v4-key-input" data-key-input="' + esc(p.id) + '" placeholder="' + esc(hint ? hint + ' 저장됨 — 새 키를 넣으면 교체' : (p.keyHint || 'API 키') + ' 붙여넣기') + '" autocomplete="off" spellcheck="false" />' +
          '<button type="button" class="btn btn-sm" data-key-save="' + esc(p.id) + '">저장</button>' +
          '<button type="button" class="btn btn-sm ghost" data-key-test="' + esc(p.id) + '">테스트</button>' +
          (hint ? '<button type="button" class="btn btn-sm ghost" data-key-del="' + esc(p.id) + '">삭제</button>' : '') +
        '</div>' +
        '<p class="v4-key-status" data-key-status="' + esc(p.id) + '">' + (hint ? '저장된 키 ' + esc(hint) : '아직 연결된 키가 없습니다.') + ' · <a href="' + esc(p.help || '#') + '" target="_blank" rel="noopener noreferrer">키 발급</a></p>' +
        '</div>';
    }).join('');
    if ($('#v4KeyNote')) {
      $('#v4KeyNote').textContent = state.user
        ? (state.user.name || '내 계정') + '으로 로그인됨 — 입력한 키를 계정 보관함(KV)에 AES-GCM 으로 암호화해 저장합니다.'
        : '로그인하면 입력한 키를 계정 보관함(KV)에 AES-GCM 으로 암호화해 저장합니다. 로그인하지 않으면 이 브라우저에만 저장합니다.';
    }
  }
  async function saveKey(id) {
    const input = $('[data-key-input="' + id + '"]');
    const status = $('[data-key-status="' + id + '"]');
    const value = input ? String(input.value || '').trim() : '';
    if (!value) { setStatus(status, '키를 붙여넣어 주세요.', 'error'); return; }
    state.keys[id] = value;
    writeJSON(LS_KEYS, state.keys);
    let msg = '이 브라우저에 저장했습니다.';
    if (state.user) {
      const { data } = await callApi('/api/keys', { method: 'POST', body: { provider: id, key: value } });
      if (data && data.ok) {
        msg = '계정 보관함(KV)에 암호화해 저장했습니다 (' + (data.hint || '') + ').';
        const keys = await callApi('/api/keys');
        if (keys.data && keys.data.ok) state.stored = keys.data.keys || [];
      } else if (data && data.message) {
        msg = data.message;
      }
    }
    if (input) input.value = '';
    setStatus(status, msg, 'ok');
    renderEngines();
    renderKeyList();
  }
  async function testKey(id) {
    const input = $('[data-key-input="' + id + '"]');
    const status = $('[data-key-status="' + id + '"]');
    const value = input && input.value ? String(input.value).trim() : '';
    setStatus(status, '연결을 확인하고 있습니다…', 'busy');
    const { data } = await callApi('/api/ai-pool', { method: 'POST', body: { provider: id, key: value || undefined } });
    if (data && data.ok) setStatus(status, '연결됨 — ' + (data.message || data.model || ''), 'ok');
    else setStatus(status, (data && data.message) || '연결하지 못했습니다.', 'error');
  }
  async function deleteKey(id) {
    delete state.keys[id];
    writeJSON(LS_KEYS, state.keys);
    if (state.user) {
      await callApi('/api/keys?provider=' + encodeURIComponent(id), { method: 'DELETE' });
      const keys = await callApi('/api/keys');
      if (keys.data && keys.data.ok) state.stored = keys.data.keys || [];
    }
    renderEngines();
    renderKeyList();
    toast('키를 삭제했습니다.');
  }
  function toggleKeyModal(force) {
    const overlay = $('#v4KeyOverlay');
    if (!overlay) return;
    const next = typeof force === 'boolean' ? force : overlay.hidden;
    overlay.hidden = !next;
    if (next) renderKeyList();
  }

  /* ─────────── AI 목록(카탈로그) ─────────── */
  function catalogTools() {
    const catalog = window.ACS_CATALOG;
    return catalog && Array.isArray(catalog.tools) ? catalog.tools : [];
  }
  function renderCatFilters() {
    const wrap = $('#v4CatFilters');
    if (!wrap) return;
    const tools = catalogTools();
    wrap.innerHTML = CATS.map((c) => {
      const n = c.id === 'all' ? tools.length : tools.filter((t) => t.cat === c.id).length;
      return '<button type="button" class="v4-cat' + (state.cat === c.id ? ' is-on' : '') + '" data-cat="' + c.id + '" role="tab" aria-selected="' + (state.cat === c.id ? 'true' : 'false') + '">' + c.label + ' ' + n + '</button>';
    }).join('');
  }
  function renderTools() {
    const wrap = $('#v4ToolList');
    if (!wrap) return;
    const tools = catalogTools();
    if ($('#v4ToolCount')) $('#v4ToolCount').textContent = tools.length;
    renderCatFilters();
    const q = state.q.trim().toLowerCase();
    const list = tools.filter((t) => {
      if (state.cat !== 'all' && t.cat !== state.cat) return false;
      if (!q) return true;
      return (t.name + ' ' + (t.en || '') + ' ' + (t.one || '')).toLowerCase().indexOf(q) !== -1;
    });
    wrap.innerHTML = list.map((t) => {
      const src = t.source ? esc(t.source) : '';
      /* 카탈로그 항목 중 이 사이트 실행 엔진과 같은 서비스는 엔진으로 바로 쓸 수 있다. */
      const engineId = t.id === 'openrouter' || t.id === 'ollama' ? t.id : '';
      const engineDef = engineId ? state.poolById[engineId] : null;
      const engineReady = engineDef ? engineState(engineDef).tone === 'ok' : false;
      const statusBadge = engineId === 'ollama'
        ? '<span class="v4-state local">로컬 · 서버 미지원</span>'
        : engineId
          ? '<span class="v4-state ' + (engineReady ? 'ok' : 'warn') + '">' + (engineReady ? '실행 가능 · 엔진' : '키 필요') + '</span>'
          : '<span class="v4-state off">공식 로그인·설치 필요</span>';
      const engineBtn = engineId && engineId !== 'ollama'
        ? '<button type="button" class="btn btn-sm" data-tool-engine="' + esc(engineId) + '">이 AI로 추천받기</button>'
        : '<button type="button" class="btn btn-sm" data-tool-rec="' + esc(t.id) + '">이 도구로 추천받기</button>';
      return '<article class="v4-tool">' +
        '<div class="v4-tool-top"><div class="v4-tool-name">' + esc(t.name) + '<span class="v4-tool-en">' + esc(t.en || '') + '</span></div>' +
        '<span class="v4-badge is-tool">' + esc(t.badge || '무료') + '</span></div>' +
        '<div class="v4-tool-scope" style="border-top:0;padding-top:0">' + statusBadge + '</div>' +
        '<p class="v4-tool-one">' + esc(t.one || '') + '</p>' +
        '<div class="v4-tool-scope">' + esc(String(t.scope || '').slice(0, 160)) + '</div>' +
        '<div class="v4-tool-actions">' +
          engineBtn +
          (src ? '<a class="btn btn-sm ghost" href="' + src + '" target="_blank" rel="noopener noreferrer">공식 사이트 ↗</a>' : '') +
        '</div>' +
        '</article>';
    }).join('');
    if ($('#v4ToolEmpty')) $('#v4ToolEmpty').hidden = list.length > 0;
  }
  function recommendWithTool(id) {
    const tool = catalogTools().find((t) => t.id === id);
    if (!tool) return;
    switchView('studio');
    state.tool = tool.name;
    const topic = (tool.mission && tool.mission.title) ? tool.mission.title : (tool.name + ' 활용 콘텐츠');
    if ($('#v4Topic')) $('#v4Topic').value = topic;
    state.format = 'all';
    renderFormats();
    markFlow(2);
    setTimeout(() => runRecommend(topic), 80);
  }

  /* ─────────── 내 제작함 ─────────── */
  function renderArchiveNote() {
    const note = $('#v4ArchNote');
    if (!note) return;
    if (!state.user) {
      setStatus(note, '로그인하면 제작 결과물이 계정 보관함(KV)에 저장됩니다. 아래 [로그인]으로 시작하세요.', '');
    } else {
      setStatus(note, (state.user.name || '내 계정') + '의 보관함 · 결과물 ' + (state.archive ? state.archive.length : 0) + '건', '');
    }
  }
  async function loadArchive() {
    const wrap = $('#v4ArchList');
    if (!wrap) return;
    if (!state.user) {
      state.archive = null;
      renderArchiveNote();
      wrap.innerHTML = '<div class="v4-arch"><h4>로그인이 필요합니다</h4><p>제작한 블로그·카드뉴스·쇼츠·SNS·미니앱 결과물을 계정에 저장하고 다시 열 수 있습니다.</p><div class="v4-arch-actions"><button type="button" class="btn btn-sm btn-primary" id="v4ArchLogin">👤 로그인</button></div></div>';
      const btn = $('#v4ArchLogin');
      if (btn) btn.addEventListener('click', () => { switchView('studio'); toggleAuthPop(true); });
      return;
    }
    wrap.innerHTML = '<p class="v4-empty">보관함을 불러오는 중…</p>';
    const { data } = await callApi('/api/archive');
    if (!data.ok) {
      wrap.innerHTML = '<p class="v4-empty">' + esc(data.message || '보관함을 불러오지 못했습니다.') + '</p>';
      return;
    }
    state.archive = data.items || [];
    renderArchiveNote();
    if (!state.archive.length) {
      wrap.innerHTML = '<p class="v4-empty">아직 저장된 결과물이 없습니다. AI 콘텐츠 스튜디오에서 첫 결과물을 만들어 보세요.</p>';
      return;
    }
    wrap.innerHTML = state.archive.map((item) => {
      const fmt = FORMAT_MAP[item.format] || FORMAT_MAP.blog;
      return '<article class="v4-arch">' +
        '<div class="v4-result-badges"><span class="v4-badge is-fmt">' + fmt.emoji + ' ' + esc(fmt.label) + '</span>' +
        (item.provider ? '<span class="v4-badge is-ai">' + esc(engineShort(item.provider)) + '</span>' : '') + '</div>' +
        '<h4>' + esc(item.title) + '</h4>' +
        (item.summary ? '<p>' + esc(item.summary) + '</p>' : '') +
        '<div class="v4-arch-meta"><span>' + esc(fmtWhen(item.createdAt)) + '</span>' + (item.model ? '<span>' + esc(String(item.model).slice(0, 34)) + '</span>' : '') + '</div>' +
        '<div class="v4-arch-actions"><button type="button" class="btn btn-sm btn-primary" data-arch-open="' + esc(item.id) + '">열기</button>' +
        '<button type="button" class="btn btn-sm ghost" data-arch-del="' + esc(item.id) + '">삭제</button></div>' +
        '</article>';
    }).join('');
  }
  async function openArchiveItem(id) {
    const { data } = await callApi('/api/archive?id=' + encodeURIComponent(id));
    if (!data.ok || !data.item) { toast((data && data.message) || '열지 못했습니다.'); return; }
    const item = data.item;
    switchView('studio');
    state.result = Object.assign({}, item, {
      formatLabel: (FORMAT_MAP[item.format] || {}).label || item.format,
      saved: true,
      archiveId: item.id,
      mission: item.format === 'webapp' && item.content ? missionFromContent(item.content, item.card) : null,
    });
    renderResult(state.result);
    const result = $('#v4Result');
    if (result && result.scrollIntoView) result.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function missionFromContent(c, card) {
    return {
      title: (c && c.title) || '미니 웹앱',
      goal: (c && c.goal) || (card && card.summary) || (c && c.summary) || '',
      context: [c && c.context, c && c.deliverable, c && c.features ? '기능: ' + c.features.join(', ') : ''].filter(Boolean).join(' / '),
      audience: (card && card.audience) || '',
      deliverable: (c && c.deliverable) || '동작하는 미니 웹앱',
    };
  }
  async function deleteArchiveItem(id) {
    if (!window.confirm('이 결과물을 보관함에서 삭제할까요? 되돌릴 수 없습니다.')) return;
    const { data } = await callApi('/api/archive?id=' + encodeURIComponent(id), { method: 'DELETE' });
    if (data && data.ok) { toast('삭제했습니다.'); loadArchive(); }
    else toast((data && data.message) || '삭제하지 못했습니다.');
  }

  /* ─────────── 토스트 ─────────── */
  let toastTimer = null;
  function toast(text) {
    let el = $('#v4Toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'v4Toast';
      el.className = 'toast';
      el.setAttribute('role', 'status');
      document.body.appendChild(el);
    }
    el.textContent = text;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 3600);
  }

  /* ─────────── 이벤트 연결 ─────────── */
  function bind() {
    const nav = $('#mainNav');
    if (nav) {
      nav.addEventListener('click', (event) => {
        const btn = event.target.closest('.mainnav-btn');
        if (btn) switchView(btn.getAttribute('data-view'));
      });
    }

    /* 엔진 */
    ['#v4Engines', '#v4EnginesAll'].forEach((sel) => {
      const wrap = $(sel);
      if (!wrap) return;
      wrap.addEventListener('click', (event) => {
        const keyBtn = event.target.closest('[data-key-open]');
        if (keyBtn) { event.stopPropagation(); toggleKeyModal(true); focusKeyInput(keyBtn.getAttribute('data-key-open')); return; }
        const pick = event.target.closest('[data-engine-pick]');
        if (pick) { event.stopPropagation(); pickEngine(pick.getAttribute('data-engine-pick')); switchView('studio'); markFlow(2); return; }
        const card = event.target.closest('[data-engine]');
        if (card) pickEngine(card.getAttribute('data-engine'));
      });
      wrap.addEventListener('keydown', (event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        const card = event.target.closest('[data-engine]');
        if (!card) return;
        event.preventDefault();
        pickEngine(card.getAttribute('data-engine'));
      });
    });
    if ($('#v4SeeAllAi')) $('#v4SeeAllAi').addEventListener('click', () => switchView('ai'));
    if ($('#v4KeyBtn')) $('#v4KeyBtn').addEventListener('click', () => toggleKeyModal(true));
    if ($('#v4KeyBtn2')) $('#v4KeyBtn2').addEventListener('click', () => toggleKeyModal(true));
    if ($('#v4OpenKeys2')) $('#v4OpenKeys2').addEventListener('click', () => toggleKeyModal(true));
    if ($('#v4KeyClose')) $('#v4KeyClose').addEventListener('click', () => toggleKeyModal(false));
    if ($('#v4KeyDone')) $('#v4KeyDone').addEventListener('click', () => { toggleKeyModal(false); renderEngines(); });
    if ($('#v4KeyOverlay')) {
      $('#v4KeyOverlay').addEventListener('click', (event) => {
        if (event.target === $('#v4KeyOverlay')) toggleKeyModal(false);
        const save = event.target.closest('[data-key-save]');
        if (save) saveKey(save.getAttribute('data-key-save'));
        const test = event.target.closest('[data-key-test]');
        if (test) testKey(test.getAttribute('data-key-test'));
        const del = event.target.closest('[data-key-del]');
        if (del) deleteKey(del.getAttribute('data-key-del'));
      });
    }

    /* 포맷 · 추천 */
    const formats = $('#v4Formats');
    if (formats) formats.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-format]');
      if (btn) pickFormat(btn.getAttribute('data-format'));
    });
    const form = $('#v4Form');
    if (form) form.addEventListener('submit', (event) => { event.preventDefault(); runRecommend(); });
    if ($('#v4Tone')) $('#v4Tone').addEventListener('change', () => { state.tone = $('#v4Tone').value; saveSettings(); });

    /* 카드 선택 */
    const cards = $('#v4Cards');
    if (cards) cards.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-card]');
      if (!btn) return;
      const card = state.cards[Number(btn.getAttribute('data-card'))];
      if (card) produceCard(card);
    });

    /* 제작 실패 · 결과 도구 */
    if ($('#v4RetryOther')) $('#v4RetryOther').addEventListener('click', retryOther);
    if ($('#v4CopyBtn')) $('#v4CopyBtn').addEventListener('click', copyResult);
    if ($('#v4MdBtn')) $('#v4MdBtn').addEventListener('click', downloadMd);
    if ($('#v4AgainBtn')) $('#v4AgainBtn').addEventListener('click', () => {
      const step2 = $('#v4Step2');
      if (step2 && step2.scrollIntoView) step2.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => { const t = $('#v4Topic'); if (t) t.focus(); }, 300);
    });

    /* AI 목록 */
    const cats = $('#v4CatFilters');
    if (cats) cats.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-cat]');
      if (!btn) return;
      state.cat = btn.getAttribute('data-cat');
      renderTools();
    });
    if ($('#v4ToolSearch')) $('#v4ToolSearch').addEventListener('input', (event) => {
      state.q = String(event.target.value || '');
      renderTools();
    });
    const tools = $('#v4ToolList');
    if (tools) tools.addEventListener('click', (event) => {
      const engineBtn = event.target.closest('[data-tool-engine]');
      if (engineBtn) {
        pickEngine(engineBtn.getAttribute('data-tool-engine'));
        switchView('studio');
        markFlow(2);
        setTimeout(() => { const t = $('#v4Topic'); if (t) t.focus(); }, 200);
        return;
      }
      const btn = event.target.closest('[data-tool-rec]');
      if (btn) recommendWithTool(btn.getAttribute('data-tool-rec'));
    });

    /* 내 제작함 */
    if ($('#v4ArchRefresh')) $('#v4ArchRefresh').addEventListener('click', loadArchive);
    const arch = $('#v4ArchList');
    if (arch) arch.addEventListener('click', (event) => {
      const open = event.target.closest('[data-arch-open]');
      if (open) openArchiveItem(open.getAttribute('data-arch-open'));
      const del = event.target.closest('[data-arch-del]');
      if (del) deleteArchiveItem(del.getAttribute('data-arch-del'));
    });

    /* 로그인 */
    if ($('#v4AuthBtn')) $('#v4AuthBtn').addEventListener('click', (event) => { event.stopPropagation(); toggleAuthPop(); });
    if ($('#v4AuthPop')) $('#v4AuthPop').addEventListener('click', (event) => event.stopPropagation());
    $$('[data-v4-login]').forEach((btn) => btn.addEventListener('click', () => {
      location.href = '/api/auth/' + btn.getAttribute('data-v4-login');
    }));
    if ($('#v4GuestBtn')) $('#v4GuestBtn').addEventListener('click', guestLogin);
    if ($('#v4LogoutBtn')) $('#v4LogoutBtn').addEventListener('click', logout);
    document.addEventListener('click', (event) => {
      if (!event.target.closest('#v4AuthPop') && !event.target.closest('#v4AuthBtn')) toggleAuthPop(false);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        if (!$('#v4KeyOverlay').hidden) toggleKeyModal(false);
        else toggleAuthPop(false);
      }
    });
  }

  function focusKeyInput(id) {
    setTimeout(() => {
      const input = $('[data-key-input="' + id + '"]');
      if (input) {
        input.scrollIntoView({ block: 'center' });
        input.focus();
      }
    }, 60);
  }

  /* ─────────── 시작 ─────────── */
  function boot() {
    if (!$('#viewStudio')) return;
    loadSettings();
    if ($('#v4Topic')) $('#v4Topic').value = state.topic;
    if ($('#v4Tone')) $('#v4Tone').value = state.tone;
    renderFormats();
    bind();
    switchView(location.hash === '#studio' ? 'canvas' : 'studio');
    loadPool();
    loadMe();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  /* 다른 화면(4컷·빌드)에서 돌아올 수 있게 공개한다. */
  window.ACSContent = {
    view: switchView,
    recommend: runRecommend,
    state: () => ({ engine: state.engine, format: state.format, cards: state.cards.length, result: state.result ? state.result.format : null, user: state.user ? state.user.provider : null }),
    openKeys: () => toggleKeyModal(true),
    renderTools,
  };
})();
