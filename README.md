# Breathwork.no — Solar Barque

The portal for breathwork in Oslo — a curated calendar of sessions and
workshops, a home for facilitators, and an invitation to everyone else.

> _"The breath is the shortest path between a body and a soul."_

**This is the parallel "new style" repo.** It is a re-skin of the original
cosmic build (which lives, untouched, at `../BREATHWORK.NO`): the same product,
structure and zero-build tech, dressed as **Solar Barque** — the cosmos overhead
warmed by an ancient Egyptian desert horizon. The full design brief is in
[`claude-design-context.md`](./claude-design-context.md).

---

## What this is

A zero-build static site (HTML / CSS / vanilla JS).
No toolchain, no framework, no CMS — yet. That's intentional:

- loads in one paint,
- deploys anywhere in under a minute,
- any future engineer can read the whole thing in a coffee,
- can be upgraded to Next.js / Astro / a CMS without throwing anything away.

## Structure

```
BREATHWORK.NO/
├── index.html             # portal + main site
├── styles/main.css        # the whole design system
├── scripts/
│   ├── stars.js           # ambient starfield
│   ├── portal.js          # the breath gate (in → hold → out × 3)
│   ├── calendar.js        # event & facilitator rendering + modal + .ics export
│   └── app.js             # nav, form, reveal-on-scroll
├── data/events.js         # seed data (swap for a CMS later)
├── docs/
│   └── product-roadmap.md # booking, email, video and course roadmap
├── vercel.json            # zero-config Vercel deploy
├── netlify.toml           # zero-config Netlify deploy
├── robots.txt
└── sitemap.xml
```

## Run locally

No build step. Any static server will do:

```bash
# Python (preinstalled on most machines)
python3 -m http.server 5173
# open http://localhost:5173
```

Or just double-click `index.html`.

## Deploy

### Vercel (recommended)

```bash
npm i -g vercel          # first time only
vercel                   # follow prompts — "y" all the way
vercel --prod            # ship to production
```

Point your `breathwork.no` DNS at the provided Vercel domain and done.

### Netlify

```bash
npm i -g netlify-cli
netlify deploy           # preview
netlify deploy --prod    # production
```

### Cloudflare Pages / GitHub Pages / any static host

Just upload the folder. There is nothing to build.

## Editing the calendar

Open `data/events.js`. Each event looks like this:

```js
{
  id: 'ev-001',
  title: 'Fjord Breath — Sunrise Circle',
  type: 'Wim Hof Method',        // shown as a tag, and filterable
  facilitatorId: 'fac-ivar',     // must match an id in the facilitators list
  location: 'Sørenga Sjøbad',
  address: 'Sørengkaia 69, 0194 Oslo',
  ...at(2, 19, 0, 2.5),          // helper: (dayOffsetFromNow, hour, min, durationHours)
  price: 'kr 290',
  seats: 12,
  description: '…',
}
```

Status (`past` / `ongoing` / `upcoming`) is computed automatically from
`start` and `end`. You never set it by hand.

## Upgrading to a CMS (when it's time)

Replace the single assignment to `window.BREATHWORK.events` with a `fetch()`.
The rest of the frontend doesn't change.

- **Sanity.io** — best if Alex or the team wants to edit copy + images visually.
- **Supabase** — best if we want facilitators to self-serve a dashboard.
- **Airtable** — fastest to get the ops team editing events by Friday.

## Design notes — Solar Barque

- Palette: aubergine-indigo night → lapis → leaf gold → faience → carnelian,
  with a warm desert-horizon glow pooling at the bottom of the viewport and a
  faint papyrus tooth over everything. Faded-fresco pigment, not candy pastel.
- The breath gate is a **sun-disc** (Aten): dawn-faience inhale → gold-zenith
  hold → carnelian-sunset exhale, ringed by a gold→carnelian arc.
- Restrained gilded geometry: gold keyline dividers, gilded eyebrow ticks,
  carved-stone radii. No hieroglyph/lotus iconography by design.
- Type: Fraunces (display) + Inter (UI) — unchanged from the original.
- Motion honors `prefers-reduced-motion`: starfield, portal and the slow solar
  corona freeze; the site stays fully usable.
- Accessibility: faience focus rings (distinct from the gold accent), focusable
  keyboard-closable modal, aria-live regions, semantic headings.

## What's next

- [ ] CMS wiring (Sanity or Supabase)
- [ ] Facilitator logins & self-serve event creation
- [ ] Stripe checkout for reservations (replace `mailto:` with a real booking flow)
- [ ] Norwegian / English language toggle
- [ ] Individual facilitator pages (`/facilitators/astrid-vik`)
- [ ] Editorial layer: essays on breath, physics, and consciousness
