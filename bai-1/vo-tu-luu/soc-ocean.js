'use strict';

(() => {
  const names = { f: 'Cá', n: 'Không phải cá' };
  const learning = ['01', '02', '03', '04', '07', '08', '09', '10'];
  const keys = ['f', 'n', 'f', 'n', 'n', 'f', 'n', 'n'];
  const trials = [{ image: '05', truth: 'f' }, { image: '06', truth: 'n' }];
  const beforeCount = 4;
  const valid = label => Object.hasOwn(names, label);

  // The nearest training image supplies the prediction. Test answers never enter training.
  function train(labels) {
    const examples = labels.map((label, i) => ({ pixels: window.SocOceanPixels[learning[i]], label }));
    return image => {
      const pixels = window.SocOceanPixels[image];
      let closest = Infinity;
      let label = '';
      for (const example of examples) {
        const distance = example.pixels.reduce((sum, value, i) => sum + (value - pixels[i]) ** 2, 0);
        if (distance < closest) {
          closest = distance;
          label = example.label;
        }
      }
      return label;
    };
  }

  function completedLegacy(value) {
    return value?.v !== 3 && value?.trained === true && value.labels?.length === beforeCount &&
      value.labels.every(valid) && new Set(value.labels).size === 2 &&
      value.checked?.length === trials.length && value.checked.every(valid);
  }

  function normalize(value) {
    if (completedLegacy(value)) return value;
    const labels = (Array.isArray(value?.labels) ? value.labels : []).slice(0, learning.length);
    const firstMismatch = labels.findIndex((label, i) => label !== keys[i]);
    if (firstMismatch !== -1) labels.length = firstMismatch;
    const checks = value?.v === 3 && Array.isArray(value.checks)
      ? value.checks.slice(0, 4).filter(valid) : [];
    return { v: 3, started: value?.started === true || labels.length > 0, labels, checks,
      feedback: value?.feedback === true && checks.length > 0, done: value?.done === true && checks.length === 4 };
  }

  function compare(labels, checks) {
    const predict = train(labels);
    return trials.map((card, i) => {
      const guess = predict(card.image);
      return { anh: 'Ảnh thử ' + (i === 0 ? 'A' : 'B'), may: names[guess],
        em: names[checks[i]], doiChieuDung: card.truth === checks[i], mayDoanDung: card.truth === guess };
    });
  }

  const score = items => items.filter(item => item.mayDoanDung).length;

  function evidence(value) {
    const run = normalize(value);
    if (completedLegacy(run)) {
      const old = compare(run.labels, run.checked);
      return { thaoTac: 'Gắn nhãn 4 ảnh, thử với 2 ảnh mới.',
        quanSat: old.map(item => item.anh + ' · Máy: ' + item.may + ' · Em: ' + item.em).join('\n'), doiChieu: old };
    }
    if (!run.done) return null;
    const before = compare(run.labels.slice(0, beforeCount), run.checks.slice(0, 2));
    const after = compare(run.labels, run.checks.slice(2));
    return { thaoTac: 'Dạy máy với 4 ảnh, thử 2 ảnh mới. Thêm 4 ảnh khác rồi thử lại cùng 2 ảnh.',
      quanSat: 'Máy đoán đúng ' + score(before) + '/2 ảnh lúc đầu và ' + score(after) + '/2 ảnh sau khi học thêm.',
      doiChieu: after, truocKhiBoSung: before };
  }

  const button = (action, text) => '<button type="button" class="btn" data-action="' + action + '">' + text + '</button>';
  const choices = '<div class="ocean-actions"><button type="button" class="choice" data-label="f">Cá</button>' +
    '<button type="button" class="choice" data-label="n">Không phải cá</button></div>';

  function mount(host, { initial, onChange, disabled = false }) {
    let run = normalize(initial);
    let readOnly = disabled;

    function stage() {
      if (evidence(run)) return 'done';
      if (!run.started) return 'intro';
      if (run.labels.length < beforeCount || (run.checks.length >= 2 && !run.feedback && run.labels.length < learning.length)) return 'teach';
      return 'test';
    }

    function draw(focus = false) {
      let title = '', detail = '', content = '', controls = '', progress = '';
      const phase = stage();
      if (phase === 'done') {
        title = 'Em đã giúp máy học tốt hơn thế nào?';
        detail = evidence(run).quanSat;
        content = '<p>Máy đoán dựa vào ví dụ. Khi máy nhầm, em kiểm tra nhãn, cho máy học thêm ảnh khác nhau rồi thử lại.</p>';
      } else if (phase === 'intro') {
        title = 'Giúp Sóc phân loại ảnh dưới biển';
        detail = 'Gặp cá, Sóc để cá bơi. Gặp đồ vật khác, Sóc tách ra để dọn biển.';
        content = '<div class="ocean-story" aria-label="Cách chơi"><img src="assets/ocean/01.png" alt="Một con cá" width="104" height="70">' +
          '<p><strong>Cho máy xem ví dụ.</strong> Em chọn nhãn Cá hoặc Không phải cá. Sau đó em xem máy có đoán đúng với ảnh mới không.</p></div>';
        controls = button('start', 'Bắt đầu dạy máy');
      } else {
        const extra = run.labels.length >= beforeCount && run.checks.length >= 2 && !(run.feedback && run.checks.length === 2);
        const index = run.labels.length;
        const checkIndex = run.checks.length - Number(run.feedback);
        const card = trials[checkIndex % 2];
        const image = phase === 'teach' ? learning[index] : card.image;
        const figure = '<figure class="ocean-card"><img src="assets/ocean/' + image + '.png" alt="' +
          (phase === 'teach' ? 'Hình minh họa để dạy máy' : 'Ảnh cần đối chiếu') + '" width="192" height="128"></figure>';
        content = figure;
        if (phase === 'teach') {
          title = extra ? '3. Cho máy học thêm' : '1. Cho máy xem ví dụ';
          progress = 'Ảnh ' + (index % beforeCount + 1) + ' / ' + beforeCount;
          detail = extra ? 'Gắn nhãn cho ảnh mới để máy có thêm ví dụ.' : 'Em nhìn ảnh và chọn nhãn phù hợp.';
          controls = choices;
        } else {
          title = extra ? '4. Thử lại cùng ảnh' : '2. Thử máy với ảnh mới';
          progress = 'Ảnh ' + (checkIndex % 2 + 1) + ' / ' + trials.length;
          detail = extra ? 'Máy đã học thêm. Em nhìn lại ảnh và đối chiếu lần nữa.' :
            'Máy chưa học ảnh này. Theo em, ảnh này thuộc nhóm nào?';
          const predicted = train(run.labels)(image);
          if (run.feedback) {
            content += '<p class="ocean-prediction">Máy đoán: ' + names[predicted] + ' · Đáp án: ' + names[card.truth] + '</p>';
            content += '<p>' + (run.checks[checkIndex] === card.truth ? 'Em chọn đúng. ' : 'Em xem lại ảnh nhé. ') +
              (predicted === card.truth ? 'Lần này máy đoán đúng.' :
                extra ? 'Máy vẫn nhầm. Sau này em có thể bổ sung ảnh tương tự rồi thử lại.' :
                  'Máy đoán nhầm. Lượt sau em sẽ cho máy xem thêm ví dụ, gồm cả đồ vật giống ảnh này.') + '</p>';
            if (run.checks.length === 2) {
              const before = compare(run.labels, run.checks);
              content += '<p>Máy đúng ' + score(before) + '/2 ảnh. Thêm bốn ví dụ rồi kiểm tra lại nhé.</p>';
            }
            const nextLabel = run.checks.length === 2 ? 'Dạy thêm ảnh' :
              run.checks.length === 4 ? 'Xem kết quả' : 'Xem ảnh tiếp theo';
            controls = button('advance', nextLabel);
          } else {
            controls = choices;
          }
        }
      }
      host.innerHTML = '<div class="ocean-top"><h2 tabindex="-1">' + title + '</h2>' +
        (progress ? '<span>' + progress + '</span>' : '') + '</div><p>' + detail + '</p>' +
        content + (readOnly ? '' : controls) + '<p class="ocean-feedback" role="status"></p>';
      if (focus) host.querySelector('h2').focus();
    }

    host.addEventListener('click', event => {
      const target = event.target.closest('button');
      if (readOnly || !target) return;
      const phase = stage();
      if (target.dataset.action === 'start') {
        run.started = true;
      } else if (target.dataset.action === 'advance') {
        run.feedback = false;
        run.done = run.checks.length === 4;
      } else if (target.dataset.label && phase === 'teach') {
        if (target.dataset.label !== keys[run.labels.length]) {
          host.querySelector('[role="status"]').textContent = 'Em nhìn kỹ hình rồi chọn nhãn còn lại nhé.';
          return;
        }
        run.labels.push(target.dataset.label);
      } else if (target.dataset.label && phase === 'test' && !run.feedback) {
        run.checks.push(target.dataset.label);
        run.feedback = true;
      } else return;
      onChange(normalize(run));
      draw(true);
    });
    draw();
    return {
      reset() { run = normalize(null); draw(); },
      lock() { readOnly = true; draw(); },
    };
  }
  window.SocOcean = { mount, evidence };
})();
