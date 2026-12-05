(() => {
  const counter = 113222336;
  const key = 'racksketch.analytics-choice';
  const edition = '2026-12-04';
  const panel = document.getElementById('analytics-settings');
  const settings = document.querySelector('[data-analytics-settings]');
  const status = panel.querySelector('[data-analytics-status]');
  const production = location.protocol === 'https:' && location.hostname === 'racksketch.ru';
  let started = false;
  let deadlineTimer;
  window.disableYaCounter113222336 = true;

  function validChoice() {
    try {
      const item = JSON.parse(localStorage.getItem(key));
      if (item && item.edition === edition && ['allow', 'deny'].includes(item.value) &&
          Number.isFinite(item.until) && item.until > Date.now()) return item;
    } catch { /* Missing or inaccessible storage keeps analytics disabled. */ }
    return null;
  }

  function stopCounter() {
    window.disableYaCounter113222336 = true;
    if (started) location.reload();
  }

  function startCounter() {
    if (started || !production || validChoice()?.value !== 'allow') return;
    started = true;
    window.disableYaCounter113222336 = false;
    window.ym = function () { (window.ym.a = window.ym.a || []).push(arguments); };
    window.ym.l = Date.now();
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://mc.yandex.ru/metrika/tag.js';
    document.head.append(tag);
    window.ym(counter, 'init', {clickmap: true, trackLinks: true, accurateTrackBounce: true, webvisor: true});
  }

  function refresh() {
    const choice = validChoice();
    clearTimeout(deadlineTimer);
    if (choice) {
      deadlineTimer = setTimeout(refresh, Math.min(choice.until - Date.now() + 1, 2147483647));
    }
    if (choice?.value === 'allow') startCounter();
    else stopCounter();
    panel.hidden = choice !== null && location.hash !== '#analytics-settings';
    status.textContent = !choice ? '' : choice.value === 'allow' ? 'Ваш текущий выбор — аналитика разрешена.' : 'Ваш текущий выбор — аналитика выключена.';
  }

  function choose(value) {
    const now = new Date();
    const end = new Date(now);
    end.setFullYear(end.getFullYear() + 1);
    try {
      localStorage.setItem(key, JSON.stringify({value, edition, at: now.getTime(), until: end.getTime()}));
    } catch {
      stopCounter();
      status.textContent = 'Браузер не сохраняет выбор. Аналитика выключена.';
      if (value === 'deny') panel.hidden = true;
      return;
    }
    if (location.hash === '#analytics-settings') history.replaceState(null, '', location.pathname + location.search);
    refresh();
    if (document.activeElement && panel.contains(document.activeElement)) settings.focus({preventScroll: true});
  }

  panel.querySelectorAll('[data-choice]').forEach(button => {
    button.addEventListener('click', () => choose(button.dataset.choice));
  });
  settings.addEventListener('click', event => {
    event.preventDefault();
    panel.hidden = false;
    panel.querySelector('h2').focus({preventScroll: true});
  });
  for (const link of document.querySelectorAll('[data-download]')) {
    link.addEventListener('click', () => {
      if (started && validChoice()?.value === 'allow') window.ym(counter, 'reachGoal', 'trial_download');
    });
  }
  for (const link of document.querySelectorAll('[data-donate]')) {
    link.addEventListener('click', () => {
      if (started && validChoice()?.value === 'allow') window.ym(counter, 'reachGoal', 'donate_click');
    });
  }
  addEventListener('storage', event => { if (event.key === key || event.key === null) refresh(); });
  addEventListener('pageshow', refresh);
  addEventListener('hashchange', refresh);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); });
  refresh();
})();
