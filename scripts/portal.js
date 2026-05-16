/* Breathwork.no — The Portal
 * A slow, nervous-system-friendly breath that gates entry to the site.
 * Phases:  in (6s) → hold (10s) → out (6s) × 1 cycle — box-ish, with a long hold.
 * First tap begins.
 */
(function () {
  'use strict';

  const portal   = document.getElementById('portal');
  const site     = document.getElementById('site');
  const orbWrap  = document.querySelector('.orb');
  const orbBtn   = document.getElementById('orbBtn');
  const orbLabel = document.getElementById('orbLabel');
  const orbHint  = document.getElementById('orbHint');
  const orbCycle = document.getElementById('orbCycle');
  const ring     = document.querySelector('.orb__progress');
  const skipBtn  = document.getElementById('skipBtn');

  const CIRC = 2 * Math.PI * 92;          // matches SVG r=92
  const TOTAL_CYCLES = 1;
  const EASE = 'cubic-bezier(.37,0,.25,1)';

  const PHASES = [
    { key: 'in',   label: 'Breathe in',  hint: 'through the nose',   ms: 6000  },
    { key: 'hold', label: 'Hold',        hint: 'softly, at the top', ms: 10000 },
    { key: 'out',  label: 'Breathe out', hint: 'through the mouth',  ms: 6000  },
  ];

  let state = {
    running: false,
    cycle: 0,
    phaseIdx: -1,
    timer: null,
  };

  function setRing(progress /* 0..1 */, durationMs) {
    ring.style.transition = `stroke-dashoffset ${durationMs}ms linear`;
    ring.style.strokeDashoffset = String(CIRC * (1 - progress));
  }

  function resetRing() {
    ring.style.transition = 'none';
    ring.style.strokeDashoffset = String(CIRC);
    // force reflow so next transition actually runs
    // eslint-disable-next-line no-unused-expressions
    ring.getBoundingClientRect();
  }

  function setPhase(idx) {
    state.phaseIdx = idx;
    const phase = PHASES[idx];
    orbLabel.textContent = phase.label;
    orbHint.textContent = phase.hint;
    // Sync the button's scale/glow transition to the full phase duration so the
    // orb expands and contracts *with* the breath — no snap, no hurry.
    orbBtn.style.transition =
      `transform ${phase.ms}ms ${EASE}, ` +
      `box-shadow ${phase.ms}ms ${EASE}, ` +
      `background ${phase.ms}ms ${EASE}`;
    orbWrap.classList.remove('is-in', 'is-hold', 'is-out');
    orbWrap.classList.add('is-' + phase.key);
    resetRing();
    // fill ring over phase duration
    requestAnimationFrame(() => setRing(1, phase.ms));
    state.timer = setTimeout(nextPhase, phase.ms);
  }

  function nextPhase() {
    const next = state.phaseIdx + 1;
    if (next >= PHASES.length) {
      state.cycle += 1;
      if (state.cycle >= TOTAL_CYCLES) {
        finish();
        return;
      }
      orbCycle.textContent = TOTAL_CYCLES === 1
        ? 'one breath'
        : `cycle ${state.cycle} / ${TOTAL_CYCLES}`;
      setPhase(0);
    } else {
      setPhase(next);
    }
  }

  function start() {
    if (state.running) return;
    state.running = true;
    state.cycle = 0;
    orbCycle.textContent = TOTAL_CYCLES === 1
      ? 'one breath'
      : `cycle 0 / ${TOTAL_CYCLES}`;
    setPhase(0);
  }

  function finish() {
    clearTimeout(state.timer);
    state.running = false;
    orbWrap.classList.remove('is-in', 'is-hold', 'is-out');
    orbWrap.classList.add('is-complete');
    orbBtn.style.transition = '';

    // Slow integrative arcs — travel up from the bottom center along both
    // sides, meeting at the top where "Enter" is waiting. Long and gentle
    // on purpose: this is the breath landing.
    const HALF = Math.PI * 92;   // half circumference
    const FINISH_MS = 5500;
    const arcs = orbWrap.querySelectorAll('.orb__finish-arc');
    arcs.forEach((el) => {
      el.style.transition = 'none';
      el.style.strokeDashoffset = String(HALF);
      // force reflow so the next transition actually runs
      // eslint-disable-next-line no-unused-expressions
      el.getBoundingClientRect();
    });
    requestAnimationFrame(() => {
      arcs.forEach((el) => {
        el.style.transition =
          `stroke-dashoffset ${FINISH_MS}ms ${EASE}, opacity 900ms ease`;
        el.style.strokeDashoffset = '0';
      });
    });

    orbLabel.textContent = 'Enter';
    orbHint.textContent = 'tap to continue';
    orbCycle.textContent = '';
    orbBtn.addEventListener('click', enterSite, { once: true });
  }

  function enterSite() {
    clearTimeout(state.timer);
    portal.classList.add('is-leaving');
    setTimeout(() => {
      portal.remove();
      site.hidden = false;
      site.setAttribute('aria-hidden', 'false');
      // reveal first viewport content
      revealVisible();
      window.dispatchEvent(new Event('portal:entered'));
    }, 900);
  }

  orbBtn.addEventListener('click', () => {
    if (!state.running && state.cycle === 0 && state.phaseIdx === -1) {
      start();
    } else if (!state.running && state.cycle >= TOTAL_CYCLES) {
      enterSite();
    }
  });

  // Skip is shelved — only wire it up if it's been re-enabled in the markup.
  if (skipBtn && skipBtn.dataset.enabled !== 'false') {
    skipBtn.addEventListener('click', enterSite);
  }

  // If user prefers reduced motion, skip the orb flow entirely (still show the portal text briefly).
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    orbLabel.textContent = 'Enter';
    orbHint.textContent = 'tap to continue';
  }

  // reveal helper shared with the rest of the app
  function revealVisible() {
    const els = document.querySelectorAll('[data-reveal]:not(.is-in)');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.05 });
    els.forEach((el) => io.observe(el));
  }

  // reveal the portal's own text on load
  window.addEventListener('load', () => {
    document.querySelectorAll('.portal [data-reveal]').forEach((el, i) => {
      setTimeout(() => el.classList.add('is-in'), 120 + i * 160);
    });
  });
})();
