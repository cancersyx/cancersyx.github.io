(function () {
  var bar = document.getElementById('filterBar');
  if (!bar) return;
  var grid = document.getElementById('projectGrid');
  if (!grid) return;
  var cards = grid.querySelectorAll('.card[data-category]');

  bar.addEventListener('click', function (e) {
    var btn = e.target.closest('.filter-pill');
    if (!btn || !bar.contains(btn)) return;

    var filter = btn.getAttribute('data-filter');

    var pills = bar.querySelectorAll('.filter-pill');
    for (var i = 0; i < pills.length; i++) {
      pills[i].classList.remove('active');
    }
    btn.classList.add('active');

    for (var j = 0; j < cards.length; j++) {
      var cat = cards[j].getAttribute('data-category');
      var show = (filter === 'all' || cat === filter);
      cards[j].style.display = show ? '' : 'none';
    }
  });

  var modal = document.getElementById('noticeModal');
  if (!modal) return;

  var titleEl = modal.querySelector('.notice-modal__title');
  var badgeEl = modal.querySelector('.notice-modal__badge');
  var descEl = modal.querySelector('.notice-modal__desc');
  var okBtn = modal.querySelector('.notice-modal__ok');
  var lastFocused = null;

  function openModal(card) {
    var name = card.getAttribute('data-name') || '';
    var category = card.getAttribute('data-category') || '';
    titleEl.textContent = name;
    badgeEl.textContent = (category ? category + ' · ' : '') + '敬请期待';
    descEl.textContent = '感谢你对《' + name + '》的关注。该作品目前仍在完善中，暂未对外开放下载。正式上线信息将第一时间在本站公布，敬请期待。';
    lastFocused = document.activeElement;
    modal.hidden = false;
    if (okBtn) okBtn.focus();
  }

  function closeModal() {
    modal.hidden = true;
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  grid.addEventListener('click', function (e) {
    var card = e.target.closest('.card[data-notice]');
    if (!card) return;
    e.preventDefault();
    openModal(card);
  });

  modal.addEventListener('click', function (e) {
    if (e.target.closest('[data-close]')) closeModal();
  });

  document.addEventListener('keydown', function (e) {
    if (!modal.hidden && e.key === 'Escape') closeModal();
  });
})();
