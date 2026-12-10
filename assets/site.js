(function () {
  var toggle = document.querySelector('.menu-toggle');
  var panel = document.querySelector('.menu-panel');

  function closeMenu() {
    if (!panel) return;
    panel.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }

  if (toggle && panel) {
    toggle.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = panel.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('click', function (e) {
      if (!panel.contains(e.target)) closeMenu();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
  }

  // Section tabs: only switch panels in the same tab group.
  document.querySelectorAll('[data-tabs]').forEach(function (group) {
    var buttons = group.querySelectorAll('.tabs button');

    function select(name) {
      buttons.forEach(function (b) {
        b.setAttribute('aria-selected', b.dataset.tab === name ? 'true' : 'false');
      });
      group.querySelectorAll('.tab-panel').forEach(function (p) {
        p.hidden = p.dataset.panel !== name;
      });
    }

    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        select(b.dataset.tab);
      });
    });

    var hash = location.hash.slice(1);
    if (hash && group.querySelector('.tab-panel[data-panel="' + hash + '"]')) select(hash);
  });
})();
