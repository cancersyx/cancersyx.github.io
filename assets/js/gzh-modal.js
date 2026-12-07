(function () {
  var modal = document.getElementById('gzhModal');
  if (!modal) return;

  var nameEl = modal.querySelector('.gzh-modal__name-text');
  var qrEl = modal.querySelector('.gzh-modal__qr-img');
  var copyBtn = modal.querySelector('.gzh-modal__copy');
  var nameBtn = modal.querySelector('.gzh-modal__name');
  var lastFocused = null;
  var gzhName = '';

  function openModal(trigger) {
    gzhName = trigger.getAttribute('data-gzh-name') || '';
    var qr = trigger.getAttribute('data-gzh-qr') || '';
    nameEl.textContent = gzhName;
    if (qr) qrEl.src = qr;
    lastFocused = document.activeElement;
    modal.hidden = false;
    if (copyBtn) copyBtn.focus();
  }

  function closeModal() {
    modal.hidden = true;
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  function copyName() {
    if (!gzhName) return;
    function done() {
      if (!copyBtn) return;
      copyBtn.textContent = '已复制，去微信搜索关注';
      setTimeout(function () { copyBtn.textContent = '复制公众号名称'; }, 1800);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(gzhName).then(done).catch(function () { fallback(); });
    } else {
      fallback();
    }
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = gzhName;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); done(); } catch (e) {}
      document.body.removeChild(ta);
    }
  }

  var grid = document.querySelectorAll('.grid');
  for (var i = 0; i < grid.length; i++) {
    grid[i].addEventListener('click', function (e) {
      var btn = e.target.closest('[data-gzh-open]');
      if (!btn) return;
      e.preventDefault();
      openModal(btn);
    });
  }

  modal.addEventListener('click', function (e) {
    if (e.target.closest('[data-gzh-close]')) {
      closeModal();
      return;
    }
    if (e.target.closest('[data-gzh-copy]')) copyName();
  });

  document.addEventListener('keydown', function (e) {
    if (!modal.hidden && e.key === 'Escape') closeModal();
  });
})();
