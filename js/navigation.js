/* ==========================================================================
   DEBAGZ GAMES — NAVIGATION & HEADER BEHAVIOUR
   Mobile drawer, focus management, sticky header state and scroll progress.
   ========================================================================== */
(function () {
  'use strict';

  function init() {
    var header = document.querySelector('[data-header]');
    var toggle = document.querySelector('[data-nav-toggle]');
    var toggleLabel = document.querySelector('[data-nav-toggle-label]');
    var menu = document.querySelector('[data-mobile-menu]');
    var scrim = document.querySelector('[data-menu-scrim]');
    var progress = document.querySelector('[data-scroll-progress]');
    var body = document.body;
    var isOpen = false;

    function setMenu(open) {
      if (!toggle || !menu) return;
      isOpen = open;

      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      if (toggleLabel) toggleLabel.textContent = open ? 'CLOSE' : 'MENU';

      menu.classList.toggle('is-open', open);
      menu.setAttribute('aria-hidden', open ? 'false' : 'true');
      if (scrim) {
        scrim.classList.toggle('is-open', open);
        scrim.setAttribute('aria-hidden', open ? 'false' : 'true');
        scrim.tabIndex = open ? 0 : -1;
      }
      body.classList.toggle('menu-open', open);
    }

    if (toggle && menu) {
      toggle.addEventListener('click', function () {
        setMenu(!isOpen);
      });

      if (scrim) {
        scrim.addEventListener('click', function () {
          setMenu(false);
          toggle.focus();
        });
      }

      menu.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          setMenu(false);
        });
      });

      document.addEventListener('keydown', function (event) {
        if (!isOpen) return;

        if (event.key === 'Escape') {
          event.preventDefault();
          setMenu(false);
          toggle.focus();
          return;
        }

        if (event.key === 'Tab') {
          var focusable = [toggle].concat(
            Array.prototype.slice.call(menu.querySelectorAll('a[href], button:not([disabled])'))
          );
          var first = focusable[0];
          var last = focusable[focusable.length - 1];

          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }
      });

      window.addEventListener('resize', function () {
        if (window.innerWidth > 1024 && isOpen) setMenu(false);
      });
    }

    /* Header background + thin scroll progress line */
    var ticking = false;

    function updateOnScroll() {
      var y = window.pageYOffset || document.documentElement.scrollTop || 0;
      if (header) header.classList.toggle('is-scrolled', y > 24);

      if (progress) {
        var doc = document.documentElement;
        var max = doc.scrollHeight - window.innerHeight;
        var ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
        progress.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
        progress.classList.toggle('is-active', y > 36 && max > 160);
      }
      ticking = false;
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateOnScroll);
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    updateOnScroll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
