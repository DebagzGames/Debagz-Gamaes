/* ==========================================================================
   DEBAGZ GAMES — SOFTWARE & TOOLS  (data/software.js)
   --------------------------------------------------------------------------
   Every app / tool shown on software.html comes from this single list.
   To add a piece of software:

     1. Put its cover (and screenshots) in  assets/images/software/
        e.g. assets/images/software/my-app/cover.webp
     2. Copy the example object below, un-comment it, paste it inside the
        [ ... ] brackets and change the values.
     3. Save the file — the software appears automatically on software.html
        and gets its own page at  project.html?kind=software&slug=your-slug

   Fields
     slug        unique short id used in the URL (lowercase, dashes only)
     title       English name (shown big, Bebas Neue)
     titleFa     Persian name (optional)
     tagline     one-line English hook (optional)
     taglineFa   one-line Persian description (optional)
     status      'released' | 'beta' | 'in-development' | 'in-planning'
     type        e.g. 'Desktop App', 'Web Tool', 'Plugin'   (optional)
     platforms   ['Windows', 'Web']                         (optional)
     year        '2026'                                     (optional)
     version     'v1.0'                                     (optional)
     cover       path to the cover image (optional — branded placeholder used
                 when omitted)
     coverAlt    alt text for the cover image
     description / descriptionFa   longer summary for the software page
     tags        ['Utility', 'Open Source']
     featured    true → becomes the large featured card
     order       number used for sorting (lower = first; optional)
     links       buttons shown on the page, e.g.
                 [{ label: 'DOWNLOAD', url: 'https://…' }]
     media       screenshot gallery:
                 [{ src: 'assets/images/software/my-app/shot-1.webp',
                    alt: '…', caption: '…' }]
     body        full description written as HTML (h2, p, ul, figure…)
   ========================================================================== */
(function () {
  'use strict';

  window.DEBAGZ_CONTENT = window.DEBAGZ_CONTENT || {};

  window.DEBAGZ_CONTENT.software = [

    /* ----------------------------------------------------------------------
       EXAMPLE — un-comment (remove the // marks) and edit to publish.

    {
      slug: 'my-tool',
      title: 'MY TOOL',
      titleFa: 'ابزار من',
      tagline: 'One line about what this software does.',
      taglineFa: 'یک جملهٔ کوتاه دربارهٔ کاری که این نرم‌افزار انجام می‌دهد.',
      status: 'released',
      type: 'Desktop App',
      platforms: ['Windows'],
      year: '2026',
      version: 'v1.0',
      cover: 'assets/images/software/my-tool/cover.webp',
      coverAlt: 'Cover image for My Tool',
      description: 'A short English paragraph describing the software.',
      descriptionFa: 'توضیح کوتاه فارسی دربارهٔ نرم‌افزار، کاربرد و ویژگی‌های اصلی آن.',
      tags: ['Utility', 'Productivity'],
      featured: true,
      order: 1,
      links: [
        { label: 'DOWNLOAD', url: 'https://example.com/my-tool.zip' },
        { label: 'SOURCE CODE', url: 'https://github.com/' }
      ],
      media: [
        { src: 'assets/images/software/my-tool/shot-1.webp', alt: 'Screenshot 1', caption: 'Main window' }
      ],
      body: `
        <p>Describe what the software does and who it is for.</p>

        <h2>FEATURES</h2>
        <ul>
          <li>Key feature one</li>
          <li>Key feature two</li>
        </ul>

        <h2>REQUIREMENTS</h2>
        <p>Windows 10+, 200 MB free space, etc.</p>
      `
    },
       ---------------------------------------------------------------------- */

  ];
})();
