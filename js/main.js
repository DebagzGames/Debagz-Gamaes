/* ==========================================================================
   DEBAGZ GAMES — SHARED BEHAVIOUR
   Applies site config (email, socials), copy-email button, inquiry composer
   and dynamic copyright year.
   ========================================================================== */
(function () {
  'use strict';

  var FALLBACK_CONFIG = {
    email: 'debagzgames@gmail.com',
    socials: [],
    labels: {
      socialSoon: 'به‌زودی',
      socialOpen: 'مشاهده',
      copied: 'کپی شد',
      copyFailed: 'کپی نشد؛ لطفاً ایمیل را دستی انتخاب کنید.',
      formInvalid: 'لطفاً فیلدهای ضروری را کامل و ایمیل خود را درست وارد کنید.',
      formStatus: 'ایمیل شما آماده شد؛ برنامهٔ ایمیل باز می‌شود. اگر باز نشد، از این لینک استفاده کنید:',
      formFallbackLink: 'باز کردن ایمیل آماده'
    }
  };

  function init() {
    var config = Object.assign({}, FALLBACK_CONFIG, window.DEBAGZ_CONFIG || {});
    config.labels = Object.assign({}, FALLBACK_CONFIG.labels, config.labels || {});
    var email = String(config.email || FALLBACK_CONFIG.email).trim();

    /* ---------- Dynamic year ---------- */
    var year = String(new Date().getFullYear());
    document.querySelectorAll('[data-year]').forEach(function (node) {
      node.textContent = year;
    });

    /* ---------- Apply email everywhere ---------- */
    document.querySelectorAll('[data-site-email-link]').forEach(function (link) {
      link.setAttribute('href', 'mailto:' + email);
      link.textContent = email;
    });
    document.querySelectorAll('[data-site-email-href]').forEach(function (link) {
      link.setAttribute('href', 'mailto:' + email);
    });
    document.querySelectorAll('[data-site-email-text]').forEach(function (node) {
      node.textContent = email;
    });

    /* ---------- Render social channels ---------- */
    document.querySelectorAll('[data-socials]').forEach(function (container) {
      var variant = container.getAttribute('data-socials') || 'rows';
      var socials = Array.isArray(config.socials) ? config.socials : [];
      if (!socials.length) return;

      var fragment = document.createDocumentFragment();

      socials.forEach(function (social) {
        var label = String(social.label || social.id || '').trim();
        if (!label) return;
        var url = typeof social.url === 'string' ? social.url.trim() : '';
        var isActive = /^https?:\/\//i.test(url);
        var el;

        if (variant === 'pills') {
          el = document.createElement(isActive ? 'a' : 'span');
          el.className = 'social-pill' + (isActive ? '' : ' is-soon');
          el.appendChild(document.createTextNode(label + ' '));
          var note = document.createElement('em');
          note.setAttribute('lang', 'fa');
          note.setAttribute('dir', 'rtl');
          note.textContent = isActive ? config.labels.socialOpen : config.labels.socialSoon;
          el.appendChild(note);
          if (isActive) {
            el.href = url;
            el.target = '_blank';
            el.rel = 'noopener noreferrer';
            el.setAttribute('aria-label', label + ' — ' + config.labels.socialOpen);
          }
        } else {
          el = document.createElement(isActive ? 'a' : 'span');
          el.className = 'social-row' + (isActive ? '' : ' is-soon');
          var name = document.createElement('b');
          name.textContent = label;
          var status = document.createElement('em');
          status.setAttribute('lang', 'fa');
          status.setAttribute('dir', 'rtl');
          status.textContent = isActive
            ? config.labels.socialOpen + ' ↗'
            : 'SOON / ' + config.labels.socialSoon;
          el.appendChild(name);
          el.appendChild(status);
          if (isActive) {
            el.href = url;
            el.target = '_blank';
            el.rel = 'noopener noreferrer';
            el.setAttribute('aria-label', label + ' — ' + config.labels.socialOpen);
          }
        }
        fragment.appendChild(el);
      });

      container.replaceChildren(fragment);
    });

    /* ---------- Copy email ---------- */
    function legacyCopy(text) {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.top = '-1000px';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      area.setSelectionRange(0, text.length);
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
      document.body.removeChild(area);
      return ok;
    }

    document.querySelectorAll('[data-copy-email]').forEach(function (button) {
      button.addEventListener('click', function () {
        var wrapper = button.closest('.contact-card__actions') || button.parentElement;
        var feedback = wrapper ? wrapper.querySelector('[data-copy-status]') : null;

        function report(ok) {
          if (!feedback) return;
          feedback.textContent = ok ? config.labels.copied : config.labels.copyFailed;
          window.clearTimeout(feedback._timer);
          feedback._timer = window.setTimeout(function () { feedback.textContent = ''; }, 3200);
        }

        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(email).then(function () {
            report(true);
          }).catch(function () {
            report(legacyCopy(email));
          });
        } else {
          report(legacyCopy(email));
        }
      });
    });

    /* ---------- Collaboration inquiry → prefilled mailto ---------- */
    var form = document.querySelector('[data-inquiry-form]');
    if (form) {
      var status = document.querySelector('[data-form-status]');

      form.addEventListener('submit', function (event) {
        event.preventDefault();

        if (status) {
          status.classList.remove('is-error');
          status.textContent = '';
        }

        if (!form.checkValidity()) {
          if (status) {
            status.classList.add('is-error');
            status.textContent = config.labels.formInvalid;
          }
          form.reportValidity();
          return;
        }

        var name = String((form.elements.name && form.elements.name.value) || '').trim();
        var requesterEmail = String((form.elements.email && form.elements.email.value) || '').trim();
        var topic = String((form.elements.topic && form.elements.topic.value) || '').trim();
        var message = String((form.elements.message && form.elements.message.value) || '').trim();

        var subject = ('Collaboration Inquiry — ' + topic + ' — ' + name).replace(/[\r\n]+/g, ' ');
        var body = [
          'Hello Debagz Games,',
          '',
          message,
          '',
          '—',
          'Name: ' + name,
          'Email: ' + requesterEmail,
          'Inquiry type: ' + topic,
          '',
          'Sent from the Debagz Games website.'
        ].join('\r\n');

        var mailto = 'mailto:' + email
          + '?subject=' + encodeURIComponent(subject)
          + '&body=' + encodeURIComponent(body);

        if (status) {
          status.textContent = config.labels.formStatus + ' ';
          var fallback = document.createElement('a');
          fallback.href = mailto;
          fallback.textContent = config.labels.formFallbackLink;
          status.appendChild(fallback);
        }

        window.setTimeout(function () {
          window.location.href = mailto;
        }, 60);
      });

      /* Clear stale error styling while the visitor fixes the form. */
      form.addEventListener('input', function () {
        if (status && status.classList.contains('is-error')) {
          status.classList.remove('is-error');
          status.textContent = '';
        }
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
