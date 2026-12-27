/* ==========================================================================
   DEBAGZ GAMES — NEWS, REVIEWS & DEVLOG  (data/news.js)
   --------------------------------------------------------------------------
   Every story shown on news.html (and in the home "Newsroom" strip) comes
   from this single list. To publish a new story:

     1. Put its cover image in  assets/images/news/   (e.g. my-story.webp)
     2. Copy the example object below, un-comment it, paste it inside the
        [ ... ] brackets and change the values.
     3. Save the file — the story appears automatically on the site and gets
        its own page at  article.html?slug=your-slug

   Fields
     slug        unique short id used in the URL (lowercase, dashes only)
     category    'news' | 'review' | 'devlog'   (you may invent new ones)
     title       English headline (shown big, Bebas Neue)
     titleFa     Persian headline (optional)
     excerpt     short English summary (1–2 sentences)
     excerptFa   short Persian summary (optional)
     date        'YYYY-MM-DD'  — newest stories are shown first
     author      'Debagz Games' or a person's name (optional)
     readingTime minutes (optional — calculated from body when omitted)
     cover       path to the cover image (optional — a branded placeholder is
                 used when omitted)
     coverAlt    alt text for the cover image
     tags        ['Devlog', 'Art']  (optional)
     featured    true → the story becomes the large featured card at the top
     body        the article itself, written as HTML (h2, p, ul, figure…)
   ========================================================================== */
(function () {
  'use strict';

  window.DEBAGZ_CONTENT = window.DEBAGZ_CONTENT || {};

  window.DEBAGZ_CONTENT.news = [

    /* ----------------------------------------------------------------------
       EXAMPLE — un-comment (remove the // marks) and edit to publish.

    {
      slug: 'first-devlog-why-we-build-worlds',
      category: 'devlog',
      title: 'WHY WE START WITH THE WORLD, NOT THE GENRE',
      titleFa: 'چرا با جهان شروع می‌کنیم، نه با ژانر',
      excerpt: 'A short note on how Debagz Games approaches its first projects — atmosphere, rules and feeling before any checklist of features.',
      excerptFa: 'یادداشتی کوتاه دربارهٔ اینکه دباگز گیمز نخستین پروژه‌هایش را چطور شروع می‌کند؛ اول اتمسفر و حس‌وحال، بعد فهرست امکانات.',
      date: '2026-01-20',
      author: 'Debagz Games',
      readingTime: 3,
      cover: 'assets/images/news/first-devlog.webp',
      coverAlt: 'Atmosphere concept art for the first Debagz Games devlog',
      tags: ['Devlog', 'World-building'],
      featured: true,
      body: `
        <p>Every project at Debagz Games begins with a single question: <strong>how should it feel to be there?</strong> Before we talk about genre, mechanics or platforms, we sketch the air of a place — its light, its silence, the weight of its stone.</p>

        <h2>WORLD BEFORE GENRE</h2>
        <p>When the world is clear, the rest follows. Rules grow out of the setting, and the experience stops feeling assembled from parts.</p>

        <ul>
          <li>Start with atmosphere: light, sound and scale.</li>
          <li>Write down the rules of the world before the feature list.</li>
          <li>Cut anything that does not serve the feeling.</li>
        </ul>

        <figure>
          <img src="assets/images/study-ridge.webp" alt="A lone traveller facing the carved stone pillar" width="1400" height="875" loading="lazy" decoding="async">
          <figcaption>Concept study — atmosphere before mechanics.</figcaption>
        </figure>

        <blockquote>We would rather build one world people remember than chase every trend.</blockquote>

        <p>This journal is where we will document that process — honestly, and only when there is something real to share.</p>
      `
    },
       ---------------------------------------------------------------------- */

  ];
})();
