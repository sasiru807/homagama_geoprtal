// ============================================================
// Community board: comments + Geoportal suggestions.
// Stored in localStorage — this is a static-site stand-in so
// the feature works with zero backend. Swap for a real API/
// form service (e.g. Firebase, Formspree) before going live so
// all visitors share the same board.
// ============================================================

(function () {
  var COMMENTS_KEY = 'homagama_comments_v1';
  var SUGGEST_KEY = 'homagama_suggestions_v1';

  function load(key) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : [];
    } catch (e) { return []; }
  }
  function save(key, arr) {
    try { localStorage.setItem(key, JSON.stringify(arr)); } catch (e) { /* storage unavailable */ }
  }
  function formatTime(iso) {
    var d = new Date(iso);
    return d.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }) +
      ' · ' + d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
  }
  function escapeHtml(str) {
    var div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  // ---------------- Comments ----------------
  var commentForm = document.getElementById('commentForm');
  var commentList = document.getElementById('commentList');

  function renderComments() {
    var items = load(COMMENTS_KEY);
    commentList.innerHTML = '';
    if (items.length === 0) {
      commentList.innerHTML = '<p class="empty-state">No comments yet — be the first to say hello.</p>';
      return;
    }
    items.slice().reverse().forEach(function (item) {
      var card = document.createElement('div');
      card.className = 'comment-card';
      card.innerHTML =
        '<div class="comment-top"><strong>' + escapeHtml(item.name) + '</strong><time>' + formatTime(item.ts) + '</time></div>' +
        '<p>' + escapeHtml(item.message) + '</p>' +
        '<button class="comment-delete" data-id="' + item.id + '">Delete</button>';
      commentList.appendChild(card);
    });
  }

  if (commentForm) {
    commentForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('cName').value.trim();
      var message = document.getElementById('cMsg').value.trim();
      if (!name || !message) return;
      var items = load(COMMENTS_KEY);
      items.push({ id: Date.now().toString(36), name: name, message: message, ts: new Date().toISOString() });
      save(COMMENTS_KEY, items);
      commentForm.reset();
      renderComments();
    });

    commentList.addEventListener('click', function (e) {
      if (!e.target.classList.contains('comment-delete')) return;
      var id = e.target.getAttribute('data-id');
      var items = load(COMMENTS_KEY).filter(function (i) { return i.id !== id; });
      save(COMMENTS_KEY, items);
      renderComments();
    });

    renderComments();
  }

  // ---------------- Suggestions ----------------
  var suggestForm = document.getElementById('suggestForm');
  var suggestList = document.getElementById('suggestList');
  var CAT_LABELS = {
    civic: 'Civic & Government', health: 'Health', education: 'Education',
    transport: 'Transport', landmark: 'Landmark', religious: 'Religious'
  };

  function renderSuggestions() {
    var items = load(SUGGEST_KEY);
    suggestList.innerHTML = '';
    if (items.length === 0) {
      suggestList.innerHTML = '<p class="empty-state">No suggestions yet.</p>';
      return;
    }
    var heading = document.createElement('p');
    heading.className = 'badge-note';
    heading.style.marginBottom = '10px';
    heading.textContent = 'Pending suggestions (visible to the site owner in this browser):';
    suggestList.appendChild(heading);

    items.slice().reverse().forEach(function (item) {
      var card = document.createElement('div');
      card.className = 'comment-card';
      card.innerHTML =
        '<div class="comment-top"><strong>' + escapeHtml(item.place) + '</strong><time>' + formatTime(item.ts) + '</time></div>' +
        '<div class="gp-item-cat" style="font-family:var(--mono);font-size:.68rem;color:var(--teal);text-transform:uppercase;letter-spacing:.05em;margin-bottom:6px;">' + (CAT_LABELS[item.category] || item.category) + '</div>' +
        '<p>' + escapeHtml(item.desc || 'No description provided.') + '</p>' +
        '<button class="comment-delete" data-id="' + item.id + '">Remove</button>';
      suggestList.appendChild(card);
    });
  }

  if (suggestForm) {
    suggestForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var place = document.getElementById('sPlace').value.trim();
      var category = document.getElementById('sCat').value;
      var desc = document.getElementById('sDesc').value.trim();
      if (!place) return;
      var items = load(SUGGEST_KEY);
      items.push({ id: Date.now().toString(36), place: place, category: category, desc: desc, ts: new Date().toISOString() });
      save(SUGGEST_KEY, items);
      suggestForm.reset();
      renderSuggestions();
    });

    suggestList.addEventListener('click', function (e) {
      if (!e.target.classList.contains('comment-delete')) return;
      var id = e.target.getAttribute('data-id');
      var items = load(SUGGEST_KEY).filter(function (i) { return i.id !== id; });
      save(SUGGEST_KEY, items);
      renderSuggestions();
    });

    renderSuggestions();
  }
})();
