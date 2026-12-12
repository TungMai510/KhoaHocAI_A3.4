'use strict';

(() => {
  const school = 'https://elearning.fit.hcmue.edu.vn';
  const legacySchool = 'https://nhom7ai-hcmue.moodlecloud.com';
  const framed = window.self !== window.top;
  const scorm = location.origin === school || location.origin === legacySchool;
  let referrer;
  try {
    referrer = new URL(document.referrer);
  } catch {
    referrer = null;
  }

  const moodle = referrer?.origin === school || referrer?.origin === legacySchool
    ? referrer : null;
  const course = moodle?.pathname === '/course/view.php' ||
    moodle?.pathname === '/course/section.php';
  const navigation = document.createElement('nav');
  navigation.className = 'bai1-navigation';
  navigation.setAttribute('aria-label', 'Điều hướng bài học');

  function link(label, href, target) {
    const element = document.createElement('a');
    element.className = 'azota-expand';
    element.textContent = label;
    element.href = href;
    element.target = target;
    element.rel = 'noopener';
    navigation.append(element);
    return element;
  }

  if (framed && !scorm) {
    const expand = link('Mở rộng bài ↗', location.href, '_blank');
    expand.title = 'Mở bài trong thẻ mới';
    expand.addEventListener('click', () => {
      const url = new URL(location.href);
      if (moodle?.origin === legacySchool) url.searchParams.set('classroom', 'moodle');
      expand.href = url.href;
    });
  } else if (document.fullscreenEnabled) {
    const expand = document.createElement('button');
    const label = () => {
      expand.textContent = document.fullscreenElement ? 'Thoát toàn màn hình' : 'Toàn màn hình';
    };
    expand.type = 'button';
    label();
    expand.addEventListener('click', async () => {
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else await document.documentElement.requestFullscreen();
      } catch {
        expand.textContent = 'Dùng nút phóng to của trình duyệt';
      }
    });
    document.addEventListener('fullscreenchange', label);
    navigation.append(expand);
  }

  const returnUrl = moodle?.origin === legacySchool || location.origin === legacySchool
    ? (course ? moodle.href : legacySchool + '/course/view.php?id=10')
    : school + '/course/section.php?id=47';
  link('Về Moodle', returnUrl, framed && !scorm ? '_blank' : '_top');
  document.body.classList.add('has-bai1-navigation');
  document.body.prepend(navigation);
})();
