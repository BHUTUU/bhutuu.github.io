(function () {
  var input = document.getElementById('topic-search');
  var list = document.getElementById('topic-list');
  if (!input || !list) return;

  var empty = document.getElementById('topic-empty');
  var items = Array.prototype.slice.call(list.querySelectorAll('[data-topic]'));
  var headings = Array.prototype.slice.call(list.querySelectorAll('.topic-group'));

  function clearMarks(node) {
    node.querySelectorAll('mark').forEach(function (m) {
      m.replaceWith(document.createTextNode(m.textContent));
    });
  }

  function mark(node, term) {
    if (!term) return;
    var walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (n) {
      var i = n.nodeValue.toLowerCase().indexOf(term);
      if (i < 0) return;
      var range = document.createRange();
      range.setStart(n, i);
      range.setEnd(n, i + term.length);
      var m = document.createElement('mark');
      range.surroundContents(m);
    });
  }

  function filter() {
    var term = input.value.trim().toLowerCase();
    var shown = 0;

    items.forEach(function (item) {
      clearMarks(item);
      var hit = !term || item.textContent.toLowerCase().indexOf(term) > -1;
      item.hidden = !hit;
      if (hit) {
        shown++;
        mark(item.querySelector('.topic-title'), term);
      }
    });

    headings.forEach(function (h) {
      var any = false;
      h.nextElementSibling.querySelectorAll('[data-topic]').forEach(function (i) {
        if (!i.hidden) any = true;
      });
      h.hidden = !any;
    });

    empty.hidden = shown > 0;
  }

  input.addEventListener('input', filter);

  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && document.activeElement !== input) {
      e.preventDefault();
      input.focus();
    }
  });
})();
