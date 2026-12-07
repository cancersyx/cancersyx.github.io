(function () {
  var input = document.getElementById('blogSearchInput');
  if (!input) return;
  var list = document.getElementById('blogPostList');
  var count = document.getElementById('blogCount');
  var clear = document.getElementById('blogSearchClear');
  var empty = document.getElementById('blogEmpty');
  var emptyKw = document.getElementById('blogEmptyKw');
  if (!list || !count) return;

  var rows = Array.prototype.slice.call(list.querySelectorAll('.post-row[data-title]'));
  var total = rows.length;

  function run() {
    var q = input.value.trim().toLowerCase();
    var matched = 0;

    var lastVisible = null;
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      row.classList.remove('last-visible');
      var title = (row.getAttribute('data-title') || '').toLowerCase();
      var show = !q || title.indexOf(q) !== -1;
      row.style.display = show ? '' : 'none';
      if (show) {
        matched++;
        lastVisible = row;
      }
    }

    if (lastVisible) lastVisible.classList.add('last-visible');

    if (clear) clear.style.display = q ? 'block' : 'none';
    count.textContent = q ? ('找到 ' + matched + ' 篇（共 ' + total + ' 篇）') : ('共 ' + total + ' 篇');
    if (empty) {
      empty.style.display = (q && matched === 0) ? 'block' : 'none';
      if (emptyKw) emptyKw.textContent = input.value.trim();
    }
  }

  input.addEventListener('input', run);
  if (clear) {
    clear.addEventListener('click', function () {
      input.value = '';
      run();
      input.focus();
    });
  }
})();
