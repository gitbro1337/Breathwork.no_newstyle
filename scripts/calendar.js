/* Breathwork.no — calendar & facilitators renderer */
(function () {
  'use strict';

  const data = window.BREATHWORK || {};
  const events = (data.events || []).slice();
  const facilitators = (data.facilitators || []).slice();
  const facById = Object.fromEntries(facilitators.map((f) => [f.id, f]));

  const grid = document.getElementById('eventGrid');
  const empty = document.getElementById('eventEmpty');
  const tabs = document.querySelectorAll('.cal__tab');
  const typeFilter = document.getElementById('typeFilter');
  const cityFilter = document.getElementById('cityFilter');
  const facGrid = document.getElementById('facilitatorGrid');

  // --- helpers ---------------------------------------------------------
  const ICONS = {
    calendar: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
    clock:    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
    pin:      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    seats:    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  };

  const LEVERS = {
    active: {
      key: 'active',
      label: 'Activation',
      name: 'Active breathing',
      desc: 'Faster or fuller breathing that can lower CO2 and open a more charged state.',
    },
    hold: {
      key: 'hold',
      label: 'Retention',
      name: 'Breath holds',
      desc: 'Retention and edge work where CO2, oxygen and the impulse to breathe become the teacher.',
    },
    soft: {
      key: 'soft',
      label: 'Regulation',
      name: 'Regulation breathing',
      desc: 'Slower, lower-effort breathing used for steadiness, vagal tone and nervous-system settling.',
    },
  };

  function leverForType(type) {
    const normalized = String(type || '').toLowerCase();
    if (normalized.includes('outbreath') || normalized.includes('regulation') || normalized.includes('pranayama')) return LEVERS.soft;
    if (normalized.includes('rewire') || normalized.includes('hold') || normalized.includes('wim hof')) return LEVERS.hold;
    return LEVERS.active;
  }

  function leverFor(evt) {
    if (evt && evt.lever && LEVERS[evt.lever]) return LEVERS[evt.lever];
    return leverForType(evt && evt.type);
  }

  function classify(evt, now = new Date()) {
    const start = new Date(evt.start);
    const end = new Date(evt.end);
    if (end < now) return 'past';
    if (start <= now && now <= end) return 'ongoing';
    return 'upcoming';
  }

  function isToday(evt, now = new Date()) {
    const startOfToday = new Date(now);
    startOfToday.setHours(0, 0, 0, 0);
    const startOfTomorrow = new Date(startOfToday);
    startOfTomorrow.setDate(startOfTomorrow.getDate() + 1);
    const start = new Date(evt.start);
    const end = new Date(evt.end);
    return start < startOfTomorrow && end >= startOfToday;
  }

  function displayStatus(evt, now = new Date()) {
    const status = classify(evt, now);
    if (status !== 'past' && isToday(evt, now)) return 'today';
    return status;
  }

  function initials(name) {
    return name.split(/\s+/).slice(0, 2).map((s) => s[0]).join('').toUpperCase();
  }

  const dateFmt = new Intl.DateTimeFormat('en-GB', {
    weekday: 'short', day: 'numeric', month: 'short',
  });
  const timeFmt = new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit', minute: '2-digit', hour12: false,
  });
  const longDateFmt = new Intl.DateTimeFormat('en-GB', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  });

  function formatDate(iso) { return dateFmt.format(new Date(iso)); }
  function formatTime(iso) { return timeFmt.format(new Date(iso)); }
  function formatRange(a, b) {
    return `${formatTime(a)}–${formatTime(b)}`;
  }

  // --- populate type filter --------------------------------------------
  const types = Array.from(new Set(events.map((e) => e.type))).sort();
  for (const t of types) {
    const opt = document.createElement('option');
    opt.value = t; opt.textContent = t;
    typeFilter.appendChild(opt);
  }

  // --- populate city filter --------------------------------------------
  const cities = Array.from(new Set(events.map((e) => e.city || 'Oslo'))).sort();
  if (cityFilter) {
    for (const c of cities) {
      const opt = document.createElement('option');
      opt.value = c; opt.textContent = c;
      cityFilter.appendChild(opt);
    }
  }

  // --- render events ----------------------------------------------------
  let activeStatus = 'upcoming';
  let activeType = 'all';
  let activeCity = 'all';

  function sortEvents(list) {
    return list.slice().sort((a, b) => {
      const sa = new Date(a.start).getTime();
      const sb = new Date(b.start).getTime();
      // upcoming & ongoing ascending, past descending
      if (activeStatus === 'past') return sb - sa;
      // TBA events bubble to the top within upcoming — they're the anchors
      if (a.tba && !b.tba) return -1;
      if (!a.tba && b.tba) return 1;
      return sa - sb;
    });
  }

  function render() {
    const now = new Date();
    const list = sortEvents(events.filter((e) => {
      const status = classify(e, now);
      const statusMatch =
        activeStatus === 'all' ? true :
        activeStatus === 'today' ? isToday(e, now) :
        activeStatus === 'upcoming' ? status === 'upcoming' || (status === 'ongoing' && isToday(e, now)) :
        status === activeStatus;
      const typeMatch = activeType === 'all' ? true : e.type === activeType;
      const eventCity = e.city || 'Oslo';
      const cityMatch = activeCity === 'all' ? true : eventCity === activeCity;
      return statusMatch && typeMatch && cityMatch;
    }));

    grid.innerHTML = '';
    if (list.length === 0) {
      empty.hidden = false;
      return;
    }
    empty.hidden = true;

    for (const e of list) {
      const label = displayStatus(e, now);
      const fac = facById[e.facilitatorId] || { name: 'TBA' };
      const coFac = e.coFacilitatorId ? facById[e.coFacilitatorId] : null;
      const facLabel = coFac ? `${fac.name} & ${coFac.name}` : fac.name;
      const lever = leverFor(e);
      const dateText = e.tba ? (e.dateLabel || 'Dates TBA') : formatDate(e.start);
      const timeText = e.tba ? (e.timeLabel || '') : formatRange(e.start, e.end);
      const card = document.createElement('button');
      card.className = 'event' + (e.featured ? ' event--featured' : '');
      card.setAttribute('data-status', label);
      card.setAttribute('data-lever', lever.key);
      card.setAttribute('type', 'button');
      card.dataset.id = e.id;
      const statusText = e.featured ? 'Anchor event' : label;
      card.innerHTML = `
        <span class="event__price">${e.price}</span>
        <span class="event__status">${statusText}</span>
        <h4 class="event__title">${escapeHTML(e.title)}</h4>
        <div class="event__meta">
          <span>${ICONS.calendar}${escapeHTML(dateText)}</span>
          ${timeText ? `<span>${ICONS.clock}${escapeHTML(timeText)}</span>` : ''}
          <span>${ICONS.pin}${escapeHTML(e.location)}</span>
        </div>
        <span class="event__chips">
          <span class="event__lever" data-lever="${lever.key}">${escapeHTML(lever.label)}</span>
          <span class="event__type">${escapeHTML(e.type)}</span>
        </span>
        <span class="event__fac">with ${escapeHTML(facLabel)}</span>
      `;
      card.addEventListener('click', () => openModal(e.id));
      grid.appendChild(card);
    }
  }

  function escapeHTML(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  // --- tabs / filter ---------------------------------------------------
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => { t.classList.remove('is-active'); t.setAttribute('aria-selected', 'false'); });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      activeStatus = tab.dataset.filter;
      render();
    });
  });
  typeFilter.addEventListener('change', () => {
    activeType = typeFilter.value;
    render();
  });
  if (cityFilter) {
    cityFilter.addEventListener('change', () => {
      activeCity = cityFilter.value;
      render();
    });
  }

  // --- facilitators ----------------------------------------------------
  function renderFacilitators() {
    facGrid.innerHTML = '';
    for (const f of facilitators) {
      const card = document.createElement('article');
      card.className = 'fac';
      card.innerHTML = `
        <div class="fac__avatar" style="--grad:${f.grad}">${initials(f.name)}</div>
        <h4 class="fac__name">${escapeHTML(f.name)}</h4>
        <span class="fac__tag">${escapeHTML(f.tag)}</span>
        <p class="fac__bio">${escapeHTML(f.bio)}</p>
      `;
      facGrid.appendChild(card);
    }
  }

  // --- modal -----------------------------------------------------------
  const modal = document.getElementById('modal');
  const modalBody = document.getElementById('modalBody');

  function openModal(id) {
    const e = events.find((x) => x.id === id);
    if (!e) return;
    const fac = facById[e.facilitatorId] || { name: 'TBA', bio: '', tag: '' };
    const coFac = e.coFacilitatorId ? facById[e.coFacilitatorId] : null;
    const status = classify(e);
    const label = displayStatus(e);
    const lever = leverFor(e);
    // Stripe Payment Link preferred when present; falls back to mailto bookingUrl.
    const bookingHref = e.paymentLinkUrl || e.bookingUrl || `mailto:hello@breathwork.no?subject=${encodeURIComponent('Booking — ' + e.title)}&body=${encodeURIComponent(`Hi Breathwork.no,\n\nI would like to book ${e.title}.\n\nName:\nPhone:\nNumber of seats:\n\n`)}`;
    const dateText = e.tba ? (e.dateLabel || 'Dates TBA') : longDateFmt.format(new Date(e.start));
    const timeText = e.tba ? (e.timeLabel || 'Time TBA') : formatRange(e.start, e.end);
    const modalStatus = e.featured ? 'Anchor event' : label;
    const modalStatusColor = e.featured ? 'var(--gold-soft)' : 'var(--breath)';
    modalBody.innerHTML = `
      <span class="event__status" data-status="${label}" style="color:${modalStatusColor}">${modalStatus}</span>
      <h3 id="modalTitle">${escapeHTML(e.title)}</h3>
      <span class="event__chips">
        <span class="event__lever" data-lever="${lever.key}">${escapeHTML(lever.label)}</span>
        <span class="event__type">${escapeHTML(e.type)}</span>
      </span>
      <div class="modal__meta">
        <div><strong>Date</strong>${escapeHTML(dateText)}</div>
        <div><strong>Time</strong>${escapeHTML(timeText)}</div>
        <div><strong>Location</strong>${escapeHTML(e.location)}<br><span style="color:var(--ink-dim);font-size:12px">${escapeHTML(e.address || '')}</span></div>
        <div><strong>Price / Seats</strong>${e.price} · ${e.seats} seats</div>
      </div>
      <div class="modal__lever" data-lever="${lever.key}">
        <strong>Three Levers · ${escapeHTML(lever.name)}</strong>
        <span>${escapeHTML(lever.desc)}</span>
      </div>
      <p class="modal__desc">${escapeHTML(e.description)}</p>
      <div class="modal__fac">
        <div class="fac__avatar" style="--grad:${fac.grad || 'linear-gradient(120deg,#8e6fd6,#7fc9be)'}">${initials(fac.name)}</div>
        <div>
          <h4>${escapeHTML(fac.name)}${coFac ? ' &amp; ' + escapeHTML(coFac.name) : ''}</h4>
          <p>${escapeHTML(fac.tag || '')}${fac.bio ? ' · ' + escapeHTML(fac.bio) : ''}</p>
        </div>
      </div>
      <div class="modal__cta">
        ${status !== 'past'
          ? `<a class="btn btn--primary" href="${escapeHTML(bookingHref)}">${e.tba ? 'Register interest' : 'Book via Breathwork.no'}</a>`
          : '<span style="color:var(--ink-dim);font-size:12px;letter-spacing:.2em;text-transform:uppercase">this session has passed</span>'
        }
        ${e.tba ? '' : `<a class="btn btn--ghost" href="${icsHref(e, fac)}" download="${e.id}.ics">Add to calendar</a>`}
      </div>
    `;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  modal.addEventListener('click', (e) => {
    if (e.target instanceof Element && e.target.hasAttribute('data-close')) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
  });

  // Download .ics for calendar integration
  function icsHref(e, fac) {
    const toICS = (d) => new Date(d).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Breathwork.no//EN',
      'BEGIN:VEVENT',
      `UID:${e.id}@breathwork.no`,
      `DTSTAMP:${toICS(new Date().toISOString())}`,
      `DTSTART:${toICS(e.start)}`,
      `DTEND:${toICS(e.end)}`,
      `SUMMARY:${e.title}`,
      `LOCATION:${e.location}${e.address ? ', ' + e.address : ''}`,
      `DESCRIPTION:${(e.description || '').replace(/\n/g, '\\n')} — with ${fac.name}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');
    return 'data:text/calendar;charset=utf-8,' + encodeURIComponent(ics);
  }

  // --- init ------------------------------------------------------------
  render();
  renderFacilitators();
})();
