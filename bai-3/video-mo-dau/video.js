/* Video tương tác mở đầu Bài 3 · "Sóc tìm việc cho máy" · khởi động Tiết 5.
 * Video dừng 4 lần để hỏi. Trả lời đúng (hoặc xem đáp án sau 2 lần sai) mới xem tiếp.
 * Hoàn thành khi xem hết video và trả lời đủ 4 câu. Không gửi điểm.
 * Nội dung là dữ liệu minh họa, chờ người phụ trách Bài 3 duyệt. */
window.VIDEO_CAUHINH = {
  id: 'video-mo-dau.v1',
  // Lời dưới video [bắt đầu, kết thúc, chữ], trùng với chữ in trong video (để đọc to).
  caps: [
  [0.8, 8,  'Ở Bài 2, em đã dạy Mít bằng ảnh. Hôm nay, Sóc đi tìm việc cho máy.'],
  [8.6, 13.6, 'Đây là góc thu gom ở sân trường.'],
  [13.8, 20, 'Bạn Nam trực nhật. Bạn không biết bỏ lon vào thùng nào.'],
  [20.6, 27, 'Muốn giúp, máy phải học. Máy xem thật nhiều ảnh có ghi tên.'],
  [27.2, 34, 'Những thứ cho máy xem để học gọi là dữ liệu.'],
  [34.6, 40, 'Máy nhìn chiếc lon, rồi gợi ý thùng đúng.'],
  [40.2, 46, 'Bạn Nam vẫn tự bỏ lon vào thùng.'],
  [46.6, 58, 'Một ý tưởng AI có 3 miếng ghép: ai gặp khó, máy học từ gì, máy giúp gì.'],
  [58.6, 64, 'Vườn trường đã có lịch tưới cây rõ ràng.'],
  [64.2, 70, 'Việc này có cần máy không nhỉ?'],
  [70.6, 78, 'Giờ đến lượt em ghép ý tưởng nhé!']
],
  cues: [
    { at: 19.6, type: 'chon1', short: 'Ai đang gặp khó?',
      q: 'Ai đang gặp khó?',
      options: [
        { t: 'Bạn Nam trực nhật, khi chọn thùng cho lon.', ok: true },
        { t: 'Hai cái thùng rác.', ok: false },
        { t: 'Cả trường em.', ok: false }
      ],
      hint: 'Tìm một người, và việc người đó thấy khó.',
      why: 'Nói rõ ai gặp khó, và khó ở việc gì.' },
    { at: 33.6, type: 'chonnhieu', need: 2, short: 'Máy nên học từ gì?',
      q: 'Máy nên học từ gì để giúp bạn Nam?',
      options: [
        { t: 'Ảnh chai có ghi "chai"', ok: true },
        { t: 'Ảnh lon có ghi "lon"', ok: true },
        { t: 'Ảnh con mèo', ok: false },
        { t: 'Tiếng chuông trường', ok: false }
      ],
      hint: 'Máy cần xem ảnh chai, lon, và ảnh phải có tên.',
      why: 'Ảnh chai, lon có tên là dữ liệu để máy học.' },
    { at: 45.6, type: 'chon1', short: 'Máy giúp gì?',
      q: 'Máy giúp bạn Nam việc gì?',
      options: [
        { t: 'Gợi ý bỏ lon vào thùng nào.', ok: true },
        { t: 'Tự đi nhặt rác khắp trường.', ok: false },
        { t: 'Làm bài tập thay bạn Nam.', ok: false }
      ],
      hint: 'Máy học ảnh chai, lon. Vậy máy giúp được gì?',
      why: 'Máy học ảnh chai, lon nên gợi ý được thùng đúng.' },
    { at: 69.6, type: 'chon1', short: 'Tưới cây có cần AI?',
      q: 'Tưới cây theo lịch có cần AI không?',
      options: [
        { t: 'Không cần. Các bạn tự làm theo lịch.', ok: true },
        { t: 'Cần. Phải có máy mới tưới được.', ok: false }
      ],
      hint: 'Lịch đã ghi rõ ngày và tổ nào tưới.',
      why: 'Việc đã rõ ràng, tự làm được thì không cần AI.' }
  ]
};

