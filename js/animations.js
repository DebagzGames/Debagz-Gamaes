/* ==========================================================================
   DEBAGZ GAMES — SCROLL REVEAL
   Lightweight IntersectionObserver entrance animations with reduced-motion
   and no-IntersectionObserver fallbacks. Dynamically rendered content can
   call window.DEBAGZ_REVEAL.refresh() after inserting [data-reveal] nodes.
   ========================================================================== */
(function () {
  'use strict';

  var observer = null;

  function revealAll() {
    document.querySelectorAll('[data-reveal]:not(.is-visible)').forEach(function (item) {
      item.classList.add('is-visible');
    });
  }

  function observeNew() {
    var fresh = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]:not(.is-visible)'));
    if (!fresh.length) return;

    if (!observer) {
      fresh.forEach(function (item) { item.classList.add('is-visible'); });
      return;
    }

    fresh.forEach(function (item) {
      var rect = item.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        /* Already on screen — reveal on the next frame so the transition plays. */
        window.requestAnimationFrame(function () { item.classList.add('is-visible'); });
      } else {
        observer.observe(item);
      }
    });
  }

  function init() {
    var items = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    window.DEBAGZ_REVEAL = { refresh: observeNew };

    if (reduceMotion || !('IntersectionObserver' in window)) {
      revealAll();
      return;
    }

    observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      rootMargin: '0px 0px -7% 0px',
      threshold: 0.1
    });

    items.forEach(function (item) { observer.observe(item); });

    /* Safety net: reveal anything still hidden after load + idle time
       (for browsers that throttle observers in background tabs). */
    window.addEventListener('load', function () {
      window.setTimeout(function () {
        document.querySelectorAll('[data-reveal]:not(.is-visible)').forEach(function (item) {
          var rect = item.getBoundingClientRect();
          if (rect.top < window.innerHeight && rect.bottom > 0) {
            item.classList.add('is-visible');
          }
        });
      }, 700);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
