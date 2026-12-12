'use strict';
/*
 * "Sóc và Phòng thiết kế ý tưởng AI" – trò chơi mô phỏng Bài 3 (lớp 4).
 * Luồng Đợt 6: Bảng ghép ý tưởng xuyên suốt (xem STORYBOARD.md).
 *   Phần A – cùng Sóc làm mẫu · Phần B – em tự ghép 2 ý tưởng (Q5) · Phần C – mở rộng (Q6).
 * Chỉ hai thao tác: chạm để chọn, điền chỗ trống. Không gọi dịch vụ AI nào.
 * Chữ học sinh nhập luôn hiển thị bằng textContent.
 * SCORM 1.2: chỉ báo completed khi xong Phần B (Q5). Phần C (Q6) ghi riêng ở
 * cmi.objectives.1. Không bao giờ gửi cmi.core.score.*.
 * Trong code, "ô" (slot) là miếng ghép của bảng; học sinh chỉ thấy chữ "miếng".
 */
(() => {
  const D = window.PHONG_Y_TUONG_DATA;
  const $ = id => document.getElementById(id);
  const KEY = 'ai4.bai3game.v1';
  const IDEA_KEY = 'ai4.idea.v1';
  const PAGES = 'https://tungmai510.github.io/KhoaHocAI_A3.4/';
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const MAX = 200;
  const A = D.partA, B = D.partB, C = D.partC, U = D.ui, S = D.scenes, BD = D.board;
  const PLACES = B.places;
  const PLACE_IDS = PLACES.map(p => p.id);
  const A2_FIT = A.a2.cards.filter(c => c.fit).map(c => c.id);
  const FIELDS = C.fields;
  const Q6_KEYS = FIELDS.map(f => f.key);
  const ASKS = C.askCards;
  const VIEWS = ['0', 'a', 'b', 'c', 'ho-so'];
  const SECTIONS = { '0': 'intro', a: 'part-a', b: 'part-b', c: 'part-c', 'ho-so': 'profile-view' };
  const THEMES = { '0': 'chao', a: 'm1', b: 'm2', c: 'm4', 'ho-so': 'hoso' };
  // Chỗ trống của từng miếng ghép, độ dài tối đa và số từ tối thiểu.
  const BLANKS = { problem: ['who', 'hard'], data: ['data'], support: ['support'], user: ['user'], usage: ['use', 'wrong'] };
  const BLANK_MAX = { who: 40, hard: 120, data: 140, support: 140, user: 60, use: 90, wrong: 90 };
  const BLANK_MIN = { who: 1, hard: 2, data: 2, support: 2, user: 1, use: 2, wrong: 2 };
  const BLOCKED_MSG = U.storageBlocked;
  // Ghép chữ giao diện: t('Bước {n}/{total}', { n: 1, total: 3 }).
  const t = (text, vars = {}) => String(text).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));

  /* ---------- Tiện ích ---------- */
  function el(tag, props = {}, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(props)) {
      if (key === 'class') node.className = value;
      else if (key === 'text') node.textContent = value;
      else if (key === 'type' || key === 'id' || key === 'rows' || key === 'maxLength' || key === 'placeholder') node[key] = value;
      else node.setAttribute(key, value);
    }
    node.append(...children);
    return node;
  }
  // Hình minh họa: <svg><use href="#art-…"></svg>, chỉ dùng tên có sẵn trong index.html.
  function art(name, cls = '') {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    if (cls) svg.setAttribute('class', cls);
    const use = document.createElementNS(SVG_NS, 'use');
    use.setAttribute('href', '#art-' + name);
    svg.append(use);
    return svg;
  }
  function msg(node, text, ok = true) { node.textContent = text; node.classList.toggle('wrong', !ok); }
  function say(text) { $('soc-say').textContent = text || ''; }
  function progress(main, sub) {
    const label = $('progress-label');
    label.replaceChildren();
    if (main) label.append(el('b', { text: main }));
    if (sub) label.append(document.createTextNode(' · ' + sub));
  }
  function focusEl(node) {
    if (!node) return;
    node.focus({ preventScroll: true });
    const top = node.getBoundingClientRect().top;
    if (top < 60 || top > innerHeight - 40) node.scrollIntoView({ block: 'nearest' });
  }
  const str = (value, max = MAX) => (typeof value === 'string' ? value.slice(0, max) : '');
  function shuffle(list) {
    const out = list.slice();
    for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
    return out;
  }
  function fold(text) {
    return String(text).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd')
      .replace(/[^a-z0-9]+/g, ' ').trim();
  }
  function tokens(text) { return String(text).toLowerCase().normalize('NFC').split(/[^\p{L}\p{N}]+/u).filter(Boolean); }
  function hasPhrase(text, phrase) { return (' ' + tokens(text).join(' ') + ' ').includes(' ' + tokens(phrase).join(' ') + ' '); }
  function wordCount(text) { return tokens(text).length; }
  function similarity(a, b) {
    const X = new Set(fold(a).split(' ').filter(w => w.length > 1)), Y = new Set(fold(b).split(' ').filter(w => w.length > 1));
    if (!X.size || !Y.size) return 0;
    let same = 0;
    X.forEach(w => { if (Y.has(w)) same++; });
    return same / (X.size + Y.size - same);
  }

  /* ---------- Ghép câu từ khung và chỗ trống ---------- */
  // Bỏ phần em gõ trùng với khung câu (ví dụ "bạn …", "AI học từ …") để không thành "Bạn bạn".
  const LEADS = { who: ['bạn'], hard: ['gặp khó khi', 'khó khi', 'khi'], data: ['máy học từ', 'ai học từ', 'học từ'], support: ['máy giúp', 'ai giúp', 'giúp'], user: [], use: ['bạn ấy', 'người dùng'], wrong: ['nếu máy sai'] };
  const TAILS = { user: ['dùng lời máy gợi ý', 'dùng kết quả của máy', 'dùng kết quả'] };
  function part(value, key) {
    let text = String(value || '').replace(/\s+/g, ' ').trim().replace(/[\s.!?…,;:]+$/u, '').trim();
    for (const lead of LEADS[key] || []) {
      const re = new RegExp('^' + lead + '(?:[\\s,:]+|$)', 'iu');
      if (re.test(text)) { text = text.replace(re, '').trim(); break; }
    }
    for (const tail of TAILS[key] || []) {
      const re = new RegExp('\\s+' + tail + '$', 'iu');
      if (re.test(text)) { text = text.replace(re, '').trim(); break; }
    }
    return text;
  }
  const cap = text => (text ? text.charAt(0).toLocaleUpperCase('vi') + text.slice(1) : text);
  const blankOK = (value, key) => wordCount(part(value, key)) >= BLANK_MIN[key];
  const COMPOSE = {
    problem: p => `Bạn ${part(p.who, 'who')} gặp khó khi ${part(p.hard, 'hard')}.`,
    data: p => `Máy học từ ${part(p.data, 'data')}.`,
    support: p => `Máy giúp ${part(p.support, 'support')}.`,
    user: p => cap(part(p.user, 'user')),
    usage: p => `Bạn ấy ${part(p.use, 'use')}. Nếu máy sai, ${part(p.wrong, 'wrong')}.`
  };
  // Câu của một miếng; rỗng khi chỗ trống chưa đủ.
  function compose(piece, parts) {
    return BLANKS[piece].every(k => blankOK(parts[k], k)) ? COMPOSE[piece](parts).slice(0, MAX) : '';
  }
  // Cho bộ kiểm thử: ghép mọi tổ hợp thẻ gợi ý bằng đúng hàm của trò chơi.
  window.PHONG_Y_TUONG_COMPOSE = Object.freeze({ compose: (piece, parts) => COMPOSE[piece](parts), part });

  /* ---------- Trạng thái ---------- */
  function blankParts() { return { who: '', hard: '', data: '', support: '' }; }
  function blankIdea() { return { place: '', parts: blankParts(), problem: '', data: '', support: '', done: false, hint: false }; }
  function fresh() {
    return {
      v: 2, view: '0', sound: false,
      a: { step: 1, a1: false, a2: [], a3: false, trap: null },
      b: { idea: 0, step: 0, revise: false },
      ideas: [blankIdea(), blankIdea()],
      q5Done: false,
      q6: { index: null, step: 1, parts: { user: '', use: '', wrong: '' }, problem: '', data: '', result: '', user: '', usage: '', askIndex: 0, revision: null, done: false }
    };
  }
  const aDone = s => s.a.a1 && A2_FIT.every(id => s.a.a2.includes(id)) && s.a.a3;
  const ideaFull = i => !!(i.problem && i.data && i.support);
  function unlocked(s, view) {
    if (view === '0' || view === 'a') return true;
    if (view === 'b') return aDone(s) || s.q5Done;
    if (view === 'c' || view === 'ho-so') return s.q5Done;
    return false;
  }
  const intIn = (v, lo, hi, d) => (Number.isInteger(v) && v >= lo && v <= hi ? v : d);
  function readQ6(s, q) {
    if (!q || typeof q !== 'object') return;
    s.q6.index = q.index === 0 || q.index === 1 ? q.index : null;
    Q6_KEYS.forEach(k => { s.q6[k] = str(q[k]); });
    if (q.parts && typeof q.parts === 'object') ['user', 'use', 'wrong'].forEach(k => { s.q6.parts[k] = str(q.parts[k], BLANK_MAX[k]); });
    s.q6.step = intIn(q.step, 1, 4, s.q6.index === null ? 1 : 2);
    s.q6.askIndex = Number.isInteger(q.askIndex) && q.askIndex >= 0 ? q.askIndex % ASKS.length : 0;
    const r = q.revision;
    if (r && typeof r === 'object' && Q6_KEYS.includes(r.field)) {
      s.q6.revision = { field: r.field, question: str(r.question, 300), before: str(r.before), after: str(r.after) };
    }
    s.q6.done = q.done === true && !!s.q6.revision && s.q6.index !== null && s.q5Done;
  }
  // Đọc bản lưu (v2) hoặc chuyển bản lưu cũ (v1, luồng 4 màn) mà không mất phiếu đã làm.
  function normalize(raw) {
    if (!raw || typeof raw !== 'object' || (raw.v !== 1 && raw.v !== 2)) return null;
    const s = fresh();
    s.sound = raw.sound === true;
    if (Array.isArray(raw.ideas)) {
      s.ideas = [0, 1].map(i => {
        const a = raw.ideas[i] && typeof raw.ideas[i] === 'object' ? raw.ideas[i] : {};
        const idea = blankIdea();
        idea.problem = str(a.problem); idea.data = str(a.data); idea.support = str(a.support);
        if (raw.v === 2) {
          idea.place = PLACE_IDS.includes(a.place) || a.place === 'cu' ? a.place : '';
          if (a.parts && typeof a.parts === 'object') Object.keys(idea.parts).forEach(k => { idea.parts[k] = str(a.parts[k], BLANK_MAX[k]); });
          idea.done = a.done === true && ideaFull(idea);
          idea.hint = a.hint === true;
        } else {
          idea.place = ideaFull(idea) ? 'cu' : '';
          idea.done = ideaFull(idea);
        }
        return idea;
      });
    }
    s.q5Done = raw.q5Done === true && s.ideas.every(ideaFull);
    readQ6(s, raw.q6);
    if (raw.v === 2 && raw.a && typeof raw.a === 'object') {
      s.a.step = intIn(raw.a.step, 1, 4, 1);
      s.a.a1 = raw.a.a1 === true;
      s.a.a2 = Array.isArray(raw.a.a2) ? A2_FIT.filter(id => raw.a.a2.includes(id)) : [];
      s.a.a3 = raw.a.a3 === true && s.a.a1;
      s.a.trap = ['data', 'narrow', 'skip'].includes(raw.a.trap) ? raw.a.trap : null;
    }
    if (raw.v === 1 && raw.m2 && (raw.m2.trapFix === 'data' || raw.m2.trapFix === 'narrow')) s.a.trap = raw.m2.trapFix;
    // Đã nộp Q5 thì phần làm mẫu coi như đã xong.
    if (s.q5Done) Object.assign(s.a, { a1: true, a2: A2_FIT.slice(), a3: true, trap: s.a.trap || 'skip' });
    if (raw.v === 2 && raw.b && typeof raw.b === 'object') s.b = { idea: intIn(raw.b.idea, 0, 1, 0), step: intIn(raw.b.step, 0, 4, 0), revise: raw.b.revise === true };
    // Bản lưu cũ dùng '3'/'4'/'q5'/'q6' cho các màn phiếu.
    const OLD = { '3': 'b', '4': 'c', q5: 'ho-so', q6: 'ho-so', '1': 'a', '2': 'a' };
    const view = raw.v === 1 ? (OLD[raw.view] || raw.view) : raw.view;
    s.view = VIEWS.includes(view) && unlocked(s, view) ? view : (unlocked(s, 'b') ? 'b' : (s.a.a1 ? 'a' : '0'));
    if (s.view === 'b' && s.b.step > 0 && !s.ideas[s.b.idea].place) s.b.step = 0;
    return s;
  }

  /* ---------- localStorage (có thể bị chặn, hỏng hoặc trống) ---------- */
  let storageBlocked = false;
  function load() {
    let raw = null;
    try { raw = localStorage.getItem(KEY); }
    catch (_) { storageBlocked = true; $('storage-status').textContent = BLOCKED_MSG; return null; }
    if (raw === null) return null;
    try { const s = normalize(JSON.parse(raw)); if (s) return s; } catch (_) { /* hỏng: bắt đầu lại */ }
    $('storage-status').textContent = U.storageBroken;
    try { localStorage.removeItem(KEY); } catch (_) { /* bỏ qua */ }
    return null;
  }
  function persist() {
    if (storageBlocked) return;
    try { localStorage.setItem(KEY, JSON.stringify(state)); }
    catch (_) { storageBlocked = true; $('storage-status').textContent = BLOCKED_MSG; }
  }
  // Ghi tương thích cho Bài 4 (lesson4.js đọc version, problem, data, support).
  function writeIdea() {
    if (storageBlocked) return;
    const ideas = state.ideas.map(a => ({ problem: a.problem, data: a.data, support: a.support }));
    const q = state.q6;
    const record = q.done
      ? { version: 1, problem: q.problem, data: q.data, support: q.result, source: 'Q6', ideas,
          expanded: { index: q.index, problem: q.problem, data: q.data, result: q.result, user: q.user } }
      : { version: 1, problem: ideas[0].problem, data: ideas[0].data, support: ideas[0].support, source: 'Q5', ideas, expanded: null };
    try { localStorage.setItem(IDEA_KEY, JSON.stringify(record)); } catch (_) { /* Bài 4 vẫn có ý tưởng mẫu */ }
  }

  /* ---------- SCORM 1.2 (theo cách tìm API của quay-mon-ngon) ---------- */
  const lms = (() => {
    function findAPI(w) {
      for (let depth = 0; w && depth < 12; depth++) {
        try { if (w.API) return w.API; if (w.parent === w) break; w = w.parent; } catch (_) { break; }
      }
      return null;
    }
    let api = null;
    try { api = findAPI(window) || findAPI(window.opener); } catch (_) { api = null; }
    let connected = false;
    try { connected = !!api && String(api.LMSInitialize('')) === 'true'; } catch (_) { connected = false; }
    let writable = false, saved = null, completed = false, finished = false;
    if (connected) {
      try {
        writable = api.LMSGetValue('cmi.core.lesson_mode') === 'normal';
        const status = api.LMSGetValue('cmi.core.lesson_status');
        completed = status === 'completed' || status === 'passed';
        const raw = api.LMSGetValue('cmi.suspend_data');
        if (raw) saved = normalize(JSON.parse(raw));
      } catch (_) { saved = null; }
    }
    // SCORM 1.2 giới hạn suspend_data 4096 ký tự. Khi quá dài, cắt dần chữ trong
    // bản sao gửi LMS, nhưng không xoá ý tưởng và giữ nguyên trạng thái hoàn thành.
    function clipped(s, n) {
      const cut = value => (typeof value === 'string' ? value.slice(0, n) : value);
      const cutAll = obj => Object.fromEntries(Object.entries(obj || {}).map(([k, v]) => [k, cut(v)]));
      const copy = JSON.parse(JSON.stringify(s));
      copy.ideas = copy.ideas.map(a => ({ ...a, problem: cut(a.problem), data: cut(a.data), support: cut(a.support), parts: cutAll(a.parts) }));
      Q6_KEYS.forEach(k => { copy.q6[k] = cut(copy.q6[k]); });
      copy.q6.parts = cutAll(copy.q6.parts);
      if (copy.q6.revision) for (const k of ['question', 'before', 'after']) copy.q6.revision[k] = cut(copy.q6.revision[k]);
      return JSON.stringify(copy);
    }
    function suspend(s) {
      let out = '';
      for (const n of [MAX, 160, 120, 80, 60, 40, 20, 8]) {
        out = clipped(s, n);
        if (out.length <= 4000) break;
      }
      return out;
    }
    function sync(s) {
      if (!connected || !writable || finished) return;
      if (s.q5Done) completed = true;
      const q6Status = s.q6.done ? 'completed' : (s.q6.index !== null ? 'incomplete' : 'not attempted');
      const values = [
        ['cmi.core.lesson_location', 'man-' + s.view],
        ['cmi.core.lesson_status', completed ? 'completed' : 'incomplete'],
        ['cmi.core.exit', completed ? '' : 'suspend'],
        ['cmi.objectives.0.id', 'Q5-cot-loi'],
        ['cmi.objectives.0.status', completed ? 'completed' : 'incomplete'],
        ['cmi.objectives.1.id', 'Q6-mo-rong'],
        ['cmi.objectives.1.status', q6Status],
        ['cmi.suspend_data', suspend(s)]
      ];
      let ok = true;
      try {
        for (const [key, value] of values) ok = String(api.LMSSetValue(key, value)) === 'true' && ok;
        ok = String(api.LMSCommit('')) === 'true' && ok;
      } catch (_) { ok = false; }
      $('sync-status').textContent = ok ? '' : U.syncFail;
    }
    function finish() {
      if (!connected || finished) return;
      finished = true;
      try { api.LMSFinish(''); } catch (_) { /* bỏ qua */ }
    }
    return { connected, saved, sync, finish };
  })();

  const local = load();
  let state = lms.saved || local || fresh();
  function commit() { persist(); lms.sync(state); }

  /* ---------- Âm thanh "tách" bằng WebAudio (mặc định Tắt) ---------- */
  let audio = null;
  function tick(high = false) {
    if (!state.sound) return;
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      const osc = audio.createOscillator(), gain = audio.createGain(), now = audio.currentTime;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(high ? 1320 : 880, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.12, now + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
      osc.connect(gain).connect(audio.destination);
      osc.start(now);
      osc.stop(now + 0.07);
    } catch (_) { /* máy không hỗ trợ âm thanh */ }
  }
  function renderSound() {
    const button = $('sound');
    const on = state.sound;
    button.setAttribute('aria-pressed', String(on));
    button.querySelector('use').setAttribute('href', on ? '#i-sound-on' : '#i-sound-off');
    const text = button.querySelector('.sound-text');
    text.replaceChildren(el('span', { class: 'sound-pre', text: 'Âm thanh: ' }), el('span', { class: 'sound-state', text: on ? 'Bật' : 'Tắt' }));
  }
  $('sound').addEventListener('click', () => {
    state.sound = !state.sound;
    renderSound();
    persist();
    tick(true);
  });

  /* ---------- Bảng ghép ý tưởng ---------- */
  // Nội dung bảng theo cảnh đang mở. id đổi = bảng mới (không nhấp sáng lúc mới vẽ).
  function boardModel() {
    const v = state.view;
    const slots3 = BD.slots.slice(0, 3);
    if (v === '0') return { id: 'start', title: BD.titles.start, slots: slots3.map(s => ({ ...s, text: '' })) };
    if (v === 'a') {
      const texts = { problem: state.a.a1 ? A.a1.fill : '', data: A2_FIT.every(id => state.a.a2.includes(id)) ? A.a2.fill : '', support: state.a.a3 ? A.a3.fill : '' };
      return { id: 'a', title: BD.titles.sample, slots: slots3.map(s => ({ ...s, text: texts[s.key] })) };
    }
    if (v === 'b') {
      const i = state.b.idea, idea = state.ideas[i], step = state.b.step, all = state.b.revise || step >= 4;
      return { id: 'b' + i, title: t(BD.titles.idea, { n: i + 1 }), slots: slots3.map((s, k) => ({ ...s, text: all || k < step ? idea[s.key] : '', full: !!idea[s.key] })) };
    }
    if (v === 'c') {
      const q = state.q6, chosen = q.index !== null;
      const texts = { problem: q.problem, data: q.data, support: q.result, user: q.user };
      return { id: 'c' + q.index, title: chosen ? t(BD.titles.wide, { n: q.index + 1 }) : BD.titles.start,
        slots: BD.slots.map(s => ({ ...s, text: chosen ? texts[s.key] : '' })), usage: chosen ? q.usage : '' };
    }
    return null;
  }
  let boardId = null, boardPrev = {};
  function slotNodes(li, slot, n) {
    li.replaceChildren(
      el('span', { class: 'slot-head' }, el('span', { class: 'slot-n', 'aria-hidden': 'true', text: n }), el('span', { class: 'slot-label', text: slot.label }), el('span', { class: 'slot-mark', 'aria-hidden': 'true' })),
      el('span', { class: 'slot-state sr' }),
      el('p', { class: 'slot-text' }));
  }
  function fillSlot(li, text, lit) {
    const filled = !!text;
    li.classList.toggle('filled', filled);
    li.querySelector('.slot-mark').textContent = filled ? '✓' : '';
    li.querySelector('.slot-state').textContent = filled ? ' (đã ghép)' : ' (chưa ghép)';
    li.querySelector('.slot-text').textContent = filled ? text : BD.empty;
    if (filled) li.title = text; else li.removeAttribute('title');
    if (lit) {
      li.classList.remove('lit');
      void li.offsetWidth;
      li.classList.add('lit');
      setTimeout(() => li.classList.remove('lit'), 1400);
    }
  }
  function renderBoard() {
    const m = boardModel();
    const board = $('board');
    board.hidden = !m;
    if (!m) { boardId = null; return; }
    const isNew = m.id !== boardId;
    const all = m.slots.concat(m.usage !== undefined ? [{ key: 'usage', label: BD.usage.label, short: BD.usage.short, text: m.usage }] : []);
    if (isNew) {
      boardId = m.id;
      boardPrev = {};
      $('board-slots').replaceChildren(...m.slots.map((s, i) => {
        const li = el('li', { class: 'slot', 'data-slot': s.key });
        slotNodes(li, s, String(i + 1));
        return li;
      }));
      const usage = $('board-usage');
      usage.hidden = m.usage === undefined;
      if (m.usage !== undefined) slotNodes(usage, { label: BD.usage.label }, '+');
      board.classList.toggle('four', m.slots.length === 4);
    }
    $('board-title').textContent = m.title;
    const lit = [], litKeys = [];
    all.forEach(s => {
      const li = s.key === 'usage' ? $('board-usage') : $('board-slots').querySelector(`[data-slot="${s.key}"]`);
      const full = s.full !== undefined ? s.full : !!s.text;
      const becameFull = !isNew && !!s.text && !boardPrev[s.key];
      fillSlot(li, s.text, becameFull);
      if (becameFull) { lit.push(s.key === 'usage' ? BD.usage.short.toLowerCase() : s.label.replace(/\?$/, '')); litKeys.push(s.key); }
      boardPrev[s.key] = full;
    });
    if (lit.length) $('board-live').textContent = t(BD.live, { label: lit.join(', ') });
    // Dải ở màn hẹp: nhãn ngắn của 3 miếng (4 ở Phần C) và dấu ✓ cho miếng đã xong.
    const strip = $('board-strip');
    strip.replaceChildren(...m.slots.map(s => el('span', { class: 'strip-item' + (s.text ? ' done' : '') + (litKeys.includes(s.key) ? ' lit' : ''), 'data-strip': s.key },
      document.createTextNode(s.short), el('span', { class: 'strip-mark', 'aria-hidden': 'true', text: s.text ? ' ✓' : '' }),
      el('span', { class: 'sr', text: s.text ? ' (đã ghép), ' : ' (chưa ghép), ' }))),
    el('span', { class: 'strip-open', text: board.classList.contains('open') ? BD.close : BD.open }));
  }
  $('board-strip').addEventListener('click', () => {
    const open = !$('board').classList.contains('open');
    $('board').classList.toggle('open', open);
    $('board-strip').setAttribute('aria-expanded', String(open));
    $('board-strip').querySelector('.strip-open').textContent = open ? BD.close : BD.open;
  });

  /* ---------- Điều hướng giữa các cảnh ---------- */
  let started = false;
  function wipe() {
    const layer = $('wipe');
    layer.classList.remove('go');
    void layer.offsetWidth;
    layer.classList.add('go');
  }
  function setWide(wide) { $('stage').classList.toggle('wide', wide); if (!wide) $('stage').classList.remove('ask-wide'); }
  function go(view, focus = true) {
    if (!unlocked(state, view)) return;
    const changed = state.view !== view;
    state.view = view;
    for (const [v, id] of Object.entries(SECTIONS)) $(id).hidden = v !== view;
    document.body.dataset.theme = THEMES[view];
    document.body.dataset.view = view;
    setWide(view === 'ho-so');
    RENDER[view](focus);
    updateSteps();
    commit();
    if (started && changed) wipe();
    started = true;
  }
  function updateSteps() {
    const current = { '0': null, a: 'a', b: 'b', c: 'c', 'ho-so': state.q6.done ? 'c' : 'b' }[state.view];
    const stars = { a: aDone(state), b: state.q5Done, c: state.q6.done };
    const opens = { a: true, b: unlocked(state, 'b'), c: state.q5Done };
    document.querySelectorAll('[data-goto]').forEach(button => {
      const step = button.dataset.goto;
      button.disabled = !opens[step];
      if (step === current) button.setAttribute('aria-current', 'step'); else button.removeAttribute('aria-current');
      button.querySelector('.star').hidden = !stars[step];
      button.querySelector('.star-sr').hidden = !stars[step];
    });
  }
  document.querySelectorAll('[data-goto]').forEach(button => button.addEventListener('click', () => {
    const step = button.dataset.goto;
    if (step === 'b') go(state.q5Done ? 'ho-so' : 'b');
    else if (step === 'c') go(state.q6.done ? 'ho-so' : 'c');
    else go(step);
  }));
  // Hiện một cảnh trong phần đang mở; đặt lời giao việc và dòng "Vì sao?".
  function showScene(sectionId, n, focus = true) {
    const section = $(sectionId);
    let shown = null;
    section.querySelectorAll('.scene').forEach(s => { s.hidden = s.dataset.scene !== String(n); if (!s.hidden) shown = s; });
    $('b-nudge').hidden = true;
    if (focus && shown) focusEl(shown.querySelector('h1'));
    return shown;
  }
  // Chữ giao việc và "Vì sao?" lấy từ data.js.
  Object.entries(S).forEach(([key, scene]) => {
    if (scene.task && $(key + '-task')) $(key + '-task').textContent = scene.task;
    if (scene.term && $(key + '-term')) $(key + '-term').textContent = scene.term;
    const why = document.querySelector(`[data-why="${key}"]`);
    if (why && scene.why) why.textContent = scene.why;
  });
  $('intro-lead').textContent = S.intro.lead;
  $('intro-goal').textContent = S.intro.goal;
  $('b4-check').textContent = S.b4.check;

  /* ---------- Màn chào ---------- */
  function renderIntro() { say(D.soc['0']); progress('', ''); renderBoard(); }
  $('start').addEventListener('click', () => { tick(); go('a'); });

  /* ---------- Thẻ lật (chọn một trong nhiều) ---------- */
  // Mặt trước: hình + câu. Mặt sau: câu gốc + nhận định + lý do. Trình đọc màn hình đọc mặt đang thấy.
  function flipCard(item, attrs, onPick) {
    const back = el('span', { class: 'face back', 'aria-hidden': 'true' });
    const front = el('span', { class: 'face front' }, el('span', { class: 'ic' }, art(item.art || 'robot')), el('span', {}, el('span', { class: 'choice-main', text: item.text })));
    const showFace = flipped => { front.setAttribute('aria-hidden', String(flipped)); back.setAttribute('aria-hidden', String(!flipped)); };
    const button = el('button', { type: 'button', class: 'opt', 'aria-pressed': 'false', ...attrs }, el('span', { class: 'flip-inner' }, front, back));
    const ok = item.correct !== undefined ? item.correct : item.fit;
    button.flip = (neutral = false) => {
      const verdict = neutral ? U.whyNot : (ok ? U.right : U.wrong);
      back.replaceChildren(el('span', { class: 'orig', text: item.text }),
        el('span', { class: 'reason' }, el('strong', { text: (ok && !neutral ? '✓ ' : '') + verdict }), document.createTextNode(' ' + item.why)));
      button.classList.add('flipped');
      button.classList.toggle('is-wrong', !ok);
      button.setAttribute('aria-pressed', 'true');
      showFace(true);
    };
    button.unflip = () => { button.classList.remove('flipped'); button.setAttribute('aria-pressed', 'false'); showFace(false); };
    button.addEventListener('click', () => {
      tick(ok);
      // Bấm lại thẻ sai đã lật thì lật về mặt trước để đọc lại.
      if (button.classList.contains('flipped') && !ok) { button.unflip(); return; }
      button.flip();
      onPick(item, ok, button);
    });
    return button;
  }

  /* ---------- PHẦN A · Cùng Sóc làm mẫu ---------- */
  function showA(step, focus = true) {
    state.a.step = step;
    showScene('part-a', step, focus);
    progress(U.partA, step <= 3 ? t(U.step, { n: step, total: 3 }) : U.stepTrap);
    ({ 1: renderA1, 2: renderA2, 3: renderA3, 4: renderA4 })[step]();
    renderBoard();
    persist();
  }
  function renderA(focus) { showA(state.a.step, focus); }
  function renderA1() {
    say(D.soc.a1);
    $('a1-situation').textContent = A.a1.situation;
    msg($('a1-feedback'), '');
    const box = $('a1-choices');
    // Xáo thứ tự hiển thị; data-a1 vẫn là chỉ số trong data.js.
    box.replaceChildren(...shuffle(A.a1.choices.map((c, i) => [c, i])).map(([choice, i]) =>
      flipCard(choice, { 'data-a1': String(i), 'data-kind': choice.kind }, (item, ok) => {
        msg($('a1-feedback'), (ok ? U.right : U.wrong) + ' ' + item.why, ok);
        if (!ok) return;
        // Sau khi chọn đúng: thẻ sai đã lật đổi sang giọng trung tính.
        box.querySelectorAll('.opt.flipped.is-wrong').forEach(b => b.flip(true));
        state.a.a1 = true;
        $('a1-next').hidden = false;
        renderBoard();
        commit();
      })));
    if (state.a.a1) box.querySelector(`[data-a1="${A.a1.choices.findIndex(c => c.correct)}"]`).flip();
    $('a1-next').hidden = !state.a.a1;
  }
  function a2Count() {
    const n = A2_FIT.filter(id => state.a.a2.includes(id)).length, need = A2_FIT.length;
    // Hiện "✓ 2/3"; trình đọc màn hình đọc "Đã chọn 2/3".
    $('a2-count').replaceChildren(el('span', { 'aria-hidden': 'true', text: '✓ ' + n + '/' + need }), el('span', { class: 'sr', text: t(U.picked, { n, need }) }));
    return n === need;
  }
  function renderA2() {
    say(D.soc.a2);
    msg($('a2-feedback'), '');
    const box = $('a2-cards');
    box.replaceChildren(...A.a2.cards.map(card => flipCard(card, { 'data-a2': card.id }, (item, ok) => {
      msg($('a2-feedback'), (ok ? U.right : U.wrong) + ' ' + item.why, ok);
      if (!ok) return;
      if (!state.a.a2.includes(item.id)) state.a.a2.push(item.id);
      const done = a2Count();
      $('a2-next').hidden = !done;
      renderBoard();
      commit();
    })));
    state.a.a2.forEach(id => box.querySelector(`[data-a2="${id}"]`)?.flip());
    $('a2-next').hidden = !a2Count();
  }
  function wholeA() { return [A.a1.fill, A.a2.fill, A.a3.fill].join(' '); }
  function renderA3() {
    say(state.a.a3 ? D.soc.a3done : D.soc.a3);
    msg($('a3-feedback'), '');
    $('a3-whole-title').textContent = U.wholeTitle;
    $('a3-whole-text').textContent = wholeA();
    const box = $('a3-choices');
    box.replaceChildren(...shuffle(A.a3.choices.map((c, i) => [c, i])).map(([choice, i]) =>
      flipCard(choice, { 'data-a3': String(i) }, (item, ok) => {
        msg($('a3-feedback'), (ok ? U.right : U.wrong) + ' ' + item.why, ok);
        if (!ok) return;
        box.querySelectorAll('.opt.flipped.is-wrong').forEach(b => b.flip(true));
        state.a.a3 = true;
        $('a3-whole').hidden = false;
        $('a3-next').hidden = false;
        say(D.soc.a3done);
        renderBoard();
        updateSteps();
        commit();
      })));
    if (state.a.a3) box.querySelector(`[data-a3="${A.a3.choices.findIndex(c => c.correct)}"]`).flip();
    $('a3-whole').hidden = !state.a.a3;
    $('a3-next').hidden = !state.a.a3;
  }
  function renderA4() {
    say(D.soc.a4);
    const T = A.trap;
    $('a4-situation').textContent = T.situation;
    $('a4-takeaway').textContent = T.takeaway;
    msg($('a4-feedback'), '');
    const solved = state.a.trap === 'data' || state.a.trap === 'narrow';
    $('a4-takeaway').hidden = !solved;
    const box = $('a4-choices');
    box.replaceChildren(...T.options.map(option => {
      const button = el('button', { type: 'button', class: 'choice', 'data-trap': option.id, 'aria-pressed': String(state.a.trap === option.id), text: option.text });
      button.addEventListener('click', () => {
        tick(option.correct);
        box.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
        msg($('a4-feedback'), (option.correct ? U.right : U.wrong) + ' ' + option.why, option.correct);
        if (!option.correct) return;
        state.a.trap = option.id;
        $('a4-takeaway').hidden = false;
        $('a4-skip').hidden = true;
        $('a4-next').hidden = false;
        commit();
      });
      return button;
    }));
    $('a4-skip').hidden = solved;
    $('a4-next').hidden = !solved;
  }
  $('a1-next').addEventListener('click', () => { wipe(); showA(2); });
  $('a2-next').addEventListener('click', () => { wipe(); showA(3); });
  $('a3-next').addEventListener('click', () => { wipe(); showA(4); });
  function toPartB() {
    if (!state.a.trap) state.a.trap = 'skip';
    if (!state.q5Done && state.ideas[0].place === '') state.b = { idea: 0, step: 0, revise: false };
    go('b');
  }
  $('a4-skip').addEventListener('click', toPartB);
  $('a4-next').addEventListener('click', toPartB);

  /* ---------- PHẦN B · Em tự ghép 2 ý tưởng ---------- */
  const placeOf = idea => PLACES.find(p => p.id === idea.place && p.chips) || PLACES.find(p => p.reusable);
  const curIdea = () => state.ideas[state.b.idea];
  function showB(step, focus = true) {
    state.b.step = step;
    const scene = showScene('part-b', step, focus);
    progress(t(U.partB, { n: state.b.idea + 1 }), step === 0 ? U.stepPlace : step === 4 ? U.stepCheck : t(U.step, { n: step, total: 3 }));
    setWide(step === 0);
    ({ 0: renderB0, 1: () => renderFrame('b1'), 2: () => renderFrame('b2'), 3: () => renderFrame('b3'), 4: renderB4 })[step]();
    renderBoard();
    persist();
    return scene;
  }
  function renderB(focus) { showB(state.b.step, focus); }
  function renderB0() {
    const i = state.b.idea, other = state.ideas[1 - i];
    say(i === 0 ? D.soc.b0 : D.soc.b0second);
    msg($('b0-feedback'), '');
    const list = $('places'), marks = $('markers');
    list.replaceChildren();
    marks.replaceChildren();
    PLACES.forEach((p, k) => {
      const usedByOther = !p.reusable && other.place === p.id && (other.done || i === 1);
      const button = el('button', { type: 'button', class: 'hotspot' + (curIdea().place === p.id ? ' solved' : ''), 'data-place': p.id },
        el('span', { class: 'num', 'aria-hidden': 'true', text: String(k + 1) }), art(p.art), el('span', { class: 'label', text: p.label }));
      if (usedByOther) {
        button.disabled = true;
        button.append(el('span', { class: 'done', 'aria-hidden': 'true', text: '✓' }), el('span', { class: 'sr', text: ' ' + U.usedFor.replace('✓ ', 'đã dùng cho ').toLowerCase() }));
      }
      button.addEventListener('click', () => pickPlace(p, button));
      list.append(button);
      if (p.x !== undefined) {
        const mark = el('span', { 'data-marker': p.id, text: String(k + 1), class: usedByOther ? 'used' : '' });
        mark.style.left = p.x + '%';
        mark.style.top = p.y + '%';
        if (!usedByOther) mark.addEventListener('click', () => pickPlace(p, button));
        marks.append(mark);
      }
    });
  }
  function pickPlace(p, button) {
    tick();
    if (p.noAI) {
      // Vườn trường: việc này không cần AI.
      say(D.soc.vuon);
      msg($('b0-feedback'), D.soc.vuon, false);
      button.classList.add('no-ai');
      return;
    }
    const idea = curIdea();
    // Đổi chỗ thì ghép lại từ đầu (thẻ gợi ý theo chỗ mới). Phiếu Q5 được ghi lại khi em xong ý tưởng.
    if (idea.place !== p.id) Object.assign(idea, { place: p.id, parts: blankParts(), problem: '', data: '', support: '', done: false, hint: false });
    state.b.revise = false;
    wipe();
    showB(1);
    commit();
  }
  // Khung câu: chỗ trống (input) + thẻ gợi ý cho chỗ trống đang điền.
  const SCENE_BLANKS = { b1: ['who', 'hard'], b2: ['data'], b3: ['support'], c2: ['user'], c3: ['use', 'wrong'] };
  let active = {};
  function partsFor(key) { return key === 'user' || key === 'use' || key === 'wrong' ? state.q6.parts : curIdea().parts; }
  function chipsFor(key) {
    if (key === 'use') return B.useChips.map(text => ({ text, fit: true }));
    const place = key === 'user' || key === 'wrong' ? placeOf(state.ideas[state.q6.index] || {}) : placeOf(curIdea());
    return (place.chips[key] || []).map(c => (typeof c === 'string' ? { text: c, fit: true } : c));
  }
  function sizeBlank(input) {
    const len = Math.max(input.value.length, Math.ceil((input.placeholder || '').length * 0.75), 6);
    input.style.width = Math.min(len + 2, 44) + 'ch';
  }
  function renderFrame(scene) {
    say(D.soc[scene] || '');
    if (scene.startsWith('b')) $(scene + '-task').textContent = scene === 'b2' && state.b.idea === 1 ? S.b2own.task : S[scene].task;
    if (scene === 'b3') $('b3-fix').hidden = true;
    if ($(scene + '-situation')) $(scene + '-situation').textContent = placeOf(curIdea()).situation;
    msg($(scene + '-feedback'), '');
    const keys = SCENE_BLANKS[scene];
    keys.forEach(k => {
      const input = $('blank-' + k);
      input.value = partsFor(k)[k];
      input.placeholder = B.placeholders[k];
      input.maxLength = BLANK_MAX[k];
      input.setAttribute('aria-label', B.blankNames[k]);
      input.removeAttribute('aria-invalid');
      sizeBlank(input);
      ownMark(k);
    });
    setActive(scene, keys.find(k => !blankOK(partsFor(k)[k], k)) || keys[0]);
    updateFrameNext(scene);
  }
  function setActive(scene, key) {
    active[scene] = key;
    SCENE_BLANKS[scene].forEach(k => $('blank-' + k).classList.toggle('active', k === key));
    const box = $(scene + '-chips');
    box.setAttribute('aria-label', U.chipGroup + ' – ' + B.blankNames[key].replace(/^Chỗ trống: /, ''));
    // Ý tưởng 2, miếng “Máy học từ gì?”: em tự nghĩ trước, thẻ chỉ hiện khi em xin gợi ý.
    if (scene === 'b2' && state.b.idea === 1 && !curIdea().hint) {
      const ask = el('button', { type: 'button', class: 'btn ghost small hint-btn', text: B.messages.hintBtn });
      ask.addEventListener('click', () => { tick(); curIdea().hint = true; persist(); setActive(scene, key); focusEl(box.querySelector('.chip')); });
      box.replaceChildren(el('span', { class: 'hint-note', text: B.messages.hintNote }), ask);
      return;
    }
    box.replaceChildren(...chipsFor(key).map((chip, n) => {
      const button = el('button', { type: 'button', class: 'chip', 'data-chip-for': key, 'data-chip': String(n) },
        el('span', { class: 'chip-mark', 'aria-hidden': 'true', text: '' }), document.createTextNode(chip.text));
      button.addEventListener('click', () => useChip(scene, key, chip, button));
      return button;
    }));
  }
  function useChip(scene, key, chip, button) {
    tick(chip.fit);
    if (!chip.fit) {
      // Thẻ ✘: lật ra lý do, không điền vào chỗ trống.
      button.classList.add('no');
      button.querySelector('.chip-mark').textContent = '✘ ';
      msg($(scene + '-feedback'), U.wrong + ' ' + chip.why, false);
      return;
    }
    const input = $('blank-' + key);
    input.value = chip.text;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    const keys = SCENE_BLANKS[scene];
    const next = keys.find(k => k !== key && !blankOK(partsFor(k)[k], k));
    if (next) { setActive(scene, next); $('blank-' + next).focus(); }
    else focusEl($(scene + '-next'));
  }
  const isOwn = (key, value) => !!String(value || '').trim() && !chipsFor(key).some(c => fold(c.text) === fold(part(value, key)));
  function ownMark(key) {
    const mark = document.querySelector(`[data-own-for="${key}"]`);
    if (mark) mark.hidden = !isOwn(key, partsFor(key)[key]);
  }
  document.querySelectorAll('.blank').forEach(input => {
    const box = el('span', { class: 'blank-box' });
    input.replaceWith(box);
    box.append(input, el('span', { class: 'own-mark', 'data-own-for': input.dataset.blank, hidden: '', text: B.messages.ownMark }));
  });
  const PIECE_OF = { b1: 'problem', b2: 'data', b3: 'support', c2: 'user', c3: 'usage' };
  function onBlankInput(input) {
    const key = input.dataset.blank;
    const scene = Object.keys(SCENE_BLANKS).find(s => SCENE_BLANKS[s].includes(key));
    const piece = PIECE_OF[scene];
    partsFor(key)[key] = input.value.slice(0, BLANK_MAX[key]);
    input.removeAttribute('aria-invalid');
    sizeBlank(input);
    ownMark(key);
    if (scene === 'b3') $('b3-fix').hidden = true;
    if (scene.startsWith('b')) {
      const idea = curIdea();
      idea[piece] = compose(piece, idea.parts);
      idea.done = false;
    } else {
      const q = state.q6;
      if (piece === 'user') q.user = compose('user', q.parts);
      else q.usage = compose('usage', q.parts);
    }
    msg($(scene + '-feedback'), '');
    updateFrameNext(scene);
    renderBoard();
    persist();
  }
  document.querySelectorAll('.blank').forEach(input => {
    input.addEventListener('input', () => onBlankInput(input));
    input.addEventListener('focus', () => {
      const scene = Object.keys(SCENE_BLANKS).find(s => SCENE_BLANKS[s].includes(input.dataset.blank));
      if (active[scene] !== input.dataset.blank) setActive(scene, input.dataset.blank);
    });
    // Enter trong chỗ trống: sang chỗ trống sau, hoặc bấm "Tiếp theo" khi đã đủ.
    input.addEventListener('keydown', event => {
      if (event.key !== 'Enter') return;
      event.preventDefault();
      const scene = Object.keys(SCENE_BLANKS).find(s => SCENE_BLANKS[s].includes(input.dataset.blank));
      const keys = SCENE_BLANKS[scene], next = keys[keys.indexOf(input.dataset.blank) + 1];
      if (next) $('blank-' + next).focus();
      else if (!$(scene + '-next').hidden) $(scene + '-next').click();
    });
  });
  // "Tiếp theo" chỉ hiện khi đã điền đủ chỗ trống của cảnh.
  function updateFrameNext(scene) {
    const done = SCENE_BLANKS[scene].every(k => blankOK(partsFor(k)[k], k));
    $(scene + '-next').hidden = !done;
    return done;
  }
  // Hỏi lại nhẹ nhàng (không chặn): em sửa, hoặc giữ ý của mình.
  let keepAction = null, reviseFocus = null;
  function nudge(lines, onKeep, focusId) {
    $('b-nudge-title').textContent = B.messages.askTitle;
    $('b-nudge-hint').textContent = B.messages.askHint;
    $('b-nudge-list').replaceChildren(...lines.map(text => el('li', { text })));
    $('b-nudge').hidden = false;
    keepAction = onKeep;
    reviseFocus = focusId;
    focusEl($('b-nudge'));
  }
  $('b-keep').addEventListener('click', () => { $('b-nudge').hidden = true; const go2 = keepAction; keepAction = null; if (go2) go2(); });
  $('b-revise').addEventListener('click', () => { $('b-nudge').hidden = true; keepAction = null; if (reviseFocus) $(reviseFocus).focus(); });
  const problemKey = text => fold(text);
  $('b1-next').addEventListener('click', () => {
    const i = state.b.idea, me = state.ideas[i].problem, other = state.ideas[1 - i].problem;
    if (other && state.ideas[1 - i].place) {
      if (problemKey(me) === problemKey(other)) {
        msg($('b1-feedback'), B.messages.sameProblem, false);
        $('blank-hard').setAttribute('aria-invalid', 'true');
        $('blank-hard').focus();
        return;
      }
      if (similarity(me, other) >= 0.7) { nudge([B.messages.similar], () => { wipe(); showB(2); }, 'blank-hard'); return; }
    }
    wipe(); showB(2);
  });
  $('b2-next').addEventListener('click', () => {
    const value = curIdea().parts.data;
    const fromChip = chipsFor('data').some(c => c.fit && fold(c.text) === fold(part(value, 'data')));
    if (!fromChip && !B.dataWords.some(word => hasPhrase(value, word))) { nudge([B.messages.dataAsk], () => { wipe(); showB(3); }, 'blank-data'); return; }
    wipe(); showB(3);
  });
  $('b3-next').addEventListener('click', () => {
    const idea = curIdea();
    // Ý tưởng 2 không còn luật “sửa một chỗ bằng lời mình”: em tự nghĩ miếng dữ liệu ở B2.
    const all = idea.problem + ' ' + idea.data + ' ' + idea.support;
    if (B.privacyWords.some(word => hasPhrase(all, word))) { nudge([B.messages.privacyAsk], () => { wipe(); showB(4); }, 'blank-support'); return; }
    wipe(); showB(4);
  });
  const FIX_STEP = { who: 1, hard: 1, data: 2, support: 3 };
  $('b3-fix').setAttribute('aria-label', B.messages.fixGroup);
  $('b3-fix').replaceChildren(...Object.entries(B.messages.fixLinks).map(([key, label]) => {
    const button = el('button', { type: 'button', class: 'btn ghost small fix', 'data-fix': key, text: label });
    button.addEventListener('click', () => {
      tick();
      state.b.revise = true;
      wipe();
      showB(FIX_STEP[key], false);
      const scene = 'b' + FIX_STEP[key], input = $('blank-' + key);
      setActive(scene, key);
      input.focus();
      input.setSelectionRange(input.value.length, input.value.length);
    });
    return button;
  }));
  function renderB4() {
    say(D.soc.b4);
    const idea = curIdea();
    $('b4-whole-title').textContent = t(U.wholeIdea, { n: state.b.idea + 1 });
    $('b4-text').textContent = [idea.problem, idea.data, idea.support].join(' ');
    $('b4-done').textContent = 'Có, xong rồi';
  }
  // Tự kiểm, không chặn: "Có, xong rồi" hoặc "Sửa lại".
  $('b4-done').addEventListener('click', () => {
    tick(true);
    const i = state.b.idea;
    if (!ideaFull(state.ideas[i])) { showB(1); return; }
    state.ideas[i].done = true;
    state.b.revise = false;
    if (i === 0 && !state.ideas[1].done) { state.b = { idea: 1, step: 0, revise: false }; wipe(); renderB(true); commit(); return; }
    if (i === 0) { state.b = { idea: 1, step: 4, revise: false }; wipe(); renderB(true); commit(); return; }
    finishQ5();
  });
  $('b4-redo').addEventListener('click', () => { state.b.revise = true; wipe(); showB(1); });
  function finishQ5() {
    state.ideas.forEach(a => { a.problem = a.problem.trim(); a.data = a.data.trim(); a.support = a.support.trim(); });
    state.q5Done = state.ideas.every(ideaFull);
    if (!state.q5Done) { state.b = { idea: state.ideas.findIndex(a => !ideaFull(a)), step: 1, revise: true }; renderB(true); return; }
    writeIdea();
    go('ho-so');
  }

  /* ---------- PHẦN C · AI giúp ai, dùng thế nào? ---------- */
  let samplesBuilt = false, l4Pick = null;
  function showC(step, focus = true) {
    state.q6.step = step;
    showScene('part-c', step, focus);
    progress(U.partC, t(U.step, { n: step, total: 4 }));
    setWide(step === 4);
    $('stage').classList.toggle('ask-wide', step === 4);
    ({ 1: renderC1, 2: () => renderFrame('c2'), 3: () => renderFrame('c3'), 4: renderC4 })[step]();
    renderBoard();
    persist();
  }
  function renderC(focus) {
    const q = state.q6;
    showC(q.index === null ? 1 : Math.max(1, q.step), focus);
  }
  function renderC1() {
    say(D.soc.c1);
    if (!samplesBuilt) {
      C.samples.forEach(sample => {
        const list = el('dl');
        FIELDS.forEach(f => list.append(el('dt', { text: f.label }), el('dd', { text: sample[f.key] })));
        $('l4-sample-list').append(el('article', { class: 'sample' }, el('span', { class: 'tag', text: U.sample }), el('h3', { text: sample.title }), list));
      });
      samplesBuilt = true;
    }
    $('l4-samples').open = false;
    $('c1-ideas').replaceChildren(...state.ideas.map((idea, i) => {
      const button = el('button', { type: 'button', class: 'choice', 'data-c-idea': String(i), 'aria-pressed': String(state.q6.index === i) },
        el('strong', { text: `Ý tưởng ${i + 1}: ` }), el('span', { 'data-nocount': '', text: idea.problem }));
      button.addEventListener('click', () => chooseIdea(i));
      return button;
    }));
  }
  function chooseIdea(i) {
    tick();
    if (state.q6.index !== i) {
      const idea = state.ideas[i];
      Object.assign(state.q6, { index: i, problem: idea.problem, data: idea.data, result: idea.support, user: '', usage: '',
        parts: { user: '', use: '', wrong: '' }, revision: null, done: false });
      updateSteps();
    }
    commit();
    wipe();
    showC(2);
  }
  $('c2-next').addEventListener('click', () => { wipe(); showC(3); });
  $('c3-next').addEventListener('click', () => { wipe(); showC(4); });
  function fieldPiece(key) { return key === 'usage' ? U.pickUsage : FIELDS.find(x => x.key === key).label; }
  function revName(key) { return t(U.revPiece, { label: fieldPiece(key) }); }
  const copyLabel = key => FIELDS.find(x => x.key === key).copy;
  function drawCard() {
    const card = $('l4-qcard');
    $('l4-question').textContent = ASKS[state.q6.askIndex];
    card.classList.remove('drawing');
    void card.offsetWidth;
    card.classList.add('drawing');
  }
  function renderC4() {
    say(D.soc.c4);
    drawCard();
    l4Pick = null;
    $('l4-edit').hidden = true;
    $('l4-pick-hint').hidden = false;
    msg($('l4-ask-feedback'), '');
    $('l4-pick').replaceChildren(...FIELDS.map(f => {
      const label = fieldPiece(f.key);
      const button = el('button', { type: 'button', class: 'choice', 'data-l4-field': f.key, 'aria-pressed': 'false', text: label });
      button.addEventListener('click', () => pickField(f, button));
      return button;
    }));
  }
  $('l4-question').setAttribute('aria-live', 'polite');
  // Ô "Bản rõ hơn" cao ít nhất 4 dòng và tự giãn theo chữ (tối đa 200 ký tự), không có thanh cuộn bên trong.
  function fitArea(area) {
    area.style.height = 'auto';
    const cs = getComputedStyle(area);
    const border = parseFloat(cs.borderTopWidth) + parseFloat(cs.borderBottomWidth);
    area.style.height = (area.scrollHeight + border) + 'px';
  }
  $('l4-edit-text').addEventListener('input', event => fitArea(event.target));
  // Khi ô hẹp lại (ví dụ trang vừa hiện thanh cuộn dọc), chữ xuống dòng thêm: tính lại chiều cao.
  if ('ResizeObserver' in window) {
    let lastWidth = 0;
    new ResizeObserver(entries => {
      const width = entries[0].contentRect.width;
      if (width && Math.abs(width - lastWidth) > 0.5) { lastWidth = width; fitArea($('l4-edit-text')); }
    }).observe($('l4-edit-text'));
  }
  $('l4-draw').addEventListener('click', () => {
    tick();
    state.q6.askIndex = (state.q6.askIndex + 1) % ASKS.length;
    drawCard();
    persist();
  });
  function pickField(f, button) {
    tick();
    l4Pick = f;
    $('l4-pick').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    $('l4-edit').hidden = false;
    $('l4-pick-hint').hidden = true;
    $('l4-before').textContent = state.q6[f.key];
    $('l4-edit-label').textContent = `${U.after}, ${revName(f.key)}`;
    $('l4-edit-text').value = state.q6[f.key];
    msg($('l4-ask-feedback'), '');
    const area = $('l4-edit-text');
    fitArea(area);
    area.focus();
    area.setSelectionRange(area.value.length, area.value.length);
  }
  $('l4-save').addEventListener('click', () => {
    if (!l4Pick) { msg($('l4-ask-feedback'), U.pickFieldFirst, false); return; }
    const before = state.q6[l4Pick.key];
    const after = $('l4-edit-text').value.trim().slice(0, MAX);
    if (wordCount(after) < 2) { msg($('l4-ask-feedback'), U.tooShort, false); $('l4-edit-text').focus(); return; }
    if (fold(after) === fold(before)) {
      msg($('l4-ask-feedback'), U.sameAsBefore, false);
      $('l4-edit-text').focus();
      return;
    }
    state.q6.revision = { field: l4Pick.key, question: ASKS[state.q6.askIndex], before, after };
    state.q6[l4Pick.key] = after;
    state.q6.done = true;
    writeIdea();
    go('ho-so');
  });

  /* ---------- Quay lại ---------- */
  document.querySelectorAll('[data-back]').forEach(button => button.addEventListener('click', () => {
    tick();
    const v = state.view;
    if (v === 'a') { if (state.a.step > 1) showA(state.a.step - 1); else go('0'); }
    else if (v === 'b') {
      if (state.b.step > 0) showB(state.b.step - 1);
      else if (state.b.idea === 1) { state.b = { idea: 0, step: 4, revise: false }; renderB(true); }
      else { state.a.step = 4; go('a'); }
    } else if (v === 'c') { if (state.q6.step > 1) showC(state.q6.step - 1); else go('ho-so'); }
  }));

  /* ---------- Hồ sơ nhà thiết kế AI ---------- */
  const Q5_LABELS = BD.slots.slice(0, 3).map(slot => [slot.key, slot.label, slot.copy]);
  function q5Text() {
    const lines = [U.copyTitleQ5];
    state.ideas.forEach((a, i) => {
      lines.push('', `Ý tưởng ${i + 1}`, ...Q5_LABELS.map(([k, , copy]) => `• ${copy}: ${a[k]}`));
      if (i === 1) lines.push(a.hint ? B.messages.hintCopyUsed : B.messages.hintCopyOwn);
    });
    lines.push('', U.copyFooter);
    return lines.join('\n');
  }
  function q6Text() {
    const q = state.q6;
    const lines = [U.copyTitleQ6, t(U.copyFrom, { n: q.index + 1 }), ''];
    FIELDS.forEach(f => lines.push('• ' + f.copy + ': ' + q[f.key]));
    if (q.revision) {
      lines.push('', U.copyEdit, `${U.question} ${q.revision.question}`,
        `${t(U.copyRevision, { label: copyLabel(q.revision.field) })}: ${U.before.toLowerCase()} “${q.revision.before}” → ${U.after.toLowerCase()} “${q.revision.after}”`);
    }
    lines.push('', U.copyFooter);
    return lines.join('\n');
  }
  function renderProfile() {
    const P = D.profile, q = state.q6;
    say(q.done ? D.soc.q6 : D.soc.q5);
    progress(U.progressProfile, q.done ? 'Q5 + Q6' : 'Q5');
    renderBoard();
    $('profile-name').textContent = q.done ? P.titleExtended : P.titleCore;
    const earned = { a: aDone(state), trap: state.a.trap === 'data' || state.a.trap === 'narrow', q5: state.q5Done, q6: q.done };
    $('badges').replaceChildren(...P.badges.map((b, i) => el('li', { class: earned[b.id] ? 'earned' : 'locked', 'data-badge': b.id },
      el('span', { class: 'medal', 'aria-hidden': 'true', text: earned[b.id] ? '★' : String(i + 1) }),
      el('span', { text: b.name }), el('span', { class: 'sr', text: earned[b.id] ? '' : ' (chưa mở)' }))));
    $('q5-text').replaceChildren(...state.ideas.map((idea, i) => {
      const list = el('dl');
      Q5_LABELS.forEach(([k, label]) => list.append(el('dt', { text: label }), el('dd', { 'data-k': k, text: idea[k] })));
      return el('article', { class: 'idea-card', 'data-idea': String(i) }, el('h3', { text: `Ý tưởng ${i + 1}` }), list);
    }));
    $('q6-card').hidden = !q.done;
    $('profile-cards').classList.toggle('has-q6', q.done);
    if (q.done) {
      $('q6-card-title').textContent = `Phiếu Q6 · Ý tưởng ${q.index + 1}`;
      $('q6-text').replaceChildren(...FIELDS.map(f => el('div', { class: f.key === 'usage' ? 'wide' : '' }, el('dt', { text: f.label }), el('dd', { 'data-k': f.key, text: q[f.key] }))));
      $('q6-rev-field').textContent = revName(q.revision.field);
      $('q6-rev-title').replaceChildren($('q6-rev-field'), document.createTextNode(' ' + U.editedTitle));
      $('q6-rev-question').textContent = U.question + ' ' + q.revision.question;
      $('q6-rev-before').textContent = q.revision.before;
      $('q6-rev-after').textContent = q.revision.after;
    }
    $('submit-note').textContent = P.submit;
    $('bridge').textContent = P.bridge;
    $('bridge').hidden = !q.done;
    $('q5-to-q6').hidden = q.done;
    ['q5', 'q6'].forEach(k => { msg($(k + '-copy-status'), ''); $(k + '-manual').hidden = true; });
  }
  async function copySheet(text, statusId, manualId) {
    const status = $(statusId);
    try {
      if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error('no clipboard');
      await navigator.clipboard.writeText(text);
      $(manualId).hidden = true;
      msg(status, U.copied, true);
    } catch (_) {
      const box = $(manualId);
      const area = box.querySelector('textarea');
      box.hidden = false;
      area.value = text;
      area.focus();
      area.select();
      msg(status, U.copyManual, false);
    }
  }
  $('q5-copy').addEventListener('click', () => { tick(); copySheet(q5Text(), 'q5-copy-status', 'q5-manual'); });
  $('q6-copy').addEventListener('click', () => { tick(); copySheet(q6Text(), 'q6-copy-status', 'q6-manual'); });
  $('q5-print').addEventListener('click', () => { try { window.print(); } catch (_) { /* trình duyệt không cho in */ } });
  $('q5-to-q6').addEventListener('click', () => go('c'));
  $('q6-edit').addEventListener('click', () => { state.q6.step = 2; go('c'); });
  $('q5-edit').addEventListener('click', () => { state.b = { idea: 0, step: 4, revise: false }; go('b'); });

  function renderView(fn) { return focus => fn(focus); }
  const RENDER = {
    '0': focus => { renderIntro(); if (focus) focusEl($('intro-title')); },
    a: renderView(renderA),
    b: renderView(renderB),
    c: renderView(renderC),
    'ho-so': focus => { renderProfile(); if (focus) focusEl($('profile-title')); }
  };

  /* ---------- Chơi lại (bấm hai lần, không dùng hộp thoại) ---------- */
  let resetArmed = 0;
  $('reset').addEventListener('click', () => {
    const button = $('reset');
    if (performance.now() > resetArmed) {
      resetArmed = performance.now() + 5000;
      button.textContent = U.resetArm;
      setTimeout(() => { if (performance.now() >= resetArmed) button.textContent = U.reset; }, 5100);
      return;
    }
    resetArmed = 0;
    button.textContent = U.reset;
    const sound = state.sound;
    state = fresh();
    state.sound = sound;
    try { if (!storageBlocked) localStorage.removeItem(KEY); } catch (_) { /* bỏ qua */ }
    go('0');
  });

  /* ---------- Khởi động ---------- */
  let framed = false;
  try { framed = window.self !== window.top; } catch (_) { framed = true; }
  document.documentElement.classList.toggle('in-lms', lms.connected);
  document.documentElement.classList.toggle('in-frame', framed);
  if (lms.connected) {
    const link = $('q5-to-bai4');
    link.href = PAGES + 'bai4_cai_tien.html';
    link.target = '_blank';
    link.rel = 'noopener';
    link.textContent = 'Sang Bài 4 ↗';
    $('home-link').hidden = true;
  }
  renderSound();
  // "Xem thêm": phần giải thích chuyển chỗ, thu gọn mặc định.
  document.querySelectorAll('details.more').forEach(box => {
    box.querySelector('ul').replaceChildren(...(D.more[box.dataset.more] || []).filter(Boolean).map(text => el('li', { text })));
  });
  // Nút 🔊: chỉ hiện khi máy có giọng tiếng Việt; không dùng dịch vụ hay tệp âm thanh ngoài.
  (() => {
    if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance !== 'function') return;
    let voice = null;
    const update = () => {
      try { voice = speechSynthesis.getVoices().find(v => /^vi([-_]|$)/i.test(v.lang)) || null; } catch (_) { voice = null; }
      document.querySelectorAll('.speak').forEach(b => { b.hidden = !voice; });
    };
    update();
    try { speechSynthesis.addEventListener('voiceschanged', update); } catch (_) { /* trình duyệt cũ */ }
    document.querySelectorAll('.speak').forEach(button => button.addEventListener('click', () => {
      const text = button.closest('.lead')?.querySelector('.lead-text')?.textContent || '';
      if (!voice || !text) return;
      try {
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'vi-VN';
        u.voice = voice;
        speechSynthesis.speak(u);
      } catch (_) { /* không đọc được thì thôi */ }
    }));
  })();
  addEventListener('pagehide', () => lms.finish());
  go(state.view, false);
})();
