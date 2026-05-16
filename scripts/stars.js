/* Ambient starfield. Subtle, slow, never distracting. */
(function () {
  'use strict';
  const canvas = document.getElementById('stars');
  if (!canvas) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const ctx = canvas.getContext('2d', { alpha: true });
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let w = 0, h = 0;
  let stars = [];

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth = window.innerWidth;
    h = canvas.clientHeight = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seed();
  }

  function seed() {
    const count = Math.min(160, Math.floor((w * h) / 14000));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.2 + 0.2,
      a: Math.random() * 0.6 + 0.2,
      t: Math.random() * Math.PI * 2,
      s: Math.random() * 0.01 + 0.003,     // twinkle speed
      vy: (Math.random() * 0.06 + 0.01),   // slow drift
      hue: Math.random() > 0.45 ? 'warm' : 'cool',  // gold-dominant night
      // ~12% of stars carry an occasional brighter pulse on top of the continuous twinkle
      isFlasher: Math.random() < 0.12,
      flash: 0,
      flashCooldown: Math.random() * 900 + 300,
    }));
  }

  function frame() {
    ctx.clearRect(0, 0, w, h);
    for (const s of stars) {
      s.t += s.s;
      s.y += s.vy;
      if (s.y > h + 4) { s.y = -4; s.x = Math.random() * w; }

      // Occasional brighter pulse on flasher stars — fires every 600..2000 frames (~10..33s)
      if (s.isFlasher) {
        s.flashCooldown -= 1;
        if (s.flashCooldown <= 0) {
          s.flash = 1;
          s.flashCooldown = Math.random() * 1400 + 600;
        }
        if (s.flash > 0) s.flash *= 0.95;
      }

      const twinkle = (Math.sin(s.t) + 1) * 0.5;  // 0..1
      const baseAlpha = s.a * (0.35 + twinkle * 0.65);
      const alpha = Math.min(1, baseAlpha + s.flash * 0.45);
      const radius = s.r * (1 + s.flash * 0.8);

      ctx.beginPath();
      ctx.arc(s.x, s.y, radius, 0, Math.PI * 2);
      const color = s.hue === 'warm'
        ? `rgba(212,179,106,${alpha.toFixed(3)})`   // leaf gold
        : `rgba(240,230,207,${alpha.toFixed(3)})`;  // papyrus white
      ctx.fillStyle = color;
      ctx.shadowBlur = radius * 4 * (1 + s.flash);
      ctx.shadowColor = color;
      ctx.fill();
    }
    ctx.shadowBlur = 0;
    requestAnimationFrame(frame);
  }

  window.addEventListener('resize', resize, { passive: true });
  resize();
  frame();
})();
