# Breathwork.no — Solar Barque — Design Context

A briefing for Claude Design (or any design tool / AI agent) importing this repo.
Read this before generating new screens, components, or visual variants so the
output stays in-brand.

> **This is the parallel "new style" repo.** The original cosmic build lives at
> `../BREATHWORK.NO` and is untouched. Same product, same structure, same
> zero-build tech — a different skin. Do not merge the two; evolve this one on
> its own terms.

---

## 0. What "Solar Barque" is

The original site is a planetarium at night — cold celestial blue, plasma
violet, breath cyan. **Solar Barque keeps the cosmos but warms it with ancient
Egypt.** The mental image: the night sky (Nut, the star-covered sky goddess)
arched over the desert horizon at the hour Ra's solar barque descends. Cosmos
overhead; ancient, gilded warmth pooling low.

Pastel here means **faded-fresco pigment** — chalky lapis, faience, carnelian,
malachite, leaf gold — *not* candy pastel. Ornament is **restrained gilded
geometry**, never hieroglyph clip-art or lotus icons. The bar is still
high-end perfume / meditation studio, not themed restaurant.

---

## 1. What this product is

A portal for breathwork in Oslo — a curated calendar of sessions and workshops,
a home for facilitators, and an invitation to everyone else. The user enters
through a literal **breath gate**: a single in/hold/out cycle on a **sun-disc**
(the orb), before the main site reveals.

---

## 2. Brand mood

- Celestial **and** ancient. Cinematic, contemplative, gilded.
- Night above, desert-horizon warmth below — the page literally glows warmer
  toward the bottom of the viewport.
- Norwegian restraint still rules: spacious, type-led, generous whitespace.
- Always night — but a *warm* aubergine-indigo night, lit by gold not neon.

**Tone words:** breath, gravity, threshold, horizon, gilding, stillness, integration.
**Avoid:** "wellness journey", emoji decoration, exclamation marks, hieroglyph
clip-art, lotus/eye icons, candy pastels, drop shadows on text, stock meditation
photography, double/single hyphen dashes ("-" / "--").

---

## 3. Color palette (source of truth: `styles/main.css` `:root`)

| Token            | Hex       | Role                                                    |
|------------------|-----------|---------------------------------------------------------|
| `--abyss`        | `#0c1330` | Page base — aubergine-indigo night                      |
| `--abyss-2`      | `#141a3a` | Mid sky                                                 |
| `--deep`         | `#241f3a` | Lower sky, warming toward the horizon                   |
| `--celestial`    | `#283a6b` | Structural lapis                                        |
| `--dusk`         | `#38427e` | Hover / elevated lapis                                  |
| `--horizon`      | `#c9785a` | Carnelian horizon band                                  |
| `--horizon-soft` | `#d99a5a` | Ochre / sandstone glow                                  |
| `--sand`         | `#8a6b3f` | Deep warm structural (carved stone)                     |
| `--mist`         | `#c9bca0` | Body copy on dark — papyrus-dim                         |
| `--paper`        | `#f4ead0` | Warm papyrus (rare, inverted moments)                   |
| `--ink`          | `#f0e6cf` | Primary text — papyrus white                            |
| `--ink-dim`      | `#a99c7e` | Secondary / labels / eyebrow text                       |
| `--gold`         | `#d4b36a` | Leaf gold — numerals, prices, ampersands, eyebrow ticks |
| `--gold-soft`    | `#e8ce8a` | Light leaf gold — gradients, active states              |
| `--plasma`       | `#8e6fd6` | Amethyst — portal, brand mark, "active" (cosmic anchor) |
| `--breath`       | `#7fc9be` | Faience turquoise — calm states, focus rings            |
| `--ember`        | `#c9785a` | Carnelian — warm warning / "ongoing" / safety           |

**Signature gradients & lights:**
- *Sky:* body is a vertical `--abyss → --abyss-2 → --deep → #2c2338`, with an
  amethyst wash high-left and a faint faience wash upper-right.
- *Ra's barque:* a fixed, screen-blended ochre/carnelian glow on the bottom
  ~62vh of the viewport (`body::after`) — warm light always low on screen.
- *Papyrus tooth:* a fixed, soft-light fibre texture over everything
  (`body::before`), behind all content.
- *Portal wordmark:* `linear-gradient(120deg, amethyst → ink → gold-soft)`.
- *Primary CTA:* `linear-gradient(120deg, ink → gold-soft)`, text is `--abyss`
  (reads as ink on gold leaf).

