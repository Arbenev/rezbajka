/* ============================================================================
   AKROUND PR — SIGNATURE HERO ANIMATION
   ----------------------------------------------------------------------------
   One idea, played once on load: scattered tasks drift into place, a line is
   drawn through them, and a single bright pulse runs the whole chain and lands
   on the call to action — the business becoming one connected system.

   Nothing else on the page animates on scroll, so this stays the only moment.
   With prefers-reduced-motion the same picture is drawn instantly, no motion.
   ============================================================================ */
(function () {
  'use strict';

  var flow = document.getElementById('flow');
  var pathEl = document.getElementById('flowPath');
  var pulseEl = document.getElementById('flowPulse');
  if (!flow || !pathEl || !pulseEl) return;

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var CORNER = 16;
  var DASH = 84;          // length of the travelling pulse
  var geometry = { length: 0, stops: [] };

  /* ------------------------------------------------------------- geometry */

  function nodes() {
    return Array.prototype.slice.call(flow.querySelectorAll('.flow__node'));
  }

  /**
   * Centre of each chip, in pixels relative to the diagram box.
   *
   * Uses offsetLeft/offsetTop rather than getBoundingClientRect: the chips
   * carry entrance animations with fill:backwards, so their client rects
   * report the scattered *start* position while the animation is pending.
   * Offsets ignore transforms and always give the resting layout position.
   */
  function centres() {
    var host = flow.querySelector('.flow__nodes');
    var ox = host ? host.offsetLeft : 0;
    var oy = host ? host.offsetTop : 0;
    return nodes().map(function (node) {
      return {
        x: ox + node.offsetLeft + node.offsetWidth / 2,
        y: oy + node.offsetTop + node.offsetHeight / 2,
      };
    });
  }

  /**
   * One path through all chips, in order. Segments run horizontally and then
   * vertically with a rounded corner, so the diagram reads like a wiring
   * schematic rather than a scribble. Drawn behind the chips, which are
   * opaque — that hides the ends and keeps the joins clean.
   */
  function buildPath() {
    var pts = centres();
    if (pts.length < 2) return;

    var d = 'M' + pts[0].x.toFixed(1) + ' ' + pts[0].y.toFixed(1);
    var stops = [0];
    var total = 0;

    for (var i = 1; i < pts.length; i++) {
      var a = pts[i - 1], b = pts[i];
      var dx = b.x - a.x, dy = b.y - a.y;

      if (Math.abs(dy) < 2 || Math.abs(dx) < 2) {
        d += ' L' + b.x.toFixed(1) + ' ' + b.y.toFixed(1);
        total += Math.abs(dx) + Math.abs(dy);
      } else {
        var r = Math.min(CORNER, Math.abs(dx) / 2, Math.abs(dy) / 2);
        var sx = dx > 0 ? 1 : -1;
        var sy = dy > 0 ? 1 : -1;
        d += ' L' + (b.x - sx * r).toFixed(1) + ' ' + a.y.toFixed(1) +
             ' Q' + b.x.toFixed(1) + ' ' + a.y.toFixed(1) +
             ' ' + b.x.toFixed(1) + ' ' + (a.y + sy * r).toFixed(1) +
             ' L' + b.x.toFixed(1) + ' ' + b.y.toFixed(1);
        total += Math.abs(dx) + Math.abs(dy);
      }
      stops.push(total);
    }

    pathEl.setAttribute('d', d);
    pulseEl.setAttribute('d', d);

    var length = pathEl.getTotalLength ? pathEl.getTotalLength() : total;
    geometry = { length: length, stops: stops.map(function (s) { return total ? s / total * length : 0; }) };
  }

  /* --------------------------------------------------------- static state */

  function drawStatic() {
    pathEl.style.strokeDasharray = 'none';
    pathEl.style.strokeDashoffset = '0';
    pulseEl.style.opacity = '0';
    var all = nodes();
    all.forEach(function (n, i) {
      n.style.opacity = '';
      n.style.transform = '';
      n.classList.toggle('is-live', i === all.length - 1);
    });
  }

  /* ------------------------------------------------------------ animation */

  // Deterministic scatter: each chip starts off its resting spot, as if the
  // tasks were lying around before the system pulled them together.
  var SCATTER = [
    { x: -26, y: -18 }, { x: 22, y: -26 }, { x: 30, y: 14 },
    { x: -18, y: 26 }, { x: -30, y: -10 }, { x: 24, y: 22 },
  ];

  var EASE_OUT = 'cubic-bezier(.22, 1, .36, 1)';

  function animateIn() {
    var chips = nodes();
    var length = geometry.length;

    /* 1 — copy lines rise behind their masks */
    var copy = [
      ['.eyebrow', 0],
      ['.hero__title .line:nth-child(1) .line__in', 90],
      ['.hero__title .line:nth-child(2) .line__in', 175],
      ['.hero__subtitle', 330],
      ['.hero__actions', 420],
      ['.hero__note', 500],
    ];

    copy.forEach(function (pair) {
      var el = document.querySelector(pair[0]);
      if (!el) return;
      var isLine = pair[0].indexOf('line__in') > -1;
      el.animate(
        [
          { transform: isLine ? 'translateY(110%)' : 'translateY(14px)', opacity: isLine ? 1 : 0 },
          { transform: 'translateY(0)', opacity: 1 },
        ],
        { duration: isLine ? 900 : 700, delay: pair[1], easing: EASE_OUT, fill: 'backwards' }
      );
    });

    /* 2 — chips settle into the grid */
    chips.forEach(function (chip, i) {
      var off = SCATTER[i % SCATTER.length];
      chip.animate(
        [
          { transform: 'translate(' + off.x + 'px, ' + off.y + 'px) scale(.94)', opacity: 0 },
          { transform: 'translate(0, 0) scale(1)', opacity: 1 },
        ],
        { duration: 620, delay: 260 + i * 55, easing: EASE_OUT, fill: 'backwards' }
      );
    });

    /* 3 — the line is drawn through them */
    var drawDelay = 260 + chips.length * 55 + 180;
    pathEl.style.strokeDasharray = length + ' ' + length;
    pathEl.style.strokeDashoffset = String(length);
    pathEl.animate(
      [{ strokeDashoffset: length }, { strokeDashoffset: 0 }],
      { duration: 520, delay: drawDelay, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' }
    );

    /* 4 — one pulse runs the whole chain */
    var pulseDelay = drawDelay + 420;
    var pulseDuration = 900;
    pulseEl.style.strokeDasharray = DASH + ' ' + (length + DASH);
    pulseEl.style.strokeDashoffset = String(DASH);
    pulseEl.animate(
      [
        { strokeDashoffset: DASH, opacity: 0 },
        { strokeDashoffset: DASH * 0.6, opacity: 1, offset: .08 },
        { strokeDashoffset: -length * 0.9, opacity: 1, offset: .92 },
        { strokeDashoffset: -length, opacity: 0 },
      ],
      { duration: pulseDuration, delay: pulseDelay, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' }
    );

    /* 5 — each chip lights as the pulse reaches it; the last one stays lit */
    chips.forEach(function (chip, i) {
      var at = length ? geometry.stops[i] / length : i / chips.length;
      var isLast = i === chips.length - 1;
      window.setTimeout(function () {
        chip.classList.add('is-live');
        if (!isLast) window.setTimeout(function () { chip.classList.remove('is-live'); }, 950);
      }, pulseDelay + at * pulseDuration);
    });

    /* 6 — the pulse lands on the call to action */
    window.setTimeout(function () {
      var cta = document.querySelector('.hero__actions .btn--accent');
      if (!cta) return;
      cta.animate(
        [
          { boxShadow: '0 8px 24px -12px rgba(255,255,255,.16)' },
          { boxShadow: '0 0 0 10px rgba(255,255,255,0)', offset: .55 },
          { boxShadow: '0 8px 24px -12px rgba(255,255,255,.16)' },
        ],
        { duration: 900, easing: 'ease-out' }
      );
    }, pulseDelay + pulseDuration - 120);
  }

  /* ----------------------------------------------------------------- boot */

  function start() {
    buildPath();

    var canAnimate = !reduce.matches &&
                     document.visibilityState !== 'hidden' &&
                     typeof Element.prototype.animate === 'function';

    if (canAnimate) animateIn();
    else drawStatic();
  }

  /**
   * Chip positions shift when the fonts finish loading, the viewport changes
   * or the language switches to longer labels. One observer covers all three:
   * re-measure the line, never replay the animation.
   */
  function remeasure() {
    var drawn = pathEl.style.strokeDasharray === 'none' || !pathEl.style.strokeDasharray;
    buildPath();
    if (drawn) {
      pathEl.style.strokeDasharray = 'none';
      pathEl.style.strokeDashoffset = '0';
    }
  }

  if (typeof ResizeObserver === 'function') {
    var first = true;
    new ResizeObserver(function () {
      if (first) { first = false; return; }   // initial fire is the build above
      remeasure();
    }).observe(flow);
  } else {
    var resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(remeasure, 150);
    }, { passive: true });
  }

  document.addEventListener('akround:lang', function () {
    window.requestAnimationFrame(remeasure);
  });

  start();
})();
