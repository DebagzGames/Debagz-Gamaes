/* ==========================================================================
   DEBAGZ GAMES — STUDIO LIBRARY  (data/games.js)
   --------------------------------------------------------------------------
   Every game shown in the "Studio Library" on games.html comes from this
   single list. To add a game:

     1. Put its cover (and screenshots) in  assets/images/games/
        e.g. assets/images/games/my-game/cover.webp
     2. Copy the example object below, un-comment it, paste it inside the
        [ ... ] brackets and change the values.
     3. Save the file — the game appears automatically on games.html and gets
        its own page at  project.html?kind=game&slug=your-slug

   Fields
     slug        unique short id used in the URL (lowercase, dashes only)
     title       English title (shown big, Bebas Neue)
     titleFa     Persian title (optional)
     tagline     one-line English hook (optional)
     taglineFa   one-line Persian description (optional)
     status      'released' | 'demo' | 'in-development' | 'in-planning'
     genre       e.g. 'Atmospheric Action RPG'   (optional)
     platforms   ['PC', 'Web']                    (optional)
     year        '2026' or 'Coming soon'          (optional)
     version     'v1.0'                           (optional)
     cover       path to the cover image (optional — branded placeholder used
                 when omitted)
     coverAlt    alt text for the cover image
     description / descriptionFa   longer summary for the game page (optional)
     tags        ['Action', 'Single-player']
     featured    true → becomes the large featured card (only the first
                 featured game is used)
     order       number used for sorting (lower = first; optional)
     links       buttons shown on the game page, e.g.
                 [{ label: 'PLAY ON ITCH.IO', url: 'https://…' }]
     media       screenshot gallery:
                 [{ src: 'assets/images/games/my-game/shot-1.webp',
                    alt: '…', caption: '…' }]
     body        full description written as HTML (h2, p, ul, figure…)
   ========================================================================== */
(function () {
  'use strict';

  window.DEBAGZ_CONTENT = window.DEBAGZ_CONTENT || {};

  window.DEBAGZ_CONTENT.games = [

    /* ----------------------------------------------------------------------
       EXAMPLE — un-comment (remove the // marks) and edit to publish.

    {
      slug: 'my-first-game',
      title: 'MY FIRST GAME',
      titleFa: 'نخستین بازی من',
      tagline: 'A one-line hook that makes people curious.',
      taglineFa: 'یک جملهٔ کوتاه دربارهٔ بازی؛ چه چیزی آن را خاص می‌کند؟',
      status: 'released',
      genre: 'Atmospheric Adventure',
      platforms: ['PC', 'Web'],
      year: '2026',
      version: 'v1.0',
      cover: 'assets/images/games/my-first-game/cover.webp',
      coverAlt: 'Cover art for My First Game',
      description: 'A short English paragraph describing the game.',
      descriptionFa: 'توضیح کوتاه فارسی دربارهٔ بازی، حال‌وهوا و تجربه‌ای که منتظر بازیکن است.',
      tags: ['Adventure', 'Single-player'],
      featured: true,
      order: 1,
      links: [
        { label: 'PLAY ON ITCH.IO', url: 'https://example.itch.io/my-first-game' },
        { label: 'WATCH TRAILER', url: 'https://www.youtube.com/' }
      ],
      media: [
        { src: 'assets/images/games/my-first-game/shot-1.webp', alt: 'Screenshot 1', caption: 'The opening gate' },
        { src: 'assets/images/games/my-first-game/shot-2.webp', alt: 'Screenshot 2', caption: 'Into the valley' }
      ],
      body: `
        <p>Open with a strong paragraph about the game — what it is, and why someone should play it.</p>

        <h2>FEATURES</h2>
        <ul>
          <li>What makes the game special?</li>
          <li>How long is it, and how does it play?</li>
          <li>Who is it for?</li>
        </ul>

        <h2>DEVELOPMENT NOTES</h2>
        <p>Add credits, tools used, or the story behind making it.</p>
      `
    },
       ---------------------------------------------------------------------- */

  ];
})();