**Lever semantics** (session intensity, recurs across cards/modals):
- `active` → carnelian + amethyst (intense — Wim Hof, holotropic)
- `hold`   → leaf gold (steady — coherent breathing, retention)
- `soft`   → faience (gentle — somatic, restorative)

---

## 4. Typography

Unchanged from the original — it already carries an ancient, literary weight.

- **Display:** Fraunces — titles, italic emphasis, ampersands, prices, citations.
- **UI / body:** Inter — 14–17px body, slight negative tracking on display sizes.
- All-caps + wide tracking (`.2em`–`.35em`) on micro-labels, eyebrows, pills.
- **Eyebrows are gilded:** every `.eyebrow` carries a short leaf-gold tick
  rule before the text; the portal eyebrow is flanked by gold ticks both sides.

---

## 5. Layout & shape

- Max content width `1180px`; page padding `clamp(20px, 4vw, 48px)`.
- **Carved-stone radii** (flatter than the cosmic original):
  `--r-sm: 6`, `--r-md: 10`, `--r-lg: 16`, `--r-xl: 24`.
- **Geometry rule:** structural surfaces are squared a touch — buttons, tabs
  and the skip pill are `8–12px`. **Jewelry stays round:** the sun-disc orb,
  brand mark, avatars, status dots, numeral discs, and micro-chips
  (signal/lever/type/status pills) keep their pill/circle — they read as
  beads, cartouches, and suns.
- Borders: 1px white at `.06–.18` alpha (starlight/limestone), never hard #fff.

---

## 6. Motion

- Durations `0.3s`–`1.4s`, easings `cubic-bezier(.2,.7,.1,1)` / `(.16,1,.3,1)`.
- Signature loops: `breathe`, `drift` (aurora), `orbIdle`, and new
  `sunturn` — a 120s, near-imperceptible rotation of the orb's solar corona.
- **Reduced motion is first-class:** `@media (prefers-reduced-motion: reduce)`
  collapses all animation/transition to `.001ms`; the corona simply freezes as
  static rays and the papyrus texture dims slightly. Any new design must
  degrade this gracefully.

---

## 7. Accessibility (non-negotiable)

- Focus rings stay **faience** (`--breath`) with `0 0 0 2px rgba(127,201,190,.35)`
  — kept deliberately distinct from the gold brand accent.
- Modal keyboard-closable, focus-trapping, restores focus on close.
- `aria-live` on the breath portal phase announcements.
- One `h1` per page; ordered `h2`–`h4`.
- Body text on `--abyss` clears WCAG AA. `--ink-dim` is non-essential labels only.

---

## 8. Signature components (what changed vs. the original)

- **Sun-disc orb (Aten)** — the breath gate. Radiant warm-white core, leaf-gold
  body, deep rim; a faint masked **solar corona** of rays around it; the
  progress + integration arcs run a gold→carnelian ring (`#ringGrad` in
  `index.html`). Breath phases read as a day: **in = faience dawn**,
  **hold = gold zenith** (brightest), **out = carnelian sunset** sinking into
  an amethyst sky.
- **Gilded keyline dividers** — pillar dividers are a leaf-gold rule struck
  from a small sun-dot (replaces the plain fading line).
- **Backdrop** — twilight sky gradient + fixed Ra's-barque horizon glow +
  fixed papyrus tooth. The starfield (`scripts/stars.js`) is now
  gold-dominant: ~55% leaf-gold stars, ~45% papyrus-white.
- Everything else (nav, hero, about, pillars, science, calendar, event card,
  booking, videos, facilitators, submit, contact, modal, footer, the
  long-form `science.html`) keeps its structure — only palette, glow,
  radius and the gilded eyebrow tick change.

---

## 9. What this site does NOT have yet

- No CMS — content in `data/events.js`.
- No auth, no facilitator dashboard, no real booking (`mailto:` placeholder).
- No bilingual layer, no individual facilitator pages, no editorial layer.
- No literal Egyptian iconography (eye/scarab/winged-disc) — deliberately.
  The "ancient" reads through palette, light, gild and geometry only.

---

## 10. Tech surface

- Zero-build static site: HTML + CSS + vanilla JS. No framework, no bundler.
- Deploys: Vercel (`vercel.json`) and Netlify (`netlify.toml`), zero-config.
- New components should be drop-in HTML/CSS, token-driven off `:root`.

---

## 11. North star

> _"The breath is the shortest path between a body and a soul."_

The original asks: *does this feel like the next breath, or does it break the
spell?* Solar Barque adds one more: **does the cosmos still feel ancient — gold,
not neon — and is the warmth coming from the horizon, not the screen?**
