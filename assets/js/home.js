/*
 * Home page live data, straight from GitHub. No tokens, no backend.
 *
 *  - Latest public repositories   → api.github.com (60 requests/hour per visitor IP)
 *  - Learning log (LEARNED.md)    → raw.githubusercontent.com (no rate limit)
 *
 * Responses are cached in localStorage for 30 minutes. If GitHub can't be
 * reached, the snapshot already written in index.html stays on the page.
 *
 * To curate what shows up, edit CONFIG below.
 */
(function () {
  'use strict';

  var CONFIG = {
    user: 'zathazass',
    repoCount: 6,
    // Repositories that never appear in "Fresh from GitHub" or "Building".
    exclude: ['portfolio', 'zathazass', 'zathazass.github.io', 'innovacrystarentalmadurai.com'],
    learningLog: {
      repo: 'event-booking',
      branch: 'main',
      path: 'LEARNED.md',
      show: 5            // lessons shown from the latest day
    },
    cacheMinutes: 30
  };

  var LANG_COLORS = {
    Python: '#3572A5', TypeScript: '#3178c6', JavaScript: '#f1e05a', HTML: '#e34c26',
    CSS: '#563d7c', Shell: '#89e051', Go: '#00ADD8', Rust: '#dea584', Java: '#b07219',
    Dockerfile: '#384d54', 'Jupyter Notebook': '#DA5B0B'
  };

  /* ---------- helpers ---------- */
  function $(sel) { return document.querySelector(sel); }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  // Tiny inline-markdown: `code`, **bold**, *italic*. Input is escaped first.
  function inlineMarkdown(text) {
    return escapeHtml(text)
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>');
  }

  var rtf = window.Intl && Intl.RelativeTimeFormat ? new Intl.RelativeTimeFormat('en', { numeric: 'auto' }) : null;

  function timeAgo(iso) {
    var seconds = (new Date(iso).getTime() - Date.now()) / 1000;
    var units = [['year', 31536000], ['month', 2592000], ['week', 604800], ['day', 86400], ['hour', 3600], ['minute', 60]];
    for (var i = 0; i < units.length; i++) {
      if (Math.abs(seconds) >= units[i][1] || units[i][0] === 'minute') {
        // Round toward zero, like GitHub: 2.6 years is "2 years ago".
        var value = seconds < 0 ? Math.ceil(seconds / units[i][1]) : Math.floor(seconds / units[i][1]);
        if (value === 0) value = seconds < 0 ? -1 : 1;
        if (rtf) return rtf.format(value, units[i][0]);
        return Math.abs(value) + ' ' + units[i][0] + (Math.abs(value) === 1 ? '' : 's') + ' ago';
      }
    }
    return 'just now';
  }

  function capitalise(text) { return text.charAt(0).toUpperCase() + text.slice(1); }

  // "05-12-2026" → "5 Dec 2026"
  function formatLogDate(ddmmyyyy) {
    var p = ddmmyyyy.split('-').map(Number);
    if (p.length !== 3 || !p[0] || !p[1] || !p[2]) return ddmmyyyy;
    return new Date(p[2], p[1] - 1, p[0]).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  function cached(key, loader) {
    var storeKey = 'home-cache:' + key;
    var entry = null;
    try { entry = JSON.parse(localStorage.getItem(storeKey) || 'null'); } catch (e) { entry = null; }
    var fresh = entry && Date.now() - entry.t < CONFIG.cacheMinutes * 60 * 1000;
    if (fresh) return Promise.resolve(entry.data);

    return loader().then(function (data) {
      try { localStorage.setItem(storeKey, JSON.stringify({ t: Date.now(), data: data })); } catch (e) { /* storage full or blocked */ }
      return data;
    }).catch(function (err) {
      if (entry) return entry.data;   // stale is better than nothing
      throw err;
    });
  }

  function fetchJSON(url) {
    return fetch(url, { headers: { Accept: 'application/vnd.github+json' } }).then(function (res) {
      if (!res.ok) throw new Error(url + ' → ' + res.status);
      return res.json();
    });
  }

  function fetchText(url) {
    return fetch(url).then(function (res) {
      if (!res.ok) throw new Error(url + ' → ' + res.status);
      return res.text();
    });
  }

  /* ---------- GitHub repositories ---------- */
  function loadRepos() {
    return cached('repos', function () {
      return fetchJSON('https://api.github.com/users/' + CONFIG.user + '/repos?sort=pushed&per_page=100')
        .then(function (repos) {
          // Keep only what the page needs, so the cache stays small.
          return repos.map(function (r) {
            return {
              name: r.name, url: r.html_url, description: r.description, language: r.language,
              stars: r.stargazers_count, pushed: r.pushed_at, fork: r.fork, archived: r.archived
            };
          });
        });
    });
  }

  function repoCard(repo) {
    var color = LANG_COLORS[repo.language] || 'var(--muted)';
    var desc = repo.description
      ? '<span class="repo__desc">' + escapeHtml(repo.description) + '</span>'
      : '<span class="repo__desc repo__desc--empty">No description yet</span>';
    var lang = repo.language
      ? '<span class="lang"><i style="--c:' + color + '"></i>' + escapeHtml(repo.language) + '</span>'
      : '';
    var stars = repo.stars
      ? '<span class="repo__stars"><svg class="icon" aria-hidden="true"><use href="#i-star"/></svg>' + repo.stars + '</span>'
      : '';
    return (
      '<a class="repo" href="' + escapeHtml(repo.url) + '" target="_blank" rel="noopener">' +
        '<span class="repo__head"><svg class="icon" aria-hidden="true"><use href="#i-repo"/></svg>' +
        '<span class="repo__name">' + escapeHtml(repo.name) + '</span>' +
        '<svg class="icon repo__go" aria-hidden="true"><use href="#i-arrow"/></svg></span>' +
        desc +
        '<span class="repo__meta">' + lang + stars + '<span>Updated ' + escapeHtml(timeAgo(repo.pushed)) + '</span></span>' +
      '</a>'
    );
  }

  function renderRepos(all) {
    var exclude = CONFIG.exclude.map(function (n) { return n.toLowerCase(); });
    var visible = all.filter(function (r) {
      return !r.fork && !r.archived && exclude.indexOf(r.name.toLowerCase()) === -1;
    });
    if (!visible.length) return;

    var grid = $('[data-gh-repos]');
    if (grid) grid.innerHTML = visible.slice(0, CONFIG.repoCount).map(repoCard).join('');

    var count = $('[data-gh-count]');
    if (count) count.textContent = all.filter(function (r) { return !r.fork; }).length;

    // Latest push across everything public, including this site.
    var latest = all.slice().sort(function (a, b) { return new Date(b.pushed) - new Date(a.pushed); })[0];
    var last = $('[data-gh-last]');
    if (last && latest) last.textContent = capitalise(timeAgo(latest.pushed));

    // "Building" = the most recently pushed project that isn't excluded.
    var building = visible[0];
    var card = $('[data-now-building]');
    if (card && building) {
      card.querySelector('[data-now-name]').textContent = building.name;
      card.querySelector('[data-now-desc]').textContent = building.description || 'Fresh on GitHub.';
      card.querySelector('[data-now-meta]').textContent =
        (building.language ? building.language + ' · ' : '') + 'pushed ' + timeAgo(building.pushed);
      card.querySelector('[data-now-link]').setAttribute('href', building.url);
    }

    var status = $('[data-gh-status]');
    if (status && building) {
      status.innerHTML = 'Pushed to <strong>' + escapeHtml(building.name) + '</strong> · ' + escapeHtml(timeAgo(building.pushed));
    }
  }

  /* ---------- Learning log ---------- */
  function parseLog(markdown) {
    // "## Day 3 (05-12-2026)" sections, each with "1. lesson" lines.
    return markdown.split(/^##\s+/m).slice(1).map(function (section) {
      var lines = section.split('\n');
      var heading = lines[0].trim();
      var match = heading.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
      var lessons = lines
        .map(function (line) { var m = line.match(/^\s*\d+\.\s+(.*\S)\s*$/); return m ? m[1] : null; })
        .filter(Boolean);
      return { title: match ? match[1] : heading, date: match ? match[2] : '', lessons: lessons };
    }).filter(function (day) { return day.lessons.length; });
  }

  function loadLog() {
    var log = CONFIG.learningLog;
    return cached('log', function () {
      return fetchText('https://raw.githubusercontent.com/' + CONFIG.user + '/' + log.repo + '/' + log.branch + '/' + log.path);
    });
  }

  function renderLog(markdown) {
    var days = parseLog(markdown);
    if (!days.length) return;
    var latest = days[days.length - 1];
    var total = days.reduce(function (sum, d) { return sum + d.lessons.length; }, 0);

    var title = $('[data-log-title]');
    if (title) {
      title.innerHTML = escapeHtml(latest.title) +
        (latest.date ? ' <span>· ' + escapeHtml(formatLogDate(latest.date)) + '</span>' : '');
    }
    var list = $('[data-log-list]');
    if (list) {
      list.innerHTML = latest.lessons.slice(0, CONFIG.learningLog.show).map(function (lesson) {
        return '<li>' + inlineMarkdown(lesson) + '</li>';
      }).join('');
    }
    document.querySelectorAll('[data-log-total], [data-log-total-2]').forEach(function (el) { el.textContent = total; });
    var daysEl = $('[data-log-days]');
    if (daysEl) daysEl.textContent = days.length;

    // Hero card: the newest lesson written down.
    var quote = $('[data-log-latest]');
    if (quote) quote.innerHTML = inlineMarkdown(latest.lessons[latest.lessons.length - 1]);
    var day = $('[data-log-day]');
    if (day) day.textContent = latest.title;
  }

  /* ---------- go ---------- */
  function warn(err) {
    if (window.console) console.warn('[home] keeping the built-in snapshot:', err && err.message ? err.message : err);
  }

  loadRepos().then(renderRepos).catch(warn);
  loadLog().then(renderLog).catch(warn);
})();
