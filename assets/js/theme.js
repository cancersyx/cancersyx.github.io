(function () {
  var KEY = 'theme';
  var root = document.documentElement;
  var btn = document.getElementById('theme-toggle');
  var icon = document.getElementById('theme-icon');
  var menu = document.getElementById('theme-menu');
  if (!btn || !icon || !menu) return;

  var ICONS = {
    light: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4.5"/><line x1="12" y1="2.5" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="21.5"/><line x1="2.5" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="21.5" y2="12"/><line x1="4.6" y1="4.6" x2="6.3" y2="6.3"/><line x1="17.7" y1="17.7" x2="19.4" y2="19.4"/><line x1="4.6" y1="19.4" x2="6.3" y2="17.7"/><line x1="17.7" y1="6.3" x2="19.4" y2="4.6"/></svg>',
    dark: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg>',
    system: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="13" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>'
  };
  var LABELS = { light: '浅色', dark: '深色', system: '跟随系统' };

  function systemDark() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  function getMode() {
    var m = null;
    try { m = localStorage.getItem(KEY); } catch (e) {}
    return (m === 'light' || m === 'dark' || m === 'system') ? m : 'system';
  }
  function resolved(mode) {
    if (mode === 'dark') return 'dark';
    if (mode === 'light') return 'light';
    return systemDark() ? 'dark' : 'light';
  }
  function apply(mode) {
    root.setAttribute('data-theme', resolved(mode));
    icon.innerHTML = ICONS[mode] || ICONS.system;
    btn.setAttribute('aria-label', '当前主题：' + (LABELS[mode] || '跟随系统'));
    var opts = menu.querySelectorAll('.theme-opt');
    for (var i = 0; i < opts.length; i++) {
      opts[i].setAttribute('aria-checked', opts[i].getAttribute('data-mode') === mode ? 'true' : 'false');
    }
  }

  var mode = getMode();
  apply(mode);

  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    if (menu.hasAttribute('hidden')) {
      menu.removeAttribute('hidden');
      btn.setAttribute('aria-expanded', 'true');
    } else {
      menu.setAttribute('hidden', '');
      btn.setAttribute('aria-expanded', 'false');
    }
  });
  menu.addEventListener('click', function (e) { e.stopPropagation(); });
  document.addEventListener('click', function () {
    menu.setAttribute('hidden', '');
    btn.setAttribute('aria-expanded', 'false');
  });

  var opts = menu.querySelectorAll('.theme-opt');
  for (var i = 0; i < opts.length; i++) {
    opts[i].addEventListener('click', function () {
      mode = this.getAttribute('data-mode');
      try { localStorage.setItem(KEY, mode); } catch (e) {}
      apply(mode);
      menu.setAttribute('hidden', '');
      btn.setAttribute('aria-expanded', 'false');
    });
  }

  var mq = window.matchMedia('(prefers-color-scheme: dark)');
  function onSys() { if (getMode() === 'system') apply('system'); }
  if (mq.addEventListener) mq.addEventListener('change', onSys);
  else if (mq.addListener) mq.addListener(onSys);
})();
