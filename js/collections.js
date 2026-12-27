/* ==========================================================================
   DEBAGZ GAMES — DATA-DRIVEN COLLECTIONS
   Renders news, software, games library and detail pages from the plain
   lists in  data/news.js,  data/games.js  and  data/software.js.
   No build step, no dependencies — edit the data files, drop images in
   assets/images/<collection>/, and the pages update themselves.
   ========================================================================== */
(function () {
  'use strict';

  var FALLBACK_COVER = 'assets/images/game-placeholder.webp';

  var CATEGORY_META = {
    news:   { label: 'NEWS',   fa: 'اخبار' },
    review: { label: 'REVIEW', fa: 'بررسی و نقد' },
    devlog: { label: 'DEVLOG', fa: 'دفترچهٔ توسعه' }
  };

  var STATUS_META = {
    released:         { label: 'RELEASED',        fa: 'منتشر شده',       tone: 'live' },
    demo:             { label: 'DEMO',            fa: 'دمو',             tone: 'live' },
    beta:             { label: 'BETA',            fa: 'نسخهٔ بتا',       tone: 'dev' },
    'in-development': { label: 'IN DEVELOPMENT',  fa: 'در حال توسعه',    tone: 'dev' },
    'in-planning':    { label: 'IN PLANNING',     fa: 'در حال برنامه‌ریزی', tone: 'soon' }
  };

  var KIND_META = {
    game: {
      key: 'game', contentKey: 'games', unit: 'GAME', listTitle: 'GAME LIBRARY',
      listHref: 'games.html#library', listLabel: 'GAMES LIBRARY', listLabelFa: 'کتابخانهٔ بازی‌ها',
      filterAria: 'Filter games by status', searchPlaceholder: 'SEARCH GAMES…',
      typeKey: 'genre', typeLabel: 'GENRE', emptyLink: 'games.html'
    },
    software: {
      key: 'software', contentKey: 'software', unit: 'SOFTWARE', listTitle: 'SOFTWARE LIBRARY',
      listHref: 'software.html#library', listLabel: 'SOFTWARE LIBRARY', listLabelFa: 'کتابخانهٔ نرم‌افزارها',
      filterAria: 'Filter software by status', searchPlaceholder: 'SEARCH SOFTWARE…',
      typeKey: 'type', typeLabel: 'TYPE', emptyLink: 'software.html'
    }
  };

  var MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

  /* ------------------------------------------------------------------------
     Small helpers
     ------------------------------------------------------------------------ */
  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function text(value) {
    return typeof value === 'string' ? value.trim() : '';
  }

  function slugify(value) {
    return text(value).toLowerCase().replace(/[^a-z0-9\u0600-\u06FF]+/g, '-').replace(/^-+|-+$/g, '');
  }

  function safeUrl(url) {
    var value = text(url);
    if (!value) return '';
    if (/^(https?:|mailto:)/i.test(value)) return value;
    if (/^[a-z][a-z0-9+.-]*:/i.test(value)) return '';
    return value;
  }

  function isExternal(url) {
    return /^https?:\/\//i.test(url);
  }

  function formatDate(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(text(iso));
    if (!m) return '';
    var month = parseInt(m[2], 10) - 1;
    var day = parseInt(m[3], 10);
    if (month < 0 || month > 11 || day < 1 || day > 31) return '';
    return day + ' ' + MONTHS[month] + ' ' + m[1];
  }

  function dateStamp(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(text(iso));
    if (!m) return 0;
    return Date.UTC(parseInt(m[1], 10), parseInt(m[2], 10) - 1, parseInt(m[3], 10));
  }

  function listFrom(value) {
    if (!Array.isArray(value)) return [];
    return value.map(function (v) { return text(v); }).filter(Boolean);
  }

  function stripHtml(html) {
    return String(html || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function truncate(value, max) {
    var s = text(value);
    if (s.length <= max) return s;
    return s.slice(0, max - 1).replace(/\s+\S*$/, '') + '…';
  }

  function contentList(key) {
    var store = window.DEBAGZ_CONTENT || {};
    return Array.isArray(store[key]) ? store[key] : [];
  }

  function categoryMeta(raw) {
    var key = slugify(raw) || 'news';
    var known = CATEGORY_META[key];
    return known ? { key: key, label: known.label, fa: known.fa } : { key: key, label: key.replace(/-/g, ' ').toUpperCase(), fa: '' };
  }

  function statusMeta(raw) {
    var key = slugify(raw) || 'in-planning';
    var known = STATUS_META[key];
    if (known) return { key: key, label: known.label, fa: known.fa, tone: known.tone };
    return { key: key, label: key.replace(/-/g, ' ').toUpperCase(), fa: '', tone: 'soon' };
  }

  function imgTag(src, alt, extra) {
    return '<img src="' + esc(safeUrl(src) || FALLBACK_COVER) + '" data-fallback="' + FALLBACK_COVER +
      '" alt="' + esc(alt) + '" loading="lazy" decoding="async"' + (extra || '') + '>';
  }

  function revealRefresh() {
    if (window.DEBAGZ_REVEAL && typeof window.DEBAGZ_REVEAL.refresh === 'function') {
      window.DEBAGZ_REVEAL.refresh();
    }
  }

  function setMeta(selector, value) {
    var el = document.querySelector(selector);
    if (el && value) el.setAttribute('content', value);
  }

  function absoluteUrl(path) {
    var cfg = window.DEBAGZ_CONFIG || {};
    var base = cfg.siteUrl ? String(cfg.siteUrl).replace(/\/?$/, '/') : '';
    return base ? base + String(path || '').replace(/^\//, '') : '';
  }

  function updateMeta(opts) {
    document.title = opts.title;
    setMeta('meta[name="description"]', opts.description);
    setMeta('meta[property="og:title"]', opts.title);
    setMeta('meta[property="og:description"]', opts.description);
    setMeta('meta[name="twitter:title"]', opts.title);
    setMeta('meta[name="twitter:description"]', opts.description);
    if (opts.type) setMeta('meta[property="og:type"]', opts.type);
    var url = absoluteUrl(opts.path);
    if (url) {
      var canonical = document.querySelector('link[rel="canonical"]');
      if (canonical) canonical.setAttribute('href', url);
      setMeta('meta[property="og:url"]', url);
      if (opts.image) {
        var abs = isExternal(opts.image) ? opts.image : absoluteUrl(opts.image);
        setMeta('meta[property="og:image"]', abs);
        setMeta('meta[name="twitter:image"]', abs);
      }
    }
  }

  function notFoundHtml(opts) {
    return '<section class="section not-found"><div class="bg-grid" aria-hidden="true"></div><div class="container container--narrow">' +
      '<div class="empty-state empty-state--center" data-reveal>' +
      '<span class="empty-state__kicker">' + esc(opts.kicker) + '</span>' +
      '<h1 class="empty-state__title">' + esc(opts.title) + '</h1>' +
      '<p class="empty-state__en">' + esc(opts.en) + '</p>' +
      '<p class="empty-state__fa" lang="fa" dir="rtl">' + esc(opts.fa) + '</p>' +
      '<div class="empty-state__actions"><a class="btn btn--red" href="' + esc(opts.href) + '">' + esc(opts.label) +
      ' <span class="btn__arrow" aria-hidden="true">↗</span></a></div>' +
      '</div></div></section>';
  }

  /* ------------------------------------------------------------------------
     Normalisers
     ------------------------------------------------------------------------ */
  function normalizeNews(raw, index) {
    if (!raw || typeof raw !== 'object') return null;
    var title = text(raw.title) || 'UNTITLED STORY';
    var body = typeof raw.body === 'string' ? raw.body : '';
    var words = stripHtml(body).split(/\s+/).filter(Boolean).length;
    var minutes = parseInt(raw.readingTime, 10);
    if (!minutes || minutes < 1) minutes = Math.max(1, Math.round(words / 200));
    var cat = categoryMeta(raw.category);
    return {
      type: 'news',
      index: index,
      slug: slugify(raw.slug) || ('story-' + (index + 1)),
      category: cat.key,
      categoryLabel: cat.label,
      categoryFa: cat.fa,
      title: title,
      titleFa: text(raw.titleFa),
      excerpt: text(raw.excerpt),
      excerptFa: text(raw.excerptFa),
      date: text(raw.date),
      stamp: dateStamp(raw.date),
      author: text(raw.author),
      minutes: minutes,
      cover: safeUrl(raw.cover),
      coverAlt: text(raw.coverAlt) || title,
      tags: listFrom(raw.tags),
      featured: raw.featured === true,
      body: body
    };
  }

  function normalizeProject(raw, index, kind) {
    if (!raw || typeof raw !== 'object') return null;
    var title = text(raw.title) || ('UNTITLED ' + KIND_META[kind].unit);
    var status = statusMeta(raw.status);
    var order = typeof raw.order === 'number' && isFinite(raw.order) ? raw.order : (index + 1);
    return {
      type: kind,
      index: index,
      order: order,
      slug: slugify(raw.slug) || (kind + '-' + (index + 1)),
      title: title,
      titleFa: text(raw.titleFa),
      tagline: text(raw.tagline),
      taglineFa: text(raw.taglineFa),
      status: status.key,
      statusLabel: status.label,
      statusFa: status.fa,
      statusTone: status.tone,
      genre: text(raw.genre),
      typeLabel: text(raw.type),
      platforms: listFrom(raw.platforms),
      year: text(raw.year),
      version: text(raw.version),
      cover: safeUrl(raw.cover),
      coverAlt: text(raw.coverAlt) || title,
      description: text(raw.description),
      descriptionFa: text(raw.descriptionFa),
      tags: listFrom(raw.tags),
      featured: raw.featured === true,
      links: Array.isArray(raw.links) ? raw.links.map(function (l) {
        return l && typeof l === 'object' ? { label: text(l.label), url: safeUrl(l.url) } : null;
      }).filter(function (l) { return l && l.label && l.url; }) : [],
      media: Array.isArray(raw.media) ? raw.media.map(function (m) {
        return m && typeof m === 'object' && safeUrl(m.src) ? { src: safeUrl(m.src), alt: text(m.alt), caption: text(m.caption) } : null;
      }).filter(Boolean) : [],
      body: typeof raw.body === 'string' ? raw.body : ''
    };
  }

  function sortedNews() {
    return contentList('news').map(normalizeNews).filter(Boolean).sort(function (a, b) {
      if (b.stamp !== a.stamp) return b.stamp - a.stamp;
      return a.index - b.index;
    });
  }

  function sortedProjects(kind) {
    return contentList(KIND_META[kind].contentKey).map(function (raw, i) {
      return normalizeProject(raw, i, kind);
    }).filter(Boolean).sort(function (a, b) {
      if (a.order !== b.order) return a.order - b.order;
      return a.index - b.index;
    });
  }

  /* ------------------------------------------------------------------------
     Shared card markup
     ------------------------------------------------------------------------ */
  function storyCardHtml(story, featured, delay) {
    var href = 'article.html?slug=' + encodeURIComponent(story.slug);
    var date = formatDate(story.date);
    var style = delay ? ' style="--reveal-delay: ' + delay + 'ms"' : '';
    var tags = story.tags.slice(0, 3).map(function (t) { return '<span>#' + esc(t) + '</span>'; }).join('');
    return '<article class="story-card' + (featured ? ' story-card--featured' : '') + '" data-reveal' + style + '>' +
      '<div class="story-card__media">' +
        imgTag(story.cover, story.coverAlt) +
        '<span class="story-card__cat" data-cat="' + esc(story.category) + '">' + esc(story.categoryLabel) + '</span>' +
      '</div>' +
      '<div class="story-card__body">' +
        '<div class="story-card__meta">' +
          (date ? '<time datetime="' + esc(story.date) + '">' + esc(date) + '</time>' : '<span>' + esc(story.categoryLabel) + '</span>') +
          '<span class="story-card__read">' + story.minutes + ' MIN READ</span>' +
        '</div>' +
        '<h3 class="story-card__title"><a class="story-card__hit" href="' + href + '">' + esc(story.title) + '</a></h3>' +
        (story.titleFa ? '<p class="story-card__title-fa" lang="fa" dir="rtl">' + esc(story.titleFa) + '</p>' : '') +
        (story.excerpt ? '<p class="story-card__excerpt">' + esc(story.excerpt) + '</p>' : '') +
        (story.excerptFa ? '<p class="story-card__excerpt-fa" lang="fa" dir="rtl">' + esc(story.excerptFa) + '</p>' : '') +
        '<div class="story-card__foot">' +
          '<span class="story-card__tags">' + tags + '</span>' +
          '<span class="story-card__more">READ STORY <span aria-hidden="true">↗</span></span>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function projectMetaPairs(item, kind) {
    var pairs = [];
    var meta = KIND_META[kind];
    if (kind === 'game' && item.genre) pairs.push([meta.typeLabel, item.genre]);
    if (kind === 'software' && item.typeLabel) pairs.push([meta.typeLabel, item.typeLabel]);
    if (item.platforms.length) pairs.push(['PLATFORMS', item.platforms.join(' · ')]);
    if (item.year) pairs.push(['YEAR', item.year]);
    if (item.version) pairs.push(['VERSION', item.version]);
    return pairs.slice(0, 3);
  }

  function statusBadgeHtml(item) {
    return '<span class="status-badge status-badge--' + esc(item.statusTone) + '">' + esc(item.statusLabel) +
      (item.statusFa ? ' <em lang="fa" dir="rtl">' + esc(item.statusFa) + '</em>' : '') + '</span>';
  }

  function projectCardHtml(item, kind, featured, delay) {
    var meta = KIND_META[kind];
    var href = 'project.html?kind=' + kind + '&slug=' + encodeURIComponent(item.slug);
    var style = delay ? ' style="--reveal-delay: ' + delay + 'ms"' : '';
    var pairs = projectMetaPairs(item, kind);
    var tags = item.tags.slice(0, 4).map(function (t) { return '<span>#' + esc(t) + '</span>'; }).join('');
    var indexLabel = meta.unit + ' / ' + String(item.index + 1).padStart(2, '0');

    return '<article class="project-card' + (featured ? ' project-card--featured' : '') + '" data-reveal' + style + '>' +
      '<div class="project-card__media">' +
        imgTag(item.cover, item.coverAlt) +
        '<span class="project-card__badge">' + statusBadgeHtml(item) + '</span>' +
        '<span class="project-card__index">' + esc(indexLabel) + '</span>' +
      '</div>' +
      '<div class="project-card__body">' +
        (featured ? '<span class="project-card__kicker">' + esc(meta.listTitle) + ' — FEATURED</span>' : '') +
        '<h3 class="project-card__title"><a class="project-card__hit" href="' + href + '">' + esc(item.title) + '</a></h3>' +
        (item.titleFa ? '<p class="project-card__title-fa" lang="fa" dir="rtl">' + esc(item.titleFa) + '</p>' : '') +
        (item.tagline ? '<p class="project-card__tagline">' + esc(item.tagline) + '</p>' : '') +
        (item.taglineFa ? '<p class="project-card__tagline-fa" lang="fa" dir="rtl">' + esc(item.taglineFa) + '</p>' : '') +
        (pairs.length ? '<dl class="project-card__meta">' + pairs.map(function (p) {
          return '<div><dt>' + esc(p[0]) + '</dt><dd>' + esc(p[1]) + '</dd></div>';
        }).join('') + '</dl>' : '') +
        '<div class="project-card__foot">' +
          '<span class="project-card__tags">' + tags + '</span>' +
          '<span class="project-card__more">VIEW ' + esc(meta.unit) + ' <span aria-hidden="true">↗</span></span>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function miniCardHtml(item, kind, delay) {
    var style = delay ? ' style="--reveal-delay: ' + delay + 'ms"' : '';
    var href, kicker, sub = '';
    if (kind === 'news') {
      href = 'article.html?slug=' + encodeURIComponent(item.slug);
      kicker = item.categoryLabel + (formatDate(item.date) ? ' — ' + formatDate(item.date) : '');
      sub = item.titleFa || '';
    } else {
      href = 'project.html?kind=' + kind + '&slug=' + encodeURIComponent(item.slug);
      kicker = item.statusLabel + ' — ' + KIND_META[kind].unit + ' / ' + String(item.index + 1).padStart(2, '0');
      sub = item.titleFa || item.taglineFa || '';
    }
    return '<article class="mini-card" data-reveal' + style + '>' +
      '<div class="mini-card__media">' + imgTag(item.cover, item.coverAlt) + '</div>' +
      '<div class="mini-card__body">' +
        '<span class="mini-card__kicker">' + esc(kicker) + '</span>' +
        '<h3 class="mini-card__title"><a class="mini-card__hit" href="' + href + '">' + esc(item.title) + '</a></h3>' +
        (sub ? '<p class="mini-card__sub" lang="fa" dir="rtl">' + esc(sub) + '</p>' : '') +
      '</div>' +
    '</article>';
  }

  /* ------------------------------------------------------------------------
     Filters / toolbar (news + project libraries)
     ------------------------------------------------------------------------ */
  function chipsHtml(options, activeValue, dataAttr) {
    return options.map(function (opt) {
      var active = opt.value === activeValue;
      return '<button type="button" class="chip' + (active ? ' is-active' : '') + '" ' + dataAttr + '="' + esc(opt.value) +
        '" aria-pressed="' + (active ? 'true' : 'false') + '">' + esc(opt.label) +
        ' <span class="chip__count">' + opt.count + '</span></button>';
    }).join('');
  }

  function bindChips(container, onPick) {
    if (!container) return;
    container.addEventListener('click', function (event) {
      var button = event.target.closest('[data-filter]');
      if (!button || !container.contains(button)) return;
      onPick(button.getAttribute('data-filter') || 'all', button);
    });
  }

  /* ------------------------------------------------------------------------
     Home — latest stories strip
     ------------------------------------------------------------------------ */
  function initNewsroom(root) {
    var all = sortedNews();
    if (!all.length) return; /* static empty panel stays */
    var limit = parseInt(root.getAttribute('data-limit'), 10) || 3;
    var latest = all.slice(0, limit);
    root.innerHTML = '<div class="newsroom__grid" data-newsroom-grid>' +
      latest.map(function (story, i) { return storyCardHtml(story, false, i * 90); }).join('') +
      '</div>';
    revealRefresh();
  }

  /* ------------------------------------------------------------------------
     News listing page
     ------------------------------------------------------------------------ */
  function initNewsList(root) {
    var all = sortedNews();
    if (!all.length) return; /* static empty state stays */

    var categories = [];
    all.forEach(function (story) {
      if (categories.indexOf(story.category) === -1) categories.push(story.category);
    });

    var state = { category: 'all', query: '' };
    var initial = slugify(new URLSearchParams(window.location.search).get('category') || '');
    if (initial && categories.indexOf(initial) !== -1) state.category = initial;

    var options = [{ value: 'all', label: 'ALL', fa: 'همه', count: all.length }].concat(categories.map(function (key) {
      var meta = CATEGORY_META[key] || { label: key.toUpperCase(), fa: '' };
      return { value: key, label: meta.label, fa: meta.fa, count: all.filter(function (s) { return s.category === key; }).length };
    }));

    root.innerHTML =
      '<div class="listing-toolbar">' +
        '<div class="filter-chips" role="group" aria-label="Filter stories by category" data-news-filters>' +
          chipsHtml(options, state.category, 'data-filter') +
        '</div>' +
        '<label class="filter-search">' +
          '<span class="sr-only">Search stories</span>' +
          '<input type="search" placeholder="SEARCH STORIES…" autocomplete="off" data-news-search>' +
        '</label>' +
      '</div>' +
      '<p class="listing-count" aria-live="polite" data-news-count></p>' +
      '<div class="listing-results" data-news-results></div>';

    var filtersEl = root.querySelector('[data-news-filters]');
    var searchEl = root.querySelector('[data-news-search]');
    var countEl = root.querySelector('[data-news-count]');
    var resultsEl = root.querySelector('[data-news-results]');

    function matches(story) {
      if (state.category !== 'all' && story.category !== state.category) return false;
      if (!state.query) return true;
      var haystack = [story.title, story.titleFa, story.excerpt, story.excerptFa, story.categoryLabel, story.tags.join(' ')].join(' ').toLowerCase();
      return haystack.indexOf(state.query) !== -1;
    }

    function syncUrl() {
      if (!window.history || !window.history.replaceState) return;
      var url = window.location.pathname + (state.category === 'all' ? '' : '?category=' + encodeURIComponent(state.category));
      try { window.history.replaceState(null, '', url); } catch (err) { /* file:// — ignore */ }
    }

    function render() {
      var list = all.filter(matches);
      filtersEl.innerHTML = chipsHtml(options, state.category, 'data-filter');
      countEl.textContent = list.length === all.length
        ? all.length + (all.length === 1 ? ' STORY' : ' STORIES')
        : list.length + ' OF ' + all.length + (all.length === 1 ? ' STORY' : ' STORIES');

      if (!list.length) {
        resultsEl.innerHTML = '<div class="empty-inline" data-reveal>' +
          '<span class="empty-inline__kicker">NO MATCHES</span>' +
          '<h3 class="empty-inline__title">NOTHING HERE — YET.</h3>' +
          '<p class="empty-inline__fa" lang="fa" dir="rtl">مطلبی با این فیلتر پیدا نشد. فیلتر را عوض کنید یا همهٔ مطالب را ببینید.</p>' +
          '<button type="button" class="btn btn--glass btn--sm" data-reset-filters>SHOW ALL STORIES <span aria-hidden="true">↺</span></button>' +
          '</div>';
        revealRefresh();
        return;
      }

      var featured = null;
      var rest = list.slice();
      if (state.category === 'all' && !state.query) {
        for (var i = 0; i < rest.length; i++) {
          if (rest[i].featured) { featured = rest.splice(i, 1)[0]; break; }
        }
      }
      var html = featured ? storyCardHtml(featured, true, 0) : '';
      if (rest.length) {
        html += '<div class="news-grid">' + rest.map(function (story, i) {
          return storyCardHtml(story, false, (i % 3) * 90);
        }).join('') + '</div>';
      }
      resultsEl.innerHTML = html;
      revealRefresh();
    }

    bindChips(filtersEl, function (value) {
      state.category = value;
      syncUrl();
      render();
    });

    if (searchEl) {
      var timer = null;
      searchEl.addEventListener('input', function () {
        window.clearTimeout(timer);
        timer = window.setTimeout(function () {
          state.query = searchEl.value.trim().toLowerCase();
          render();
        }, 140);
      });
    }

    resultsEl.addEventListener('click', function (event) {
      if (event.target.closest('[data-reset-filters]')) {
        state.category = 'all';
        state.query = '';
        if (searchEl) searchEl.value = '';
        syncUrl();
        render();
      }
    });

    render();
  }

  /* ------------------------------------------------------------------------
     Project listing (games library + software library)
     ------------------------------------------------------------------------ */
  function initProjectList(root, kind) {
    var meta = KIND_META[kind];
    var all = sortedProjects(kind);
    if (!all.length) return; /* static empty state stays */

    var statuses = [];
    all.forEach(function (item) {
      if (statuses.indexOf(item.status) === -1) statuses.push(item.status);
    });

    var state = { status: 'all', query: '' };
    var options = [{ value: 'all', label: 'ALL', fa: 'همه', count: all.length }].concat(statuses.map(function (key) {
      var m = statusMeta(key);
      return { value: key, label: m.label, fa: m.fa, count: all.filter(function (i) { return i.status === key; }).length };
    }));

    var showSearch = all.length >= 6;
    root.innerHTML =
      '<div class="listing-toolbar">' +
        (statuses.length > 1 ? '<div class="filter-chips" role="group" aria-label="' + esc(meta.filterAria) + '" data-project-filters>' +
          chipsHtml(options, 'all', 'data-filter') + '</div>' : '<div class="filter-chips" data-project-filters hidden></div>') +
        (showSearch ? '<label class="filter-search"><span class="sr-only">' + esc(meta.searchPlaceholder) + '</span>' +
          '<input type="search" placeholder="' + esc(meta.searchPlaceholder) + '" autocomplete="off" data-project-search></label>' : '') +
      '</div>' +
      '<p class="listing-count" aria-live="polite" data-project-count></p>' +
      '<div class="listing-results" data-project-results></div>';

    var filtersEl = root.querySelector('[data-project-filters]');
    var searchEl = root.querySelector('[data-project-search]');
    var countEl = root.querySelector('[data-project-count]');
    var resultsEl = root.querySelector('[data-project-results]');

    function matches(item) {
      if (state.status !== 'all' && item.status !== state.status) return false;
      if (!state.query) return true;
      var haystack = [item.title, item.titleFa, item.tagline, item.taglineFa, item.genre, item.typeLabel, item.platforms.join(' '), item.tags.join(' ')].join(' ').toLowerCase();
      return haystack.indexOf(state.query) !== -1;
    }

    function render() {
      var list = all.filter(matches);
      if (statuses.length > 1) filtersEl.innerHTML = chipsHtml(options, state.status, 'data-filter');
      countEl.textContent = list.length === all.length
        ? all.length + (all.length === 1 ? ' ' + meta.unit : ' ' + meta.unit + 'S')
        : list.length + ' OF ' + all.length + ' ' + (all.length === 1 ? meta.unit : meta.unit + 'S');

      if (!list.length) {
        resultsEl.innerHTML = '<div class="empty-inline" data-reveal>' +
          '<span class="empty-inline__kicker">NO MATCHES</span>' +
          '<h3 class="empty-inline__title">NOTHING HERE — YET.</h3>' +
          '<p class="empty-inline__fa" lang="fa" dir="rtl">موردی با این فیلتر پیدا نشد. فیلتر را عوض کنید یا همهٔ موارد را ببینید.</p>' +
          '<button type="button" class="btn btn--glass btn--sm" data-reset-filters>SHOW ALL <span aria-hidden="true">↺</span></button>' +
          '</div>';
        revealRefresh();
        return;
      }

      var featured = null;
      var rest = list.slice();
      for (var i = 0; i < rest.length; i++) {
        if (rest[i].featured) { featured = rest.splice(i, 1)[0]; break; }
      }
      var html = featured ? projectCardHtml(featured, kind, true, 0) : '';
      if (rest.length) {
        html += '<div class="project-grid">' + rest.map(function (item, i) {
          return projectCardHtml(item, kind, false, (i % 2) * 100);
        }).join('') + '</div>';
      }
      resultsEl.innerHTML = html;
      revealRefresh();
    }

    bindChips(filtersEl, function (value) {
      state.status = value;
      render();
    });

    if (searchEl) {
      var timer = null;
      searchEl.addEventListener('input', function () {
        window.clearTimeout(timer);
        timer = window.setTimeout(function () {
          state.query = searchEl.value.trim().toLowerCase();
          render();
        }, 140);
      });
    }

    resultsEl.addEventListener('click', function (event) {
      if (event.target.closest('[data-reset-filters]')) {
        state.status = 'all';
        state.query = '';
        if (searchEl) searchEl.value = '';
        render();
      }
    });

    render();
  }

  /* ------------------------------------------------------------------------
     Article page  (article.html?slug=…)
     ------------------------------------------------------------------------ */
  function initArticlePage(root) {
    var all = sortedNews();
    var wanted = slugify(new URLSearchParams(window.location.search).get('slug') || '');
    var story = null;
    for (var i = 0; i < all.length; i++) {
      if (all[i].slug === wanted) { story = all[i]; break; }
    }

    if (!story) {
      updateMeta({
        title: 'Story Not Found — Debagz Games',
        description: 'The story you are looking for is not available in the Debagz Games newsroom.',
        path: 'news.html'
      });
      root.innerHTML = notFoundHtml({
        kicker: '404 / NEWSROOM',
        title: 'STORY NOT FOUND.',
        en: 'This story is not in the newsroom — it may have been moved, or the link is incomplete.',
        fa: 'این مطلب در اتاق خبر پیدا نشد؛ ممکن است نشانی تغییر کرده باشد یا هنوز منتشر نشده باشد.',
        href: 'news.html', label: 'BACK TO THE NEWSROOM'
      });
      revealRefresh();
      return;
    }

    var date = formatDate(story.date);
    var description = story.excerpt || truncate(stripHtml(story.body), 160) || 'A story from the Debagz Games newsroom.';
    updateMeta({
      title: story.title + ' — ' + story.categoryLabel + ' — Debagz Games',
      description: description,
      path: 'article.html?slug=' + encodeURIComponent(story.slug),
      image: story.cover || FALLBACK_COVER,
      type: 'article'
    });

    var related = all.filter(function (s) { return s.slug !== story.slug; }).sort(function (a, b) {
      var ac = a.category === story.category ? 0 : 1;
      var bc = b.category === story.category ? 0 : 1;
      if (ac !== bc) return ac - bc;
      return b.stamp - a.stamp;
    }).slice(0, 3);

    var metaItems = [];
    if (date) metaItems.push('<li><span>PUBLISHED</span><time datetime="' + esc(story.date) + '">' + esc(date) + '</time></li>');
    if (story.author) metaItems.push('<li><span>AUTHOR</span>' + esc(story.author) + '</li>');
    metaItems.push('<li><span>READING</span>' + story.minutes + ' MIN READ</li>');
    metaItems.push('<li><span>CATEGORY</span>' + esc(story.categoryLabel) + (story.categoryFa ? ' <span class="fa" lang="fa" dir="rtl">' + esc(story.categoryFa) + '</span>' : '') + '</li>');

    var body = story.body || '<p>' + esc(story.excerpt || '') + '</p>';
    var tagsHtml = story.tags.length
      ? '<ul class="tag-list" aria-label="Tags">' + story.tags.map(function (t) {
          return '<li><span>#' + esc(t) + '</span></li>';
        }).join('') + '</ul>'
      : '';

    var relatedHtml = related.length
      ? '<div class="aside-panel" data-reveal><h2 class="aside-panel__title">MORE STORIES</h2><div class="mini-list">' +
        related.map(function (s, idx) { return miniCardHtml(s, 'news', idx * 70); }).join('') + '</div>' +
        '<a class="link-underline aside-panel__link" href="news.html">ALL STORIES <span aria-hidden="true">↗</span></a></div>'
      : '';

    root.innerHTML =
      '<article class="article">' +
        '<header class="article-hero">' +
          '<div class="page-hero__grid" aria-hidden="true"></div>' +
          '<div class="page-hero__orb" aria-hidden="true"></div>' +
          '<div class="container article-hero__inner">' +
            '<nav class="breadcrumb" aria-label="Breadcrumb">' +
              '<a href="news.html">← NEWSROOM</a><span aria-hidden="true">/</span>' +
              '<span class="cat-chip cat-chip--' + esc(story.category) + '">' + esc(story.categoryLabel) + '</span>' +
            '</nav>' +
            '<h1 class="article-hero__title">' + esc(story.title) + '</h1>' +
            (story.titleFa ? '<p class="article-hero__title-fa" lang="fa" dir="rtl">' + esc(story.titleFa) + '</p>' : '') +
            (story.excerpt ? '<p class="article-hero__excerpt">' + esc(story.excerpt) + '</p>' : '') +
            (story.excerptFa ? '<p class="article-hero__excerpt-fa" lang="fa" dir="rtl">' + esc(story.excerptFa) + '</p>' : '') +
            '<ul class="article-meta">' + metaItems.join('') + '</ul>' +
          '</div>' +
        '</header>' +
        '<div class="container article-cover-wrap">' +
          '<figure class="article-cover" data-reveal>' +
            imgTag(story.cover, story.coverAlt, ' fetchpriority="high"') +
          '</figure>' +
        '</div>' +
        '<div class="container article-layout">' +
          '<div class="article-main">' +
            '<div class="prose" data-reveal>' + body + '</div>' +
            tagsHtml +
            '<div class="article-share" data-reveal>' +
              '<button class="btn btn--glass btn--sm" type="button" data-copy-link>COPY LINK <span aria-hidden="true">⧉</span></button>' +
              '<span class="copy-feedback" role="status" aria-live="polite" data-copy-link-status></span>' +
            '</div>' +
            '<nav class="article-back" aria-label="Back to newsroom">' +
              '<a class="link-underline" href="news.html"><span aria-hidden="true">←</span> BACK TO THE NEWSROOM</a>' +
            '</nav>' +
          '</div>' +
          '<aside class="article-aside" aria-label="More from the newsroom">' +
            relatedHtml +
            '<div class="aside-panel aside-panel--cta" data-reveal>' +
              '<span class="aside-panel__kicker">TIP LINE / همکاری</span>' +
              '<p class="aside-panel__en">Have a story tip, a game to review or a collaboration idea?</p>' +
              '<p class="aside-panel__fa" lang="fa" dir="rtl">اگر سوژهٔ خبری، بازی‌ای برای بررسی یا ایدهٔ همکاری دارید، برای ما بنویسید.</p>' +
              '<a class="link-underline" href="contact.html">CONTACT THE STUDIO <span aria-hidden="true">↗</span></a>' +
            '</div>' +
          '</aside>' +
        '</div>' +
      '</article>';
    revealRefresh();
  }

  /* ------------------------------------------------------------------------
     Project detail page  (project.html?kind=game|software&slug=…)
     ------------------------------------------------------------------------ */
  function setNavActive(kind) {
    var meta = KIND_META[kind];
    if (!meta) return;
    var navKey = kind === 'game' ? 'games' : 'software';
    document.querySelectorAll('.nav-pill__link[data-nav], .mobile-nav__link[data-nav]').forEach(function (link) {
      var on = link.getAttribute('data-nav') === navKey;
      link.classList.toggle('is-active', on);
      if (on) link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current');
    });
    var file = meta.listHref.split('#')[0];
    document.querySelectorAll('.site-footer__links a').forEach(function (link) {
      if ((link.getAttribute('href') || '') === file) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  }

  function factRows(item, kind) {
    var meta = KIND_META[kind];
    var rows = [];
    rows.push(['STATUS', item.statusLabel + (item.statusFa ? ' <span class="fa" lang="fa" dir="rtl">' + esc(item.statusFa) + '</span>' : '')]);
    if (kind === 'game' && item.genre) rows.push([meta.typeLabel, esc(item.genre)]);
    if (kind === 'software' && item.typeLabel) rows.push([meta.typeLabel, esc(item.typeLabel)]);
    if (item.platforms.length) rows.push(['PLATFORMS', esc(item.platforms.join(' · '))]);
    if (item.year) rows.push(['YEAR', esc(item.year)]);
    if (item.version) rows.push(['VERSION', esc(item.version)]);
    rows.push([meta.listTitle.includes('GAME') ? 'LIBRARY' : 'CATEGORY', esc(KIND_META[kind].listTitle)]);
    return rows.map(function (row) {
      return '<div><dt>' + esc(row[0]) + '</dt><dd>' + row[1] + '</dd></div>';
    }).join('');
  }

  function initProjectPage(root) {
    var params = new URLSearchParams(window.location.search);
    var kind = (params.get('kind') || '').toLowerCase() === 'software' ? 'software' : 'game';
    var meta = KIND_META[kind];
    var wanted = slugify(params.get('slug') || '');
    var all = sortedProjects(kind);
    var item = null;
    for (var i = 0; i < all.length; i++) {
      if (all[i].slug === wanted) { item = all[i]; break; }
    }

    setNavActive(kind);

    if (!item) {
      updateMeta({
        title: 'Project Not Found — Debagz Games',
        description: 'The project you are looking for is not available in the Debagz Games library.',
        path: meta.listHref.split('#')[0]
      });
      root.innerHTML = notFoundHtml({
        kicker: '404 / ' + meta.listTitle,
        title: 'PROJECT NOT FOUND.',
        en: 'This entry is not in the library — it may have been renamed, or the link is incomplete.',
        fa: 'این پروژه در کتابخانه پیدا نشد؛ ممکن است نشانی آن تغییر کرده باشد یا هنوز منتشر نشده باشد.',
        href: meta.listHref, label: 'BACK TO ' + meta.listLabel
      });
      revealRefresh();
      return;
    }

    var indexLabel = meta.unit + ' / ' + String(item.index + 1).padStart(2, '0');
    var description = item.description || item.tagline || item.descriptionFa || ('A ' + kind + ' from the Debagz Games library.');
    updateMeta({
      title: item.title + ' — ' + meta.listTitle + ' — Debagz Games',
      description: description,
      path: 'project.html?kind=' + kind + '&slug=' + encodeURIComponent(item.slug),
      image: item.cover || FALLBACK_COVER,
      type: 'article'
    });

    var actionsHtml = item.links.map(function (link, idx) {
      var external = isExternal(link.url);
      var cls = idx === 0 ? 'btn btn--red' : 'btn btn--glass';
      return '<a class="' + cls + '" href="' + esc(link.url) + '"' + (external ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' +
        esc(link.label) + (idx === 0 ? ' <span class="btn__arrow" aria-hidden="true">↗</span>' : ' <span aria-hidden="true">→</span>') + '</a>';
    }).join('');
    if (!actionsHtml) {
      actionsHtml = '<a class="btn btn--red" href="contact.html#collaborate">ASK ABOUT THIS PROJECT <span class="btn__arrow" aria-hidden="true">↗</span></a>';
    }

    var descHtml = (item.description || item.descriptionFa)
      ? '<section class="project-section project-section--lead" aria-label="About this project" data-reveal>' +
          (item.description ? '<p class="project-lead-en">' + esc(item.description) + '</p>' : '') +
          (item.descriptionFa ? '<p class="project-lead-fa" lang="fa" dir="rtl">' + esc(item.descriptionFa) + '</p>' : '') +
        '</section>'
      : '';

    var galleryHtml = '';
    if (item.media.length) {
      galleryHtml = '<section class="project-section" aria-labelledby="gallery-title" data-reveal>' +
        '<div class="project-section__head"><h2 class="project-section__title" id="gallery-title">GALLERY</h2>' +
        '<span class="project-section__fa" lang="fa" dir="rtl">تصاویر و نماها</span>' +
        '<span class="project-section__count">' + item.media.length + (item.media.length === 1 ? ' IMAGE' : ' IMAGES') + '</span></div>' +
        '<div class="project-gallery">' + item.media.map(function (shot, idx) {
          var cap = shot.caption || shot.alt || (item.title + ' — image ' + (idx + 1));
          return '<figure class="project-gallery__item">' +
            '<button class="project-gallery__zoom" type="button" data-lightbox-src="' + esc(shot.src) + '" data-lightbox-caption="' + esc(cap) + '" data-lightbox-alt="' + esc(shot.alt || cap) + '" aria-label="View larger: ' + esc(cap) + '">' +
              imgTag(shot.src, shot.alt || cap) +
              '<span class="project-gallery__expand" aria-hidden="true">⤢</span>' +
            '</button>' +
            (shot.caption ? '<figcaption>' + esc(shot.caption) + '</figcaption>' : '') +
          '</figure>';
        }).join('') + '</div></section>';
    }

    var bodyHtml = item.body ? '<section class="project-section" aria-label="Details" data-reveal><div class="prose">' + item.body + '</div></section>' : '';

    var tagsHtml = item.tags.length
      ? '<div class="aside-panel" data-reveal><h2 class="aside-panel__title">TAGS</h2><ul class="tag-list">' +
        item.tags.map(function (t) { return '<li><span>#' + esc(t) + '</span></li>'; }).join('') + '</ul></div>'
      : '';

    var related = all.filter(function (p) { return p.slug !== item.slug; }).slice(0, 3);
    var relatedHtml = related.length
      ? '<section class="section section--deep project-related" aria-labelledby="related-title">' +
          '<div class="container"><div class="section-head section-head--row">' +
            '<div><div class="kicker"><span class="kicker__dot" aria-hidden="true"></span><span class="kicker__text">MORE FROM THE ' + esc(meta.listTitle) + '</span><span class="kicker__line" aria-hidden="true"></span><span class="kicker__fa" lang="fa" dir="rtl">موارد بیشتر</span></div>' +
            '<h2 class="section-head__title project-related__title" id="related-title">KEEP EXPLORING.</h2></div>' +
          '</div><div class="mini-grid">' + related.map(function (p, idx) { return miniCardHtml(p, kind, idx * 80); }).join('') + '</div></div></section>'
      : '';

    root.innerHTML =
      '<article class="project-detail" data-kind="' + kind + '">' +
        '<header class="project-hero">' +
          '<div class="page-hero__grid" aria-hidden="true"></div>' +
          '<div class="page-hero__orb" aria-hidden="true"></div>' +
          '<div class="container project-hero__inner">' +
            '<nav class="breadcrumb" aria-label="Breadcrumb">' +
              '<a href="' + esc(meta.listHref) + '">← ' + esc(meta.listLabel) + '</a><span aria-hidden="true">/</span><span>' + esc(indexLabel) + '</span>' +
            '</nav>' +
            '<div class="project-hero__grid">' +
              '<div class="project-hero__copy">' +
                '<div class="kicker">' +
                  '<span class="kicker__dot" aria-hidden="true"></span>' +
                  '<span class="kicker__text">' + esc(meta.listTitle) + ' / ' + esc(String(item.index + 1).padStart(2, '0')) + '</span>' +
                  '<span class="kicker__line" aria-hidden="true"></span>' +
                  '<span class="kicker__fa" lang="fa" dir="rtl">' + esc(meta.listLabelFa) + '</span>' +
                '</div>' +
                '<h1 class="project-hero__title">' + esc(item.title) + '</h1>' +
                (item.titleFa ? '<p class="project-hero__title-fa" lang="fa" dir="rtl">' + esc(item.titleFa) + '</p>' : '') +
                (item.tagline ? '<p class="project-hero__tagline">' + esc(item.tagline) + '</p>' : '') +
                (item.taglineFa ? '<p class="project-hero__tagline-fa" lang="fa" dir="rtl">' + esc(item.taglineFa) + '</p>' : '') +
                '<div class="project-hero__actions">' + actionsHtml + '</div>' +
              '</div>' +
              '<figure class="project-hero__media" data-reveal>' +
                imgTag(item.cover, item.coverAlt, ' fetchpriority="high"') +
                '<figcaption class="project-hero__badge">' + statusBadgeHtml(item) + '</figcaption>' +
                '<span class="project-hero__index">' + esc(indexLabel) + '</span>' +
              '</figure>' +
            '</div>' +
          '</div>' +
        '</header>' +
        '<section class="section project-content" aria-label="Project details">' +
          '<div class="container project-layout">' +
            '<div class="project-main">' + descHtml + galleryHtml + bodyHtml + '</div>' +
            '<aside class="project-aside" aria-label="Project information">' +
              '<div class="aside-panel project-facts" data-reveal>' +
                '<h2 class="aside-panel__title">FACT SHEET</h2>' +
                '<dl class="fact-list">' + factRows(item, kind) + '</dl>' +
              '</div>' +
              tagsHtml +
              '<div class="aside-panel aside-panel--cta" data-reveal>' +
                '<span class="aside-panel__kicker">GET IN TOUCH</span>' +
                '<p class="aside-panel__en">Questions, feedback or a collaboration idea?</p>' +
                '<p class="aside-panel__fa" lang="fa" dir="rtl">برای پرسش، بازخورد یا همکاری دربارهٔ این پروژه برای ما بنویسید.</p>' +
                '<a class="link-underline" href="contact.html#collaborate">CONTACT THE STUDIO <span aria-hidden="true">↗</span></a>' +
              '</div>' +
            '</aside>' +
          '</div>' +
        '</section>' +
        relatedHtml +
      '</article>';
    revealRefresh();
  }

  /* ------------------------------------------------------------------------
     Global behaviours (image fallback, copy link, gallery lightbox)
     ------------------------------------------------------------------------ */
  function copyText(value) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(value);
    }
    return new Promise(function (resolve, reject) {
      var area = document.createElement('textarea');
      area.value = value;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.top = '-1000px';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      area.setSelectionRange(0, value.length);
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
      document.body.removeChild(area);
      if (ok) resolve(); else reject(new Error('copy failed'));
    });
  }

  function initGlobal() {
    /* Cover fallback when a hand-written image path is missing */
    document.addEventListener('error', function (event) {
      var img = event.target;
      if (img && img.tagName === 'IMG' && img.hasAttribute('data-fallback')) {
        var fallback = img.getAttribute('data-fallback');
        if (fallback && img.getAttribute('src') !== fallback) {
          img.setAttribute('src', fallback);
          img.classList.add('is-fallback');
        }
      }
    }, true);

    /* Copy current story link */
    document.addEventListener('click', function (event) {
      var button = event.target.closest('[data-copy-link]');
      if (!button) return;
      var status = document.querySelector('[data-copy-link-status]');
      function report(ok) {
        if (!status) return;
        status.textContent = ok ? 'لینک کپی شد.' : 'کپی نشد؛ نشانی صفحه را دستی کپی کنید.';
        window.clearTimeout(status._timer);
        status._timer = window.setTimeout(function () { status.textContent = ''; }, 3200);
      }
      copyText(window.location.href).then(function () { report(true); }).catch(function () { report(false); });
    });

    /* Gallery lightbox */
    var dialog = document.querySelector('[data-lightbox]');
    if (dialog && typeof dialog.showModal === 'function') {
      var dImg = dialog.querySelector('[data-lightbox-img]');
      var dCap = dialog.querySelector('[data-lightbox-caption]');
      var dClose = dialog.querySelector('[data-lightbox-close]');

      document.addEventListener('click', function (event) {
        var trigger = event.target.closest('[data-lightbox-src]');
        if (!trigger) return;
        var src = trigger.getAttribute('data-lightbox-src');
        if (!src) return;
        if (dImg) { dImg.src = src; dImg.alt = trigger.getAttribute('data-lightbox-alt') || ''; }
        if (dCap) dCap.textContent = trigger.getAttribute('data-lightbox-caption') || '';
        dialog.showModal();
      });

      if (dClose) dClose.addEventListener('click', function () { dialog.close(); });
      dialog.addEventListener('click', function (event) {
        if (event.target === dialog) dialog.close();
      });
      dialog.addEventListener('close', function () {
        if (dImg) { dImg.removeAttribute('src'); dImg.alt = ''; }
      });
    }
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  function init() {
    initGlobal();
    document.querySelectorAll('[data-newsroom]').forEach(initNewsroom);
    document.querySelectorAll('[data-news-list]').forEach(initNewsList);
    document.querySelectorAll('[data-games-library]').forEach(function (root) { initProjectList(root, 'game'); });
    document.querySelectorAll('[data-software-list]').forEach(function (root) { initProjectList(root, 'software'); });
    document.querySelectorAll('[data-article]').forEach(initArticlePage);
    document.querySelectorAll('[data-project]').forEach(initProjectPage);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
