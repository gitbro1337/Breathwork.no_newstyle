/* Breathwork.no — app glue */
(function () {
  'use strict';

  // Reveal-on-scroll for everything outside the portal
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });

  function observeReveals() {
    document.querySelectorAll('.site [data-reveal]:not(.is-in)').forEach((el) => io.observe(el));
  }

  // Observe once portal is gone (and also now, in case portal was skipped)
  window.addEventListener('portal:entered', observeReveals);
  observeReveals();

  // Mobile nav
  const nav = document.querySelector('.nav');
  const menu = document.getElementById('navMenu');
  if (menu && nav) {
    menu.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      menu.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('.nav__links a').forEach((a) => {
      a.addEventListener('click', () => {
        nav.classList.remove('is-open');
        menu.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Submit form (demo: mailto handoff). A real build would POST to a
  // serverless endpoint. We keep the UX tight either way.
  const form = document.getElementById('submitForm');
  const status = document.getElementById('submitStatus');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = (data.get('name') || '').toString().trim();
      const email = (data.get('email') || '').toString().trim();
      if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        status.textContent = 'please add name + email';
        status.style.color = 'var(--ember)';
        return;
      }
      const path = data.get('path') || 'unspecified';
      const cohost = data.get('cohost') || '';
      const body = [
        `Name: ${name}`,
        `Email: ${email}`,
        `Path: ${path}`,
        cohost ? `Co-holding teacher: ${cohost}` : null,
        `Modality: ${data.get('modality')}`,
        `Lineage: ${data.get('lineage')}`,
        '',
        String(data.get('bio') || ''),
      ].filter(Boolean).join('\n');
      const href = `mailto:hello@breathwork.no?subject=${encodeURIComponent('Facilitator application — ' + name)}&body=${encodeURIComponent(body)}`;
      window.location.href = href;
      status.textContent = 'opening your email…';
      status.style.color = 'var(--breath)';
      setTimeout(() => {
        form.reset();
        const panel = document.getElementById('formCohost');
        if (panel) panel.hidden = true;
        status.textContent = 'sent. we\'ll be in touch.';
      }, 800);
    });
  }

  // Host-a-session path radios — reveal the co-host panel for Grof students.
  const pathRadios = document.querySelectorAll('input[name="path"]');
  const cohostPanel = document.getElementById('formCohost');
  if (cohostPanel && pathRadios.length) {
    pathRadios.forEach((r) => {
      r.addEventListener('change', () => {
        const showCohost = r.checked && r.value === 'grof-student';
        cohostPanel.hidden = !showCohost;
      });
    });
  }

  // Sticky nav pillar highlight — whichever pillar's divider has most
  // recently crossed the upper third of the viewport gets a gold underline
  // on its nav link. Wayfinding for the long doorway page.
  const pillarIds = ['educational', 'experiential', 'existential'];
  const pillarNavLinks = pillarIds.map((id) =>
    document.querySelector('.nav__links a[href="#' + id + '"]')
  );

  function updateActivePillar() {
    const probe = window.scrollY + window.innerHeight * 0.3;
    let currentIdx = -1;
    for (let i = 0; i < pillarIds.length; i++) {
      const el = document.getElementById(pillarIds[i]);
      if (!el) continue;
      const top = el.getBoundingClientRect().top + window.scrollY;
      if (top <= probe) currentIdx = i;
    }
    pillarNavLinks.forEach((link, i) => {
      if (link) link.classList.toggle('is-current', i === currentIdx);
    });
  }

  let pillarScrollRaf = null;
  window.addEventListener('scroll', () => {
    if (pillarScrollRaf) return;
    pillarScrollRaf = requestAnimationFrame(() => {
      pillarScrollRaf = null;
      updateActivePillar();
    });
  }, { passive: true });
  window.addEventListener('resize', updateActivePillar, { passive: true });
  window.addEventListener('portal:entered', updateActivePillar);
  updateActivePillar();
})();
