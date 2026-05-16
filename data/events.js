/* Breathwork.no — seed data
 * Facilitators are the four real teachers anchoring the platform.
 * Most events use relative-to-now dates so the calendar always shows
 * a healthy mix of past and upcoming. The Axon Klinikken anchor uses
 * fixed dates with `tba: true` until Alex + Ida lock the calendar.
 *
 * Optional event fields:
 *   - `city`: 'Oslo' | 'Bergen' | 'Trondheim' | ... (used by the city filter)
 *   - `lever`: 'active' | 'hold' | 'soft' (overrides leverForType heuristic)
 *   - `tba`: true (uses dateLabel/timeLabel instead of formatted date/time)
 *   - `dateLabel`, `timeLabel`: human strings for TBA events
 *   - `coFacilitatorId`: shows "with X & Y" instead of "with X"
 *   - `paymentLinkUrl`: full Stripe Payment Link URL (overrides mailto booking)
 *
 * In production this file should be replaced by a fetch() to a CMS
 * endpoint (Sanity / Supabase / Airtable). The shape is stable.
 */

(function () {
  'use strict';

  const now = new Date();
  const day = 24 * 60 * 60 * 1000;

  function at(dayOffset, h = 18, m = 0, durationH = 2) {
    const start = new Date(now.getTime() + dayOffset * day);
    start.setHours(h, m, 0, 0);
    const end = new Date(start.getTime() + durationH * 60 * 60 * 1000);
    return { start: start.toISOString(), end: end.toISOString() };
  }

  window.BREATHWORK = window.BREATHWORK || {};

  window.BREATHWORK.facilitators = [
    {
      id: 'fac-alex',
      name: 'Alex',
      tag: 'Holotropic · Grof Legacy Nordic',
      bio: 'Founder of Breathwork.no. Studying Holotropic Breathwork directly with Stanislav Grof through Grof Legacy Training Nordic; certifies September 2026. Holds Holotropic sessions in Oslo and across Norway.',
      grad: 'linear-gradient(120deg,#8e6fd6,#e8ce8a)',
    },
    {
      id: 'fac-ida',
      name: 'Ida Falchenberg',
      tag: 'Holotropic · Axon Klinikken',
      bio: 'Holotropic facilitator working out of Axon Klinikken in Oslo. Co-holds workshops with Alex in the Grof tradition. Quiet, precise, deeply grounded in the long breath.',
      grad: 'linear-gradient(120deg,#7fc9be,#8e6fd6)',
    },
    {
      id: 'fac-mats',
      name: 'Mats Onsum',
      tag: 'Rewire:Alchemy · Holds',
      bio: 'Working the breath-hold and CO₂-tolerance edge with the Rewire:Alchemy protocol. Pool intensives, retention drills and structured reintegration after every group session.',
      grad: 'linear-gradient(120deg,#d4b36a,#8e6fd6)',
    },
    {
      id: 'fac-magnus',
      name: 'Magnus Jonas Støre',
      tag: 'Outbreath · Regulation',
      bio: 'Breathwork in the slower direction — long, released exhales and the surrender that follows. Trained across somatic and embodied bodywork traditions; soft hands, soft room, deep nervous-system work.',
      grad: 'linear-gradient(120deg,#7fc9be,#d4b36a)',
    },
  ];

  window.BREATHWORK.events = [
    // === Anchor: Axon Klinikken Holotropic urban retreat (TBA dates) ===
    {
      id: 'ev-axon-aug2026',
      title: 'Holotropic Urban Retreat — Axon Klinikken',
      type: 'Holotropic',
      lever: 'active',
      facilitatorId: 'fac-alex',
      coFacilitatorId: 'fac-ida',
      city: 'Oslo',
      location: 'Axon Klinikken, Oslo',
      address: '',
      featured: true,
      // placeholder ISO dates so sorting works; tba flag overrides display
      start: '2026-08-22T08:00:00.000Z',
      end: '2026-08-23T15:00:00.000Z',
      tba: true,
      dateLabel: 'Late August 2026',
      timeLabel: 'Two-day urban retreat · dates landing soon',
      price: 'kr 3 600',
      seats: 18,
      bookingUrl: 'mailto:hello@breathwork.no?subject=Interest%20%E2%80%94%20Axon%20Holotropic%20Urban%20Retreat&body=Hi%20Breathwork.no%2C%0A%0AI%27d%20like%20to%20be%20on%20the%20first%20invite%20when%20dates%20for%20the%20Axon%20Holotropic%20Urban%20Retreat%20are%20confirmed.%0A%0AName%3A%0APhone%3A%0ANumber%20of%20seats%3A%0A%0A',
      description: 'Two days of Holotropic Breathwork in the Grof tradition, held in pairs of journeyer and sitter. Urban retreat format — full days at Axon Klinikken, evenings home. Co-held by Alex (Grof Legacy Training Nordic) and Ida Falchenberg. Dates are landing soon — register interest to be on the first invite.',
    },

    // === Upcoming ===
    {
      id: 'ev-magnus-001',
      title: 'Long Exhale — Sunday Practice',
      type: 'Outbreath',
      lever: 'soft',
      facilitatorId: 'fac-magnus',
      city: 'Oslo',
      location: 'Studio Lys, Majorstuen',
      address: 'Bogstadveien 27, 0355 Oslo',
      ...at(3, 10, 0, 1.5),
      price: 'kr 220',
      seats: 14,
      description: 'A slow, exhalation-focused practice — long releases, long pauses, and the nervous system catching its breath. Bring a blanket and a willingness to soften.',
    },
    {
      id: 'ev-mats-001',
      title: 'Rewire:Alchemy — CO₂ Tolerance Intensive',
      type: 'Rewire:Alchemy',
      lever: 'hold',
      facilitatorId: 'fac-mats',
      city: 'Oslo',
      location: 'Salt Oslo',
      address: 'Langkaia 1, 0150 Oslo',
      ...at(6, 18, 30, 2.5),
      price: 'kr 690',
      seats: 24,
      description: 'A focused CO₂-tolerance and breath-retention session in the Rewire:Alchemy protocol. Structured reintegration at the close. Not for first-timers to retention work — read the safety section before booking.',
    },
    {
      id: 'ev-ida-001',
      title: 'Holotropic Intro Evening',
      type: 'Holotropic',
      lever: 'active',
      facilitatorId: 'fac-ida',
      city: 'Oslo',
      location: 'Axon Klinikken, Oslo',
      address: '',
      ...at(10, 18, 0, 2.5),
      price: 'kr 590',
      seats: 14,
      description: 'A gentler doorway into Holotropic Breathwork in the Grof tradition. Long arc of breath in pairs of journeyer and sitter, with a careful opening, a careful close, and integration time after.',
    },
    {
      id: 'ev-magnus-tro',
      title: 'Long Exhale — Trondheim Guest Evening',
      type: 'Outbreath',
      lever: 'soft',
      facilitatorId: 'fac-magnus',
      city: 'Trondheim',
      location: 'Studio Solid, Bakklandet',
      address: 'Bakke gate 12, 7014 Trondheim',
      ...at(12, 19, 0, 1.75),
      price: 'kr 290',
      seats: 16,
      description: 'A travelling slow-breath circle in Trondheim. Same long exhale, same soft room, new city. Bring a blanket.',
    },
    {
      id: 'ev-magnus-002',
      title: 'Outbreath Circle — Wednesday Evening',
      type: 'Outbreath',
      lever: 'soft',
      facilitatorId: 'fac-magnus',
      city: 'Oslo',
      location: 'Hauges Hage, St. Hanshaugen',
      address: 'Ullevålsveien 47, 0171 Oslo',
      ...at(14, 19, 0, 1.75),
      price: 'kr 290',
      seats: 12,
      description: 'A weekly slow-breath circle. Soft music, soft floor, long exhales. Suitable for first-timers and regulars alike.',
    },
    {
      id: 'ev-alex-001',
      title: 'Holotropic Group Session',
      type: 'Holotropic',
      lever: 'active',
      facilitatorId: 'fac-alex',
      city: 'Oslo',
      location: 'Kulturhuset, Oslo',
      address: 'Youngs gate 6, 0181 Oslo',
      ...at(18, 18, 0, 3),
      price: 'kr 690',
      seats: 22,
      description: 'A full Holotropic arc in a held room, in pairs of journeyer and sitter. Live soundscape and focused integration. Held by Alex in the Grof Legacy Training Nordic lineage.',
    },
    {
      id: 'ev-mats-ber',
      title: 'Rewire:Alchemy — Bergen Intensive',
      type: 'Rewire:Alchemy',
      lever: 'hold',
      facilitatorId: 'fac-mats',
      city: 'Bergen',
      location: 'Bergenske Pust, Sentrum',
      address: 'Strandgaten 23, 5013 Bergen',
      ...at(20, 18, 30, 2.5),
      price: 'kr 690',
      seats: 22,
      description: 'A travelling CO₂-tolerance intensive in Bergen. Same protocol, same reintegration. Pre-screening for first-timers to retention work.',
    },
    {
      id: 'ev-mats-002',
      title: 'Rewire:Alchemy — Pool Training',
      type: 'Rewire:Alchemy',
      lever: 'hold',
      facilitatorId: 'fac-mats',
      city: 'Oslo',
      location: 'Tøyenbadet, Oslo',
      address: 'Helgesens gate 90, 0563 Oslo',
      ...at(25, 19, 0, 2),
      price: 'kr 850',
      seats: 16,
      description: 'CO₂-tolerance training brought into the water. Strict safety frame, qualified safety presence on deck, pre-screening required. Built for breath-hold practitioners with prior dry training.',
    },

    // === Past ===
    {
      id: 'ev-past-001',
      title: 'Holotropic Spring Edition — Axon Klinikken',
      type: 'Holotropic',
      lever: 'active',
      facilitatorId: 'fac-alex',
      coFacilitatorId: 'fac-ida',
      city: 'Oslo',
      location: 'Axon Klinikken, Oslo',
      address: '',
      ...at(-21, 10, 0, 8),
      price: 'kr 1 800',
      seats: 18,
      description: 'A full day of Holotropic Breathwork co-held by Alex and Ida. Sold out.',
    },
    {
      id: 'ev-past-002',
      title: 'Rewire:Alchemy — March Intensive',
      type: 'Rewire:Alchemy',
      lever: 'hold',
      facilitatorId: 'fac-mats',
      city: 'Oslo',
      location: 'Salt Oslo',
      address: 'Langkaia 1, 0150 Oslo',
      ...at(-35, 19, 0, 2.5),
      price: 'kr 690',
      seats: 24,
      description: 'A CO₂-tolerance intensive in the Rewire:Alchemy protocol.',
    },
    {
      id: 'ev-past-003',
      title: 'Outbreath Circle — Late Winter',
      type: 'Outbreath',
      lever: 'soft',
      facilitatorId: 'fac-magnus',
      city: 'Oslo',
      location: 'Hauges Hage, St. Hanshaugen',
      address: 'Ullevålsveien 47, 0171 Oslo',
      ...at(-14, 19, 0, 1.75),
      price: 'kr 290',
      seats: 12,
      description: 'A slow-breath circle with Magnus.',
    },
  ];
})();
