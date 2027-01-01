(function () {
  'use strict';

  var root = document.querySelector('[data-shiguang-clock]');
  if (!root) return;

  var header = document.getElementById('page-header');
  if (!header) return;

  var timeEl = root.querySelector('[data-beijing-time]');
  var dateEl = root.querySelector('[data-beijing-date]');
  var sceneEl = root.querySelector('[data-beijing-scene]');
  var bgBase = root.getAttribute('data-bg-base') || '/img/shiguang/';
  if (bgBase.charAt(bgBase.length - 1) !== '/') bgBase += '/';

  var weekdays = {
    Sun: '星期日',
    Mon: '星期一',
    Tue: '星期二',
    Wed: '星期三',
    Thu: '星期四',
    Fri: '星期五',
    Sat: '星期六'
  };
  var seasonNames = { spring: '春日', summer: '夏日', autumn: '秋日', winter: '冬日' };
  var phaseNames = { day: '晴昼', dusk: '暮色', night: '星夜' };

  var formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    weekday: 'short',
    hourCycle: 'h23'
  });

  var currentUrl = '';
  var currentScene = '';

  function getBeijingParts(date) {
    var parts = {};
    formatter.formatToParts(date).forEach(function (part) {
      parts[part.type] = part.value;
    });
    return parts;
  }

  function getSeason(month) {
    if (month >= 3 && month <= 5) return 'spring';
    if (month >= 6 && month <= 8) return 'summer';
    if (month >= 9 && month <= 11) return 'autumn';
    return 'winter';
  }

  function getPhase(hour, minute) {
    var minutes = hour * 60 + minute;
    if (minutes >= 6 * 60 && minutes < 16 * 60 + 30) return 'day';
    if (minutes >= 16 * 60 + 30 && minutes < 19 * 60 + 30) return 'dusk';
    return 'night';
  }

  function updateBackground(scene) {
    var isPortrait = window.matchMedia('(max-width: 768px) and (orientation: portrait)').matches;
    var nextUrl = bgBase + (isPortrait ? 'portrait/' : 'landscape/') + scene + '.webp';
    if (nextUrl === currentUrl) return;
    currentUrl = nextUrl;
    header.style.backgroundImage = 'url("' + nextUrl + '")';
  }

  function tick() {
    var parts = getBeijingParts(new Date());
    var hour = Number(parts.hour);
    var minute = Number(parts.minute);
    var month = Number(parts.month);

    if (timeEl) timeEl.textContent = parts.hour + ':' + parts.minute + ':' + parts.second;
    if (dateEl) {
      dateEl.textContent = '北京时间 · ' + parts.year + '年' + month + '月' + Number(parts.day) + '日 ' +
        (weekdays[parts.weekday] || '');
    }

    var season = getSeason(month);
    var phase = getPhase(hour, minute);
    var scene = season + '-' + phase;
    currentScene = scene;

    if (sceneEl) sceneEl.textContent = seasonNames[season] + ' · ' + phaseNames[phase];
    updateBackground(scene);
  }

  tick();
  window.setInterval(tick, 1000);
  window.addEventListener('resize', function () {
    if (currentScene) updateBackground(currentScene);
  });
  window.addEventListener('orientationchange', function () {
    if (currentScene) updateBackground(currentScene);
  });
})();
