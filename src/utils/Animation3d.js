// src/utils/homeAnimations.js
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  window.gsap = window.gsap || gsap;
  window.ScrollTrigger = window.ScrollTrigger || ScrollTrigger;
}

export function initHomeAnimations() {
  'use strict';

  if (!document.querySelector('#hero')) {
    return () => {};
  }

  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var activeTimers = [];
  var observers = [];
  var listeners = [];
  var localTriggers = [];

  function addSafeListener(target, event, fn, opts) {
    if (!target) return;
    target.addEventListener(event, fn, opts);
    listeners.push({ target: target, event: event, fn: fn, opts: opts });
  }

  /* ── DEXA conversation ── */
  var DEXA = [
    { q: 'We have rising reimbursements, employee confusion, and no clear cost visibility. What should we do?', a: "Your situation may need a structured combination of:\n\n• Reimbursement Rail to digitize manual claims\n• Wallet-Based Pool Management to control predictable spend\n• Wellness and Preventive Care to reduce long-term risk\n\nI can ask a few questions and recommend the most suitable healthcare structure.", t: ['REIMBURSEMENT RAIL', 'WALLET POOL', 'WELLNESS'] },
    { q: 'How can I reduce the processing time for manual claims?', a: "Manual claims are slow due to documentation gaps. I recommend implementing an AI-Governed Reimbursement Rail:\n\n• Real-time OCR scanning of receipts\n• Automated eligibility verification\n• Immediate feedback to employees on missing documents\n\nThis typically reduces processing cycles by over 60%.", t: ['AI OCR', 'AUTO-VERIFICATION', 'EFFICIENCY'] },
    { q: 'Our employees find the current health plan too complex.', a: "Complexity leads to low engagement. We can simplify this using a Wallet-Based approach:\n\n• Unified digital health wallet\n• Clear balance visibility for outpatient spend\n• Guided care pathways for specific symptoms\n\nSimplifying the 'Access' layer is the first step to better health outcomes.", t: ['SIMPLICITY', 'HEALTH WALLET', 'ENGAGEMENT'] }
  ];

  (function () {
    var q = $('#chatQ'), a = $('#chatA'), tg = $('#chatTags'), n = $('#chatN'), idx = 0, visible = false;
    if (!q || !a || !tg || !n) return;

    function fill(d, len) {
      a.innerHTML = '<b>INTELLIGENCE RAIL</b>';
      a.appendChild(document.createTextNode(d.a.slice(0, len)));
      if (len < d.a.length) {
        var c = document.createElement('i');
        c.className = 'caret';
        a.appendChild(c);
      }
    }
    function tags(d) {
      tg.innerHTML = d.t.map(function (x) { return '<span>' + x + '</span>'; }).join('');
    }
    function run() {
      var d = DEXA[idx];
      q.textContent = d.q;
      tg.innerHTML = '';
      if (reduce) { fill(d, d.a.length); tags(d); return; }
      var i = 0;
      var id = setInterval(function () {
        if (!visible) return;
        i += 2; fill(d, i);
        n.textContent = 12 + Math.round(30 * i / d.a.length);
        if (i >= d.a.length) {
          clearInterval(id);
          fill(d, d.a.length);
          tags(d);
          var tid = setTimeout(function () { idx = (idx + 1) % DEXA.length; run(); }, 4200);
          activeTimers.push({ type: 'timeout', id: tid });
        }
      }, 24);
      activeTimers.push({ type: 'interval', id: id });
    }
    fill(DEXA[0], DEXA[0].a.length); q.textContent = DEXA[0].q; tags(DEXA[0]);
    var chatEl = $('#chat');
    if (chatEl) {
      var obs = new IntersectionObserver(function (e) {
        var was = visible;
        visible = e[0].isIntersecting;
        if (visible && !was && !run.started) { run.started = true; run(); }
      });
      obs.observe(chatEl);
      observers.push(obs);
    }
  })();

  var fine = matchMedia('(hover:hover)').matches;

  /* ── Ghost cursor + magnetic CTA ── */
  var pointer = { x: innerWidth * 0.6, y: innerHeight * 0.45 };
  addSafeListener(window, 'pointermove', function (e) {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
  }, { passive: true });

  var heroEl = $('#hero'), ghost = $('.ghost');
  if (heroEl && ghost) {
    addSafeListener(heroEl, 'pointerenter', function () { ghost.style.opacity = 1; });
    addSafeListener(heroEl, 'pointerleave', function () { ghost.style.opacity = 0; });
  }

  var ghostDots = ghost ? $$('i', ghost).map(function (el, i) {
    var s = [30, 8, 6, 4, 3][i];
    if (i) el.style.cssText = 'width:' + s + 'px;height:' + s + 'px;margin:' + (-s / 2) + 'px;opacity:' + (0.7 - i * 0.13);
    return { el: el, x: pointer.x, y: pointer.y };
  }) : [];

  function tickGhost() {
    var px = pointer.x, py = pointer.y;
    ghostDots.forEach(function (d, i) {
      var k = i === 0 ? 0.2 : 0.34 - i * 0.03;
      d.x += (px - d.x) * k;
      d.y += (py - d.y) * k;
      d.el.style.transform = 'translate3d(' + d.x.toFixed(1) + 'px,' + d.y.toFixed(1) + 'px,0)';
      px = d.x; py = d.y;
    });
  }

  var ghostRaf = 0;
  if (ghostDots.length) {
    (function ghostLoop() {
      tickGhost();
      ghostRaf = requestAnimationFrame(ghostLoop);
    })();
  }

  (function () {
    if (!window.gsap || reduce || !fine) return;
    var m = $('#magnet');
    if (!m) return;
    var xTo = gsap.quickTo(m, 'x', { duration: 0.6, ease: 'elastic.out(1,.45)' });
    var yTo = gsap.quickTo(m, 'y', { duration: 0.6, ease: 'elastic.out(1,.45)' });
    var R = 130;
    addSafeListener(window, 'pointermove', function (e) {
      var r = m.getBoundingClientRect();
      var cx = r.left + r.width / 2;
      var cy = r.top + r.height / 2;
      var dx = e.clientX - cx, dy = e.clientY - cy;
      var d = Math.hypot(dx, dy);
      var reach = Math.max(r.width, r.height) / 2 + R;
      if (d < reach) { xTo(dx * 0.32); yTo(dy * 0.42); }
      else { xTo(0); yTo(0); }
    }, { passive: true });
  })();

  var magnetLink = $('#magnet a');
  if (magnetLink) {
    addSafeListener(magnetLink, 'click', function (e) {
      e.preventDefault();
      var story = $('#story');
      if (story) story.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    });
  }

  /* ── Scroll choreography (3D handled by Hero3D component) ── */
  var rpEl = $('#railsPin');
  if (reduce && rpEl) {
    rpEl.classList.add('static-rails');
    rpEl.style.height = 'auto';
  }

  var mm = null;
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    mm = gsap.matchMedia();
    mm.add('(min-width:900px) and (min-height:620px) and (prefers-reduced-motion:no-preference)', function () {
      var track = $('#track');
      if (!track) return;
      var dist = function () { return Math.max(0, track.scrollWidth - document.documentElement.clientWidth); };
      var tween = gsap.to(track, {
        x: function () { return -dist(); },
        ease: 'none',
        scrollTrigger: {
          trigger: '#story',
          pin: true,
          start: 'top top',
          end: function () { return '+=' + dist(); },
          scrub: 0.7,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: function (s) {
            var sb = $('#storyBar');
            if (sb) sb.style.transform = 'scaleX(' + s.progress.toFixed(4) + ')';
          }
        }
      });
      if (tween.scrollTrigger) localTriggers.push(tween.scrollTrigger);
    });

    if (!reduce) {
      var st = $('#shiftText');
      if (st) {
        st.innerHTML = st.textContent.split(' ').map(function (w) { return '<span class="w">' + w + '</span>'; }).join(' ');
        var shiftTween = gsap.fromTo(
          $$('.w', st),
          { color: '#6f7182' },
          {
            color: '#ffffff',
            stagger: 0.1,
            ease: 'none',
            scrollTrigger: { trigger: st, start: 'top 82%', end: 'bottom 45%', scrub: 0.4 }
          }
        );
        if (shiftTween.scrollTrigger) localTriggers.push(shiftTween.scrollTrigger);
      }

      $$('.chat').forEach(function (el) {
        var chatTween = gsap.fromTo(
          el,
          { y: 36 },
          { y: -20, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.6 } }
        );
        if (chatTween.scrollTrigger) localTriggers.push(chatTween.scrollTrigger);
      });

      $$('.tile').forEach(function (el, i) {
        var tileTween = gsap.from(el, {
          y: 26,
          duration: 0.9,
          ease: 'power3.out',
          delay: (i % 3) * 0.06,
          scrollTrigger: { trigger: el, start: 'top 94%', once: true }
        });
        if (tileTween.scrollTrigger) localTriggers.push(tileTween.scrollTrigger);
      });

      $$('[data-count]').forEach(function (el) {
        var end = +el.dataset.count, suf = el.dataset.suffix || '', o = { v: 0 };
        var countTrig = ScrollTrigger.create({
          trigger: el,
          start: 'top 92%',
          once: true,
          onEnter: function () {
            gsap.to(o, {
              v: end,
              duration: 1.8,
              ease: 'power2.out',
              onUpdate: function () { el.textContent = Math.round(o.v).toLocaleString('en-US') + suf; }
            });
          }
        });
        localTriggers.push(countTrig);
      });

      var meters = $$('#meters u i');
      meters.forEach(function (m) { m.dataset.w = m.style.getPropertyValue('--v'); });
      if ($('#meters')) {
        var meterTrig = ScrollTrigger.create({
          trigger: '#meters',
          start: 'top 90%',
          once: true,
          onEnter: function () {
            gsap.fromTo(
              meters,
              { width: '0%' },
              { width: function (i, t) { return t.dataset.w; }, duration: 1.6, ease: 'power3.out', stagger: 0.12, clearProps: 'width' }
            );
          }
        });
        localTriggers.push(meterTrig);
      }
    }

    addSafeListener(window, 'load', function () { ScrollTrigger.refresh(); });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { ScrollTrigger.refresh(); });
    }
  }

  return function cleanup() {
    cancelAnimationFrame(ghostRaf);
    activeTimers.forEach(function (t) {
      if (t.type === 'interval') clearInterval(t.id);
      else clearTimeout(t.id);
    });
    observers.forEach(function (obs) { obs.disconnect(); });
    listeners.forEach(function (l) { l.target.removeEventListener(l.event, l.fn, l.opts); });
    localTriggers.forEach(function (t) { t.kill(); });
    if (mm) mm.revert();
  };
}
