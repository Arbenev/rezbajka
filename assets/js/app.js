/* ============================================================================
   AKROUND PR — APP
   Language switching, text rendering, contact links, smooth scrolling.
   No dependencies. Reads config.js + content.js.
   ============================================================================ */
(function () {
  'use strict';

  var CFG = window.AKROUND_CONFIG;
  var CONTENT = window.AKROUND_CONTENT;
  var STORAGE_KEY = 'akround_lang';
  var LANGS = ['sr', 'ru'];
  var LOCALES = { sr: 'sr_RS', ru: 'ru_RU' };

  var state = { lang: 'sr' };

  /* ---------------------------------------------------------------- utils */

  /** Replace {brand} with the company name from config.js. */
  function fmt(value) {
    return typeof value === 'string' && value.indexOf('{brand}') > -1
      ? value.replace(/\{brand\}/g, CFG.brand.name)
      : value;
  }

  /** Resolve a dotted path like "hero.title" against the active language. */
  function t(path, lang) {
    var node = CONTENT[lang || state.lang];
    var parts = String(path).split('.');
    for (var i = 0; i < parts.length && node != null; i++) node = node[parts[i]];
    return node == null ? '' : fmt(node);
  }

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function setMeta(selector, value) {
    var el = $(selector);
    if (el) el.setAttribute('content', value);
  }

  /* ------------------------------------------------------ language choice */

  function detectLang() {
    // 1. explicit ?lang= in the URL (shareable links)
    var q = new URLSearchParams(location.search).get('lang');
    if (q && LANGS.indexOf(q) > -1) return q;

    // 2. what the visitor chose last time
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved && LANGS.indexOf(saved) > -1) return saved;
    } catch (e) { /* private mode — ignore */ }

    // 3. browser languages: Russian speakers get RU, ex-Yugoslav locales get SR
    var list = navigator.languages || [navigator.language || ''];
    for (var i = 0; i < list.length; i++) {
      var code = String(list[i]).toLowerCase();
      if (code.indexOf('ru') === 0) return 'ru';
      if (/^(sr|hr|bs|me|sh)/.test(code)) return 'sr';
    }

    // 4. fallback from config
    return LANGS.indexOf(CFG.options.fallbackLang) > -1 ? CFG.options.fallbackLang : 'sr';
  }

  /* ------------------------------------------------------------ rendering */

  /** Fill every [data-i18n] / [data-i18n-attr] / [data-i18n-lines] node. */
  function renderStatic() {
    $$('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });

    // "attr:path; attr2:path2"
    $$('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var bits = pair.split(':');
        if (bits.length === 2) el.setAttribute(bits[0].trim(), t(bits[1].trim()));
      });
    });

    // Headline: "|" marks a line break, each line gets its own reveal mask.
    $$('[data-i18n-lines]').forEach(function (el) {
      var lines = String(t(el.getAttribute('data-i18n-lines'))).split('|');
      el.textContent = '';
      lines.forEach(function (text) {
        var outer = document.createElement('span');
        var inner = document.createElement('span');
        outer.className = 'line';
        inner.className = 'line__in';
        inner.textContent = text.trim();
        outer.appendChild(inner);
        el.appendChild(outer);
      });
    });
  }

  /** Render every [data-list] container from its <template> + content array. */
  function renderLists() {
    $$('[data-list]').forEach(function (container) {
      var tpl = $('template', container);
      if (!tpl) return;

      var items = t(container.getAttribute('data-list'));
      if (!Array.isArray(items)) return;

      // Drop previously rendered items, keep the template itself.
      $$(':scope > :not(template)', container).forEach(function (n) { n.remove(); });

      var frag = document.createDocumentFragment();
      items.forEach(function (item) {
        var node = tpl.content.cloneNode(true);
        // per-item fields
        $$('[data-f]', node).forEach(function (el) {
          el.textContent = fmt(item[el.getAttribute('data-f')]) || '';
        });
        // shared labels (e.g. "Before" / "After")
        $$('[data-g]', node).forEach(function (el) {
          el.textContent = t(el.getAttribute('data-g'));
        });
        frag.appendChild(node);
      });
      container.appendChild(frag);
    });
  }

  /** Hero diagram chips — rebuilt on language change, wired up by hero.js. */
  function renderFlowNodes() {
    var host = $('#flowNodes');
    if (!host) return;
    var labels = t('hero.diagramNodes') || [];
    host.textContent = '';
    labels.forEach(function (label, i) {
      var li = document.createElement('li');
      li.className = 'flow__node' + (i === labels.length - 1 ? ' flow__node--end' : '');
      var dot = document.createElement('span');
      dot.className = 'dot';
      var span = document.createElement('span');
      span.textContent = label;
      li.appendChild(dot);
      li.appendChild(span);
      host.appendChild(li);
    });
  }

  function renderMeta() {
    document.documentElement.lang = state.lang;
    document.documentElement.setAttribute('data-lang', state.lang);
    document.title = t('meta.title');
    setMeta('meta[name="description"]', t('meta.description'));
    setMeta('meta[property="og:title"]', t('meta.title'));
    setMeta('meta[property="og:description"]', t('meta.description'));
    setMeta('meta[property="og:locale"]', LOCALES[state.lang]);
    setMeta('meta[property="og:locale:alternate"]', LOCALES[state.lang === 'sr' ? 'ru' : 'sr']);

    $$('.lang__btn').forEach(function (btn) {
      var on = btn.getAttribute('data-set-lang') === state.lang;
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.setAttribute('aria-label', t(on ? 'lang.label' : 'lang.' + btn.getAttribute('data-set-lang') + 'Full'));
    });
  }

  /* ------------------------------------------------------- contact links */

  function messengerText() {
    // Pre-filled greeting used by the direct Telegram/WhatsApp buttons.
    return state.lang === 'ru'
      ? 'Здравствуйте! Хочу консультацию по автоматизации.'
      : 'Dobar dan! Zanima me konsultacija o automatizaciji.';
  }

  function telegramUrl(text) {
    var user = (CFG.contacts.telegram || '').replace(/^@/, '');
    if (!user) return '';
    return 'https://t.me/' + encodeURIComponent(user) + (text ? '?text=' + encodeURIComponent(text) : '');
  }

  function whatsappUrl(text) {
    var num = (CFG.contacts.whatsapp || '').replace(/[^\d]/g, '');
    if (!num) return '';
    return 'https://wa.me/' + num + (text ? '?text=' + encodeURIComponent(text) : '');
  }

  function renderContacts() {
    var tg = telegramUrl(messengerText());
    var wa = whatsappUrl(messengerText());

    [['#tgBtn', tg], ['#tgFallback', tg], ['#waBtn', wa], ['#waFallback', wa]].forEach(function (pair) {
      var el = $(pair[0]);
      if (!el) return;
      if (pair[1]) { el.href = pair[1]; el.hidden = false; }
      else { el.hidden = true; }
    });

    var phone = CFG.contacts.phoneDisplay;
    var phoneRow = $('#phoneRow');
    if (phoneRow) {
      if (phone) {
        var link = $('#phoneLink');
        link.href = 'tel:' + phone.replace(/[^\d+]/g, '');
        link.textContent = phone;
        phoneRow.hidden = false;
      } else { phoneRow.hidden = true; }
    }

    var email = CFG.contacts.email;
    var emailRow = $('#emailRow');
    if (emailRow) {
      if (email) {
        var mail = $('#emailLink');
        mail.href = 'mailto:' + email;
        mail.textContent = email;
        emailRow.hidden = false;
      } else { emailRow.hidden = true; }
    }
  }

  function renderFooter() {
    var el = $('#copyright');
    if (!el) return;
    var now = new Date().getFullYear();
    var start = CFG.brand.foundedYear;
    var years = start && start < now ? start + '–' + now : String(now);
    el.textContent = '© ' + years + ' ' + CFG.brand.name + '. ' + t('footer.rights');
  }

  function renderBrand() {
    // Keep the JSON-LD + canonical in step with the configured domain.
    var url = (CFG.brand.url || '').replace(/\/$/, '') + '/';
    var canonical = $('link[rel="canonical"]');
    if (canonical) canonical.href = url;
    setMeta('meta[property="og:url"]', url);
    setMeta('meta[property="og:image"]', url + 'assets/img/og.jpg');
    setMeta('meta[property="og:image:alt"]', t('meta.ogImageAlt'));
  }

  /* --------------------------------------------------------- apply a lang */

  function applyLang(lang, persist) {
    state.lang = LANGS.indexOf(lang) > -1 ? lang : 'sr';

    renderMeta();
    renderStatic();
    renderLists();
    renderFlowNodes();
    renderContacts();
    renderFooter();
    renderBrand();

    if (persist) {
      try { localStorage.setItem(STORAGE_KEY, state.lang); } catch (e) { /* ignore */ }
      var url = new URL(location.href);
      url.searchParams.set('lang', state.lang);
      history.replaceState(null, '', url);
    }

    document.dispatchEvent(new CustomEvent('akround:lang', { detail: { lang: state.lang } }));
  }

  /* ------------------------------------------------------------- behaviour */

  function initLangSwitcher() {
    $$('.lang__btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyLang(btn.getAttribute('data-set-lang'), true);
      });
    });
  }

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function initSmoothScroll() {
    document.addEventListener('click', function (e) {
      var link = e.target.closest ? e.target.closest('a[data-scroll], .site-nav a') : null;
      if (!link) return;

      var hash = link.getAttribute('href') || '';
      if (hash.charAt(0) !== '#') return;

      var target = document.getElementById(hash.slice(1));
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth', block: 'start' });

      // Move keyboard focus with the view, without yanking the scroll position.
      var focusTarget = hash === '#kontakt' ? $('#f-name') : target;
      if (focusTarget) {
        if (focusTarget === target && !target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
        window.setTimeout(function () { focusTarget.focus({ preventScroll: true }); },
          reduceMotion.matches ? 0 : 520);
      }
    });
  }

  function initHeaderState() {
    var header = $('.site-header');
    if (!header) return;
    var onScroll = function () {
      header.classList.toggle('is-stuck', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  function initOptions() {
    var note = $('#examplesNote');
    if (note && !CFG.options.caseStudiesAreExamples) note.hidden = true;
  }

  /* ------------------------------------------------------------------ boot */

  applyLang(detectLang(), false);
  initLangSwitcher();
  initSmoothScroll();
  initHeaderState();
  initOptions();

  // Expose the few things other scripts need.
  window.AKROUND = {
    t: t,
    getLang: function () { return state.lang; },
    telegramUrl: telegramUrl,
    whatsappUrl: whatsappUrl,
  };
})();