(function () {
  'use strict';
  const cfg = window.VIDEO_CAUHINH;
  const { el, mount, correct, makeOrder, scorm, store, speech } = window.TN;
  const lms = scorm();
  const st = store('ai4.bai3.' + cfg.id, lms);
  const video = document.getElementById('video');
  const panel = document.getElementById('hoi');
  const note = document.getElementById('note');
  const sync = document.getElementById('sync');
  const n = cfg.cues.length;
  let s = st.read();
  if (!s || s.v !== 1 || !Array.isArray(s.answered) || s.answered.length !== n) s = { v: 1, answered: Array(n).fill(false), t: 0, ended: false };
  let asking = -1;
  let maxT = 0;
  const cho = document.getElementById('cho');

  // Nạp cả video vào bộ nhớ (blob) rồi mới phát: tua được ngay cả khi máy chủ
  // không trả từng đoạn tệp (HTTP Range), như một số cấu hình Moodle.
  (async function load() {
    const src = video.canPlayType('video/mp4') ? video.dataset.mp4 : video.dataset.webm;
    note.textContent = 'Đang tải video…';
    try {
      const r = await fetch(src);
      if (!r.ok) throw new Error(String(r.status));
      video.src = URL.createObjectURL(await r.blob());
    } catch (_) {
      video.src = src;
    }
    status();
  })();

  const nextCue = () => s.answered.findIndex(x => !x);
  const limit = () => { const k = nextCue(); return k < 0 ? Infinity : cfg.cues[k].at; };
  const done = () => s.ended && s.answered.every(Boolean);

  function save() {
    const data = st.write(s);
    const ok = lms.set([
      ['cmi.core.lesson_location', String(Math.floor(s.t))],
      ['cmi.core.lesson_status', done() ? 'completed' : 'incomplete'],
      ['cmi.core.exit', done() ? '' : 'suspend'],
      ['cmi.suspend_data', data]
    ]);
    sync.textContent = ok ? '' : 'Chưa lưu được lên Moodle. Em báo thầy cô nhé.';
  }
  function status() {
    const got = s.answered.filter(Boolean).length;
    note.textContent = done() ? 'Em đã xem hết video và trả lời đủ 4 câu. Hoàn thành!' : `Đã trả lời ${got}/${n} câu hỏi trong video.`;
  }

  // Không cho tua qua câu hỏi chưa trả lời.
  video.addEventListener('timeupdate', () => {
    if (asking >= 0) return;
    const k = nextCue();
    if (k >= 0 && video.currentTime >= cfg.cues[k].at) { video.currentTime = cfg.cues[k].at; ask(k); return; }
    maxT = Math.max(maxT, video.currentTime);
    if (Math.abs(video.currentTime - s.t) > 3) { s.t = video.currentTime; save(); }
    say();
  });
  let warnTimer = 0;
  video.addEventListener('seeking', () => {
    if (video.currentTime > limit() + 0.05) {
      video.currentTime = limit();
      note.textContent = 'Em trả lời câu hỏi rồi mới tua tới được nhé.';
      clearTimeout(warnTimer); warnTimer = setTimeout(status, 3000);
    }
  });
  video.addEventListener('play', () => { if (asking >= 0) video.pause(); });
  video.addEventListener('ended', () => { s.ended = true; s.t = 0; save(); status(); });

  // Đọc to lời dưới video (khi máy có giọng tiếng Việt và em bật).
  let readOn = false, lastCap = -1;
  const readBtn = el('button', { type: 'button', class: 'btn ghost small', 'data-say': '', hidden: true, 'aria-pressed': 'false', text: '🔊 Đọc lời: Tắt' });
  readBtn.addEventListener('click', () => { readOn = !readOn; readBtn.setAttribute('aria-pressed', String(readOn)); readBtn.textContent = '🔊 Đọc lời: ' + (readOn ? 'Bật' : 'Tắt'); if (!readOn) speech.stop(); });
  // Video đã có giọng đọc (Piper, giọng vi_VN vais1000), nên không gắn nút đọc bằng giọng của máy.
  function say() {
    if (!readOn || video.paused || !window.speechSynthesis) return;
    const i = cfg.caps.findIndex(c => video.currentTime >= c[0] && video.currentTime < c[1]);
    if (i < 0 || i === lastCap) return;
    lastCap = i;
    const voice = speechSynthesis.getVoices().find(v => /^vi(-|_|$)/i.test(v.lang));
    if (!voice) return;
    const u = new SpeechSynthesisUtterance(cfg.caps[i][2]); u.voice = voice; u.lang = voice.lang; u.rate = 0.95;
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  }

  function ask(k) {
    asking = k;
    video.pause();
    cho.hidden = false;
    try { if (document.fullscreenElement) document.exitFullscreen(); } catch (_) { /* bỏ qua */ }
    const q = cfg.cues[k];
    let tries = 0;
    panel.hidden = false;
    const check = el('button', { type: 'button', class: 'btn', text: 'Kiểm tra', disabled: true });
    const go = el('button', { type: 'button', class: 'btn', text: 'Xem tiếp video ▶', hidden: true });
    const again = el('button', { type: 'button', class: 'btn ghost', text: 'Làm lại câu này', hidden: true });
    const view = mount(panel, q, { order: makeOrder(q), label: `Video dừng · Câu ${k + 1} / ${n}`, onChange: v => { check.disabled = v === null; } });
    view.actions.prepend(check, again, go);
    check.addEventListener('click', () => {
      const a = view.value(); if (a === null) return;
      const good = correct(q, a); tries++; check.hidden = true;
      if (good) { view.show(false); view.say('Đúng rồi! ' + q.why, true); go.hidden = false; go.focus(); }
      else if (tries < 2) { view.show(false); view.say('Chưa đúng. Gợi ý: ' + q.hint, false); again.hidden = false; again.focus(); }
      else { view.show(true); view.say('Đáp án đúng đã được tô xanh. ' + q.why, false); go.hidden = false; go.focus(); }
    });
    again.addEventListener('click', () => { view.unlock(); again.hidden = true; check.hidden = false; check.disabled = view.value() === null; });
    go.addEventListener('click', () => {
      s.answered[k] = true; s.t = q.at; asking = -1; save(); status();
      panel.hidden = true; panel.textContent = ''; cho.hidden = true;
      video.currentTime = q.at + 0.05;
      video.play().catch(() => {});
      video.focus();
    });
    panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    document.getElementById('q-text').setAttribute('tabindex', '-1');
    document.getElementById('q-text').focus({ preventScroll: true });
  }

  video.addEventListener('loadedmetadata', () => {
    if (s.t > 1 && !done()) video.currentTime = Math.min(s.t, limit());
  }, { once: true });
  video.addEventListener('error', () => {
    note.textContent = 'Không mở được video trên máy này. Em báo thầy cô nhé.';
  });
  save();
  window.addEventListener('pagehide', () => { s.t = video.currentTime || s.t; save(); lms.finish(); });
})();
