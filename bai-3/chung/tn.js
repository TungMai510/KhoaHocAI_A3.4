/*
 * Bộ khung câu hỏi dùng chung cho Bài 3: video tương tác, tự luyện, kiểm tra.
 * Ba dạng câu: chon1 (chọn một), chonnhieu (chọn nhiều), xep (xếp vào miếng ghép).
 * Lưu tiến độ qua SCORM 1.2 khi chạy trong Moodle, hoặc localStorage khi mở rời.
 * Chữ người dùng nhập không có; mọi chữ hiển thị đặt bằng textContent.
 */
(function () {
  'use strict';

  /* ---------- Tiện ích ---------- */
  const el = (tag, attrs, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === null || v === undefined || v === false) continue;
      if (k === 'class') n.className = v;
      else if (k === 'text') n.textContent = v;
      else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? '' : v);
    }
    for (const kid of kids.flat()) if (kid !== null && kid !== undefined) n.append(kid);
    return n;
  };
  const shuffle = (n) => {
    const out = [...Array(n).keys()];
    for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
    return out;
  };
  const sameSet = (a, b) => a.length === b.length && a.every(x => b.includes(x));

  /* ---------- SCORM 1.2 ---------- */
  function scorm() {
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
    let writable = false, finished = false;
    const get = (k) => { try { return String(api.LMSGetValue(k) || ''); } catch (_) { return ''; } };
    if (connected) writable = get('cmi.core.lesson_mode') === 'normal' || get('cmi.core.lesson_mode') === '';
    return {
      connected,
      writable,
      get: (k) => (connected ? get(k) : ''),
      set(values) {
        if (!connected || !writable || finished) return true;
        let ok = true;
        try {
          for (const [k, v] of values) ok = String(api.LMSSetValue(k, String(v))) === 'true' && ok;
          ok = String(api.LMSCommit('')) === 'true' && ok;
        } catch (_) { ok = false; }
        return ok;
      },
      finish() {
        if (!connected || finished) return;
        finished = true;
        try { api.LMSFinish(''); } catch (_) { /* bỏ qua */ }
      }
    };
  }

  /* ---------- Lưu trữ: SCORM trước, localStorage dự phòng ---------- */
  function store(key, lms) {
    function read() {
      let raw = '';
      if (lms.connected) raw = lms.get('cmi.suspend_data');
      if (!raw) { try { raw = localStorage.getItem(key) || ''; } catch (_) { raw = ''; } }
      try { const v = JSON.parse(raw); return v && typeof v === 'object' ? v : null; } catch (_) { return null; }
    }
    function write(obj) {
      const s = JSON.stringify(obj);
      try { localStorage.setItem(key, s); } catch (_) { /* bị chặn: bỏ qua */ }
      return s.length <= 4000 ? s : '';
    }
    return { read, write };
  }

  /* ---------- Đọc to (chỉ hiện khi máy có giọng tiếng Việt) ---------- */
  const speech = (() => {
    let voice = null;
    const synth = window.speechSynthesis;
    const pick = () => {
      if (!synth) return;
      voice = synth.getVoices().find(v => /^vi(-|_|$)/i.test(v.lang)) || null;
      document.querySelectorAll('[data-say]').forEach(b => { b.hidden = !voice; });
    };
    if (synth) { pick(); synth.addEventListener && synth.addEventListener('voiceschanged', pick); }
    return {
      button(getText) {
        const b = el('button', { type: 'button', class: 'btn ghost small say', 'data-say': '', hidden: !voice, text: '🔊 Đọc' });
        b.addEventListener('click', () => {
          if (!synth || !voice) return;
          synth.cancel();
          const u = new SpeechSynthesisUtterance(getText());
          u.voice = voice; u.lang = voice.lang; u.rate = 0.9;
          synth.speak(u);
        });
        return b;
      },
      stop() { try { synth && synth.cancel(); } catch (_) { /* bỏ qua */ } }
    };
  })();

  /* ---------- Vẽ một câu hỏi ----------
   * order: thứ tự hiển thị (mảng chỉ số gốc). answer: câu trả lời đã có (để khôi phục).
   * onChange(answer|null): gọi mỗi khi học sinh chọn; null nghĩa là chưa đủ.
   */
  function mount(box, q, { order, answer, onChange, label }) {
    box.textContent = '';
    const card = el('section', { class: 'card', 'aria-labelledby': 'q-text' });
    if (label) card.append(el('p', { class: 'q-label', text: label }));
    card.append(el('h2', { class: 'q-text', id: 'q-text', text: q.q }));
    if (q.box) card.append(el('p', { class: 'q-box', text: q.box }));
    const task = q.type === 'chonnhieu' ? `Chọn ${q.need} thẻ đúng.` : q.type === 'xep' ? 'Chạm miếng ghép cho từng câu.' : 'Chọn một câu trả lời.';
    card.append(el('p', { class: 'q-task', text: q.task || task }));
    let state, lock = false;
    const parts = [];

    if (q.type === 'xep') {
      state = Array.isArray(answer) ? [...answer] : q.items.map(() => null);
      const wrap = el('div', { class: 'sort' });
      (order || q.items.map((_, i) => i)).forEach(i => {
        const it = q.items[i];
        const row = el('div', { class: 'sort-row', role: 'group', 'aria-label': it.t });
        const chips = el('div', { class: 'chips' });
        q.cats.forEach((c, ci) => {
          const b = el('button', { type: 'button', class: 'chip', 'aria-pressed': String(state[i] === ci), text: c });
          b.addEventListener('click', () => {
            if (lock) return;
            state[i] = ci;
            chips.querySelectorAll('.chip').forEach((x, xi) => x.setAttribute('aria-pressed', String(xi === ci)));
            emit();
          });
          chips.append(b);
        });
        row.append(el('p', { text: it.t }), chips);
        parts[i] = row;
        wrap.append(row);
      });
      card.append(wrap);
    } else {
      const multi = q.type === 'chonnhieu';
      state = multi ? (Array.isArray(answer) ? [...answer] : []) : (Number.isInteger(answer) ? answer : null);
      const wrap = el('div', { class: 'opts', role: multi ? 'group' : 'radiogroup', 'aria-labelledby': 'q-text' });
      (order || q.options.map((_, i) => i)).forEach(i => {
        const o = q.options[i];
        const on = multi ? state.includes(i) : state === i;
        const b = el('button', { type: 'button', class: 'opt' + (multi ? ' multi' : ''), 'aria-pressed': String(on) },
          el('span', { class: 'mark', 'aria-hidden': 'true' }), el('span', { class: 'opt-t' }, el('span', { text: o.t })));
        b.addEventListener('click', () => {
          if (lock) return;
          if (multi) {
            state = state.includes(i) ? state.filter(x => x !== i) : [...state, i];
            b.setAttribute('aria-pressed', String(state.includes(i)));
          } else {
            state = i;
            wrap.querySelectorAll('.opt').forEach(x => x.setAttribute('aria-pressed', 'false'));
            b.setAttribute('aria-pressed', 'true');
          }
          emit();
        });
        parts[i] = b;
        wrap.append(b);
      });
      card.append(wrap);
    }

    const fb = el('p', { class: 'feedback', role: 'status', 'aria-live': 'polite' });
    const actions = el('div', { class: 'actions' });
    actions.append(speech.button(() => [q.q, q.box || '', ...(q.type === 'xep' ? q.items.map(x => x.t) : q.options.map(x => x.t))].join('. ')));
    card.append(fb, actions);
    box.append(card);

    function value() {
      if (q.type === 'xep') return state.every(x => x !== null) ? [...state] : null;
      if (q.type === 'chonnhieu') return state.length ? [...state] : null;
      return state;
    }
    function emit() { fb.textContent = ''; fb.className = 'feedback'; onChange && onChange(value()); }
    setTimeout(() => onChange && onChange(value()), 0);

    return {
      actions,
      value,
      say(text, ok) { fb.textContent = text; fb.className = 'feedback ' + (ok ? 'ok' : 'no'); },
      /* Tô màu đúng/sai. reveal: tô cả đáp án đúng mà học sinh chưa chọn. */
      show(reveal) {
        lock = true;
        if (q.type === 'xep') {
          q.items.forEach((it, i) => {
            const good = state[i] === it.cat;
            parts[i].classList.toggle('is-ok', good || reveal);
            parts[i].classList.toggle('is-no', !good && !reveal);
            if (reveal) parts[i].querySelectorAll('.chip').forEach((c, ci) => c.setAttribute('aria-pressed', String(ci === it.cat)));
            parts[i].querySelectorAll('.chip').forEach(c => { c.disabled = true; });
          });
        } else {
          q.options.forEach((o, i) => {
            const picked = q.type === 'chonnhieu' ? state.includes(i) : state === i;
            const b = parts[i];
            b.disabled = true;
            if (o.ok && (picked || reveal)) b.classList.add('is-ok');
            if (!o.ok && picked) b.classList.add('is-no');
            if ((picked || (reveal && o.ok)) && o.why) b.querySelector('.opt-t').append(el('span', { class: 'why', text: o.why }));
          });
        }
      },
      unlock() {
        lock = false;
        card.querySelectorAll('.is-ok,.is-no').forEach(x => x.classList.remove('is-ok', 'is-no'));
        card.querySelectorAll('.why').forEach(x => x.remove());
        card.querySelectorAll('button').forEach(b => { b.disabled = false; });
      }
    };
  }

  function correct(q, a) {
    if (a === null || a === undefined) return false;
    if (q.type === 'xep') return q.items.every((it, i) => a[i] === it.cat);
    if (q.type === 'chonnhieu') return sameSet(a, q.options.map((o, i) => (o.ok ? i : -1)).filter(i => i >= 0));
    return !!(q.options[a] && q.options[a].ok);
  }
  function makeOrder(q) { return shuffle(q.type === 'xep' ? q.items.length : q.options.length); }

  /* ---------- Thanh trên ---------- */
  function topBar(title) {
    const step = el('span', { class: 'step' });
    const dots = el('div', { class: 'progress', 'aria-hidden': 'true' });
    const bar = el('header', { class: 'top' }, el('strong', { text: title }), step, el('span', { class: 'grow' }), dots);
    document.body.prepend(bar);
    return {
      update(i, n, done) {
        step.textContent = i < n ? `· Câu ${i + 1}/${n}` : '· Xong';
        dots.textContent = '';
        for (let k = 0; k < n; k++) dots.append(el('i', { class: (done[k] ? 'done' : '') + (k === i ? ' now' : '') }));
      }
    };
  }

  /* ================= TỰ LUYỆN =================
   * Phản hồi ngay. Sai lần 1: gợi ý, làm lại. Sai lần 2: hiện đáp án và lý do.
   * Điểm báo về Moodle = số câu đúng ngay lần đầu (để luyện tập, không phải bài kiểm tra).
   */
  function practice(cfg) {
    const lms = scorm();
    const st = store('ai4.bai3.' + cfg.id, lms);
    const main = document.querySelector('main');
    const n = cfg.questions.length;
    const top = topBar(cfg.title);
    const sync = el('p', { class: 'sync', role: 'status' });
    let s = st.read();
    if (!s || s.v !== 1 || !Array.isArray(s.orders) || s.orders.length !== n) s = fresh();
    function fresh() { return { v: 1, i: -1, first: Array(n).fill(null), orders: cfg.questions.map(makeOrder), done: false, best: 0 }; }

    function save() {
      const right = s.first.filter(x => x === true).length;
      const pct = Math.round(right / n * 100);
      s.best = Math.max(s.best || 0, s.done ? pct : 0);
      const data = st.write(s);
      const ok = lms.set([
        ['cmi.core.lesson_location', 'cau-' + (s.i + 1)],
        ['cmi.core.lesson_status', s.done ? 'completed' : 'incomplete'],
        ['cmi.core.exit', s.done ? '' : 'suspend'],
        ...(s.done ? [['cmi.core.score.min', 0], ['cmi.core.score.max', 100], ['cmi.core.score.raw', s.best]] : []),
        ['cmi.suspend_data', data]
      ]);
      sync.textContent = ok ? '' : 'Chưa lưu được lên Moodle. Em báo thầy cô nhé.';
    }

    function intro() {
      top.update(-1, n, s.first.map(x => x !== null));
      main.textContent = '';
      const start = el('button', { type: 'button', class: 'btn', text: s.i >= 0 && !s.done ? 'Làm tiếp →' : 'Bắt đầu →' });
      start.addEventListener('click', () => { if (s.done) s = fresh(); if (s.i < 0) s.i = 0; save(); ask(); });
      main.append(el('div', { class: 'hero' },
        el('img', { src: cfg.img, alt: '' }),
        el('div', {}, el('h1', {}, cfg.heading[0], el('em', { text: cfg.heading[1] })), ...cfg.intro.map(t => el('p', { class: 'lead', text: t })),
          el('div', { class: 'actions' }, start))), sync);
      start.focus();
    }

    function ask() {
      const q = cfg.questions[s.i];
      let tries = 0;
      top.update(s.i, n, s.first.map(x => x !== null));
      const box = el('div');
      main.textContent = '';
      main.append(box, sync);
      const check = el('button', { type: 'button', class: 'btn', text: 'Kiểm tra', disabled: true });
      const next = el('button', { type: 'button', class: 'btn', text: s.i + 1 < n ? 'Câu tiếp →' : 'Xem kết quả →', hidden: true });
      const again = el('button', { type: 'button', class: 'btn ghost', text: 'Làm lại câu này', hidden: true });
      const view = mount(box, q, { order: s.orders[s.i], label: `Câu ${s.i + 1} / ${n}`, onChange: v => { check.disabled = v === null; } });
      view.actions.prepend(check, again, next);
      check.addEventListener('click', () => {
        const a = view.value();
        if (a === null) return;
        const good = correct(q, a);
        tries++;
        if (s.first[s.i] === null) s.first[s.i] = good;
        check.hidden = true;
        if (good) {
          view.show(false);
          view.say('Đúng rồi! ' + q.why, true);
          next.hidden = false; next.focus();
        } else if (tries < 2) {
          view.show(false);
          view.say('Chưa đúng. Gợi ý: ' + q.hint, false);
          again.hidden = false; again.focus();
        } else {
          view.show(true);
          view.say('Đáp án đúng đã được tô xanh. ' + q.why, false);
          next.hidden = false; next.focus();
        }
        save();
      });
      again.addEventListener('click', () => { view.unlock(); again.hidden = true; check.hidden = false; check.disabled = view.value() === null; });
      next.addEventListener('click', () => {
        speech.stop();
        if (s.i + 1 < n) { s.i++; save(); ask(); } else { s.done = true; s.i = n; save(); result(); }
      });
      document.getElementById('q-text').setAttribute('tabindex', '-1');
      document.getElementById('q-text').focus();
    }

    function result() {
      top.update(n, n, s.first.map(() => true));
      const right = s.first.filter(x => x === true).length;
      main.textContent = '';
      const again = el('button', { type: 'button', class: 'btn ghost', text: 'Làm lại từ đầu' });
      again.addEventListener('click', () => { const best = s.best; s = fresh(); s.best = best; s.i = 0; save(); ask(); });
      const list = el('ul', { class: 'review' });
      cfg.questions.forEach((q, i) => list.append(el('li', { class: s.first[i] ? '' : 'no' },
        el('b', { text: `Câu ${i + 1}: ${s.first[i] ? 'đúng ngay' : 'cần thử lại'}` }), el('span', { text: q.short || q.q }))));
      main.append(el('section', { class: 'card' },
        el('p', { class: 'q-label', text: 'Em làm xong rồi!' }),
        el('p', { class: 'result-score', text: `${right}/${n}` }),
        el('p', { class: 'lead', text: 'câu đúng ngay lần đầu.' }),
        el('p', { text: right === n ? cfg.done.all : right >= n - 2 ? cfg.done.most : cfg.done.few }),
        list,
        el('div', { class: 'actions' }, again)), sync);
    }

    s.done ? result() : intro();
    window.addEventListener('pagehide', () => { save(); lms.finish(); });
  }

  /* ================= KIỂM TRA =================
   * Không phản hồi trong lúc làm. Nộp bài thì chấm, báo điểm (0–100) và điểm
   * từng yêu cầu cần đạt về Moodle, rồi hiện từng câu kèm lời giải thích.
   * Làm lại được; Moodle giữ điểm cao nhất.
   */
  function test(cfg) {
    const lms = scorm();
    const st = store('ai4.bai3.' + cfg.id, lms);
    const main = document.querySelector('main');
    const n = cfg.questions.length;
    const top = topBar(cfg.title);
    const sync = el('p', { class: 'sync', role: 'status' });
    let s = st.read();
    if (!s || s.v !== 1 || !Array.isArray(s.orders) || s.orders.length !== n) s = fresh(null);
    function fresh(old) {
      return { v: 1, i: -1, answers: Array(n).fill(null), set: old ? ((old.set || 0) + 1) % 2 : 0, orders: null, submitted: false,
        best: old ? old.best : 0, bestGrade: old ? old.bestGrade : null, tries: old ? old.tries : 0, last: old ? old.last : null };
    }

    // Mỗi câu kiểm tra có 2 đề (đề gốc và đề "alt"). Lần làm lại đổi đề,
    // để điểm làm lại phản ánh hiểu bài chứ không phải nhớ đáp án lần trước.
    function pick(i) { const q = cfg.questions[i]; return (s.set === 1 && q.alt) ? Object.assign({}, q, q.alt) : q; }
    if (!Array.isArray(s.orders)) s.orders = cfg.questions.map((_, i) => makeOrder(pick(i)));
    function grade(answers) {
      const right = cfg.questions.map((_, i) => correct(pick(i), answers[i]));
      const byObj = cfg.objectives.map((o, oi) => {
        const idx = cfg.questions.map((q, i) => (q.obj === oi ? i : -1)).filter(i => i >= 0);
        return { got: idx.filter(i => right[i]).length, of: idx.length };
      });
      const total = right.filter(Boolean).length;
      return { right, byObj, total, pct: Math.round(total / n * 100) };
    }

    function save() {
      const data = st.write(s);
      const values = [
        ['cmi.core.lesson_location', s.submitted ? 'ket-qua' : 'cau-' + (s.i + 1)],
        ['cmi.core.exit', s.submitted ? '' : 'suspend'],
        ['cmi.suspend_data', data]
      ];
      if (s.tries > 0) {
        values.push(['cmi.core.lesson_status', 'completed'], ['cmi.core.score.min', 0], ['cmi.core.score.max', 100], ['cmi.core.score.raw', s.best]);
        const g = s.bestGrade || grade(s.answers);
        cfg.objectives.forEach((o, oi) => {
          values.push([`cmi.objectives.${oi}.id`, o.id], [`cmi.objectives.${oi}.score.min`, 0],
            [`cmi.objectives.${oi}.score.max`, g.byObj[oi].of], [`cmi.objectives.${oi}.score.raw`, g.byObj[oi].got],
            [`cmi.objectives.${oi}.status`, g.byObj[oi].got >= o.pass ? 'passed' : 'failed']);
        });
      } else {
        values.push(['cmi.core.lesson_status', 'incomplete']);
      }
      const ok = lms.set(values);
      sync.textContent = ok ? '' : 'Chưa lưu được lên Moodle. Em báo thầy cô nhé.';
    }

    function intro() {
      top.update(-1, n, s.answers.map(a => a !== null));
      main.textContent = '';
      const start = el('button', { type: 'button', class: 'btn', text: s.i >= 0 ? 'Làm tiếp →' : 'Bắt đầu làm bài →' });
      start.addEventListener('click', () => { if (s.i < 0) s.i = 0; save(); ask(); });
      main.append(el('div', { class: 'hero' },
        el('img', { src: cfg.img, alt: '' }),
        el('div', {}, el('h1', {}, cfg.heading[0], el('em', { text: cfg.heading[1] })), ...cfg.intro.map(t => el('p', { class: 'lead', text: t })),
          el('div', { class: 'actions' }, start))), sync);
      start.focus();
    }

    function ask() {
      const q = pick(s.i);
      top.update(s.i, n, s.answers.map(a => a !== null));
      const box = el('div');
      main.textContent = '';
      main.append(box, sync);
      const prev = el('button', { type: 'button', class: 'btn ghost', text: '← Câu trước', disabled: s.i === 0 });
      const last = s.i + 1 === n;
      const next = el('button', { type: 'button', class: 'btn', text: last ? 'Nộp bài' : 'Câu tiếp →' });
      const view = mount(box, q, { order: s.orders[s.i], answer: s.answers[s.i], label: `Câu ${s.i + 1} / ${n}`,
        onChange: v => { if (v !== null || s.answers[s.i] !== null) { s.answers[s.i] = v; save(); } top.update(s.i, n, s.answers.map(a => a !== null)); } });
      view.actions.prepend(prev, next);
      const confirm = el('div', { class: 'feedback no', hidden: true });
      box.querySelector('.card').append(confirm);
      prev.addEventListener('click', () => { speech.stop(); s.i--; save(); ask(); });
      next.addEventListener('click', () => {
        speech.stop();
        if (!last) { s.i++; save(); ask(); return; }
        const left = s.answers.filter(a => a === null).length;
        if (left && confirm.hidden) {
          confirm.hidden = false;
          confirm.textContent = '';
          const firstEmpty = s.answers.findIndex(a => a === null);
          const go = el('button', { type: 'button', class: 'btn small ghost', text: `Làm câu ${firstEmpty + 1}` });
          go.addEventListener('click', () => { s.i = firstEmpty; save(); ask(); });
          confirm.append(el('span', { text: `Em còn ${left} câu chưa làm. Bấm "Nộp bài" lần nữa nếu muốn nộp luôn. ` }), go);
          next.focus();
          return;
        }
        submit();
      });
      document.getElementById('q-text').setAttribute('tabindex', '-1');
      document.getElementById('q-text').focus();
    }

    function submit() {
      const g = grade(s.answers);
      s.submitted = true;
      s.tries = (s.tries || 0) + 1;
      s.last = g.pct;
      if (g.pct >= (s.best || 0)) { s.best = g.pct; s.bestGrade = g; }
      save();
      result();
    }

    function result() {
      const g = grade(s.answers);
      top.update(n, n, s.answers.map(() => true));
      main.textContent = '';
      const lv = cfg.level(g.byObj);
      const again = el('button', { type: 'button', class: 'btn ghost', text: 'Làm lại bài' });
      again.addEventListener('click', () => { s = fresh(s); s.orders = cfg.questions.map((_, i) => makeOrder(pick(i))); s.i = 0; save(); ask(); });
      const list = el('ul', { class: 'review' });
      cfg.questions.forEach((_, i) => { const q = pick(i); return list.append(el('li', { class: g.right[i] ? '' : 'no' },
        el('b', { text: `Câu ${i + 1} · ${g.right[i] ? 'Đúng' : s.answers[i] === null ? 'Chưa làm' : 'Chưa đúng'} · ${q.short}` }),
        el('span', { text: q.why }))); });
      const objs = el('ul', { class: 'review' });
      cfg.objectives.forEach((o, oi) => objs.append(el('li', { class: g.byObj[oi].got >= o.pass ? '' : 'no' },
        el('b', { text: `${o.name}: ${g.byObj[oi].got}/${g.byObj[oi].of} câu` }), el('span', { text: o.what }))));
      main.append(el('section', { class: 'card' },
        el('p', { class: 'q-label', text: 'Kết quả bài làm' }),
        el('p', { class: 'result-score', text: `${g.total}/${n} câu đúng` }),
        el('span', { class: 'level', text: lv.name }),
        el('p', { class: 'lead', text: lv.say }),
        s.tries > 1 ? el('p', { class: 'note', text: `Em đã làm ${s.tries} lần. Moodle giữ điểm cao nhất: ${s.best}/100.` }) : null,
        objs,
        el('h2', { class: 'q-text', text: 'Xem lại từng câu' }),
        list,
        el('div', { class: 'actions' }, again)), sync);
    }

    s.submitted ? result() : intro();
    window.addEventListener('pagehide', () => { save(); lms.finish(); });
  }

  window.TN = { mount, correct, makeOrder, scorm, store, speech, practice, test, el };
})();
