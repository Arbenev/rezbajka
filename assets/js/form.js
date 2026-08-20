/* ============================================================================
   AKROUND PR — CONTACT FORM
   Client-side validation, submit to the configured webhook, and a
   Telegram/WhatsApp fallback when no webhook is set or the request fails.
   ============================================================================ */
(function () {
  'use strict';

  var CFG = window.AKROUND_CONFIG;
  var A = window.AKROUND;

  var form = document.getElementById('leadForm');
  if (!form || !A) return;

  var summary = document.getElementById('formSummary');
  var successBox = document.getElementById('formSuccess');
  var errorBox = document.getElementById('formError');
  var submitBtn = document.getElementById('submitBtn');
  var resetBtn = document.getElementById('resetForm');
  var retryBtn = document.getElementById('retryForm');

  var fields = [
    { input: document.getElementById('f-name'), error: document.getElementById('e-name'), key: 'name' },
    { input: document.getElementById('f-contact'), error: document.getElementById('e-contact'), key: 'contact' },
    { input: document.getElementById('f-message'), error: document.getElementById('e-message'), key: 'message' },
  ];

  var honeypot = document.getElementById('f-company');
  var openedAt = Date.now();

  /* ----------------------------------------------------------- validation */

  var RULES = {
    name: function (v) { return v.trim().length >= 2; },
    contact: function (v) {
      var s = v.trim();
      if (s.length < 3) return false;
      var digits = s.replace(/\D/g, '');
      if (digits.length >= 6) return true;                  // phone number
      if (/^@?[a-z0-9_.\-]{3,}$/i.test(s)) return true;     // telegram handle
      return /^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(s);       // e-mail
    },
    message: function (v) { return v.trim().length >= 10; },
  };

  function showFieldError(field, message) {
    field.input.setAttribute('aria-invalid', 'true');
    field.error.textContent = message;
    field.error.hidden = false;
  }

  function clearFieldError(field) {
    field.input.removeAttribute('aria-invalid');
    field.error.textContent = '';
    field.error.hidden = true;
  }

  function clearAllErrors() {
    fields.forEach(clearFieldError);
    summary.hidden = true;
    summary.textContent = '';
  }

  function validate() {
    var firstBad = null;
    fields.forEach(function (field) {
      if (RULES[field.key](field.input.value)) {
        clearFieldError(field);
      } else {
        showFieldError(field, A.t('contact.errors.' + field.key));
        if (!firstBad) firstBad = field;
      }
    });

    if (firstBad) {
      summary.textContent = A.t('contact.errors.summary');
      summary.hidden = false;
      firstBad.input.focus();
      return false;
    }
    return true;
  }

  // Validate a field once the visitor leaves it, but only after a first
  // failed submit — no scolding while they are still typing.
  var submitted = false;
  fields.forEach(function (field) {
    field.input.addEventListener('blur', function () {
      if (!submitted) return;
      if (RULES[field.key](field.input.value)) clearFieldError(field);
      else showFieldError(field, A.t('contact.errors.' + field.key));
    });
    field.input.addEventListener('input', function () {
      if (submitted && RULES[field.key](field.input.value)) clearFieldError(field);
    });
  });

  /* --------------------------------------------------------------- panels */

  function showPanel(panel) {
    form.hidden = panel !== null;
    successBox.hidden = panel !== 'success';
    errorBox.hidden = panel !== 'error';

    var box = panel === 'success' ? successBox : panel === 'error' ? errorBox : null;
    if (box) {
      var title = box.querySelector('.form-result__title');
      if (title) {
        title.setAttribute('tabindex', '-1');
        title.focus({ preventScroll: true });
      }
    }
  }

  function backToForm() {
    showPanel(null);
    form.hidden = false;
    openedAt = Date.now();
    document.getElementById('f-name').focus({ preventScroll: true });
  }

  if (resetBtn) resetBtn.addEventListener('click', function () { form.reset(); submitted = false; clearAllErrors(); backToForm(); });
  if (retryBtn) retryBtn.addEventListener('click', backToForm);

  /* ------------------------------------------------------- messenger text */

  /** Build a ready-to-send message out of whatever the visitor typed. */
  function fallbackMessage(payload) {
    var ru = A.getLang() === 'ru';
    return (ru ? 'Здравствуйте! Заявка с сайта.' : 'Dobar dan! Zahtev sa sajta.')
      + '\n' + (ru ? 'Имя' : 'Ime') + ': ' + payload.name
      + '\n' + (ru ? 'Контакт' : 'Kontakt') + ': ' + payload.contact
      + '\n' + (ru ? 'Задача' : 'Zadatak') + ': ' + payload.message;
  }

  function wireFallback(payload) {
    var text = fallbackMessage(payload);
    var tg = document.getElementById('tgFallback');
    var wa = document.getElementById('waFallback');
    var tgUrl = A.telegramUrl(text);
    var waUrl = A.whatsappUrl(text);
    if (tg) { tg.href = tgUrl || '#'; tg.hidden = !tgUrl; }
    if (wa) { wa.href = waUrl || '#'; wa.hidden = !waUrl; }
  }

  /* --------------------------------------------------------------- submit */

  function collect() {
    return {
      name: document.getElementById('f-name').value.trim(),
      contact: document.getElementById('f-contact').value.trim(),
      message: document.getElementById('f-message').value.trim(),
      lang: A.getLang(),
      page: location.href.split('#')[0],
      submittedAt: new Date().toISOString(),
    };
  }

  function send(payload) {
    var url = (CFG.form.webhookUrl || '').trim();
    if (!url) return Promise.reject(new Error('no-webhook'));

    var controller = new AbortController();
    var timer = setTimeout(function () { controller.abort(); }, 12000);

    return fetch(url, {
      method: 'POST',
      // text/plain keeps this a CORS "simple request": no preflight, so
      // Make/n8n webhooks accept it without extra configuration.
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    }).then(function (res) {
      clearTimeout(timer);
      if (!res.ok) throw new Error('http-' + res.status);
      return true;
    }, function (err) {
      clearTimeout(timer);
      throw err;
    });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    submitted = true;

    // Bot filled the invisible field — pretend everything is fine and stop.
    if (honeypot && honeypot.value) { showPanel('success'); return; }

    if (!validate()) return;

    // Submitted implausibly fast for a human who actually read the form.
    if (CFG.form.minFillTimeMs && Date.now() - openedAt < CFG.form.minFillTimeMs) {
      summary.textContent = A.t('contact.errors.tooFast');
      summary.hidden = false;
      openedAt = Date.now() - CFG.form.minFillTimeMs;
      return;
    }

    var payload = collect();

    form.classList.add('is-sending');
    submitBtn.disabled = true;
    var label = submitBtn.querySelector('span');
    var original = label.textContent;
    label.textContent = A.t('contact.submitting');

    send(payload).then(function () {
      showPanel('success');
      form.reset();
      submitted = false;
      clearAllErrors();
    }).catch(function () {
      wireFallback(payload);
      showPanel('error');
    }).then(function () {
      form.classList.remove('is-sending');
      submitBtn.disabled = false;
      label.textContent = original;
      openedAt = Date.now();
    });
  });

  // Error messages must follow a language switch.
  document.addEventListener('akround:lang', function () {
    if (!summary.hidden) summary.textContent = A.t('contact.errors.summary');
    fields.forEach(function (field) {
      if (!field.error.hidden) field.error.textContent = A.t('contact.errors.' + field.key);
    });
  });
})();
