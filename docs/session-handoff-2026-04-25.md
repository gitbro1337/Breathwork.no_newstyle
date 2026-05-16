# Session Handoff — 2026-04-25

## Current Direction

Breathwork.no is evolving from a static Oslo breathwork calendar into a coherent education, booking and facilitator platform.

Core product pillars:

- Education around breathwork physiology and nervous-system effects.
- Curated Oslo calendar for sessions and workshops.
- Facilitator video tasters and preparation content.
- Centralized Breathwork.no booking, payment, ticket and follow-up flow.
- Long-term 3, 6 and 12 month course offerings combining western physiology, nervous-system education and pranayama/yogic anatomy.

## Changes Made

- Added Science section with the three levers: Activation, Retention and Regulation.
- Added Booking Journey section describing checkout, ticket, preparation and follow-up.
- Added Videos section with placeholder facilitator tasters.
- Added product roadmap in `docs/product-roadmap.md`.
- Changed calendar `Ongoing` tab to `Today`; `Upcoming` remains default and includes today events.
- Added workshop lever tags: `Activation`, `Retention`, `Regulation`.
- Re-enabled portal skip button at bottom center.
- Refined hero secondary button styling to match the logo palette.
- Softened gold palette and removed green/cyan from the hero heading emphasis.
- Hero heading now accents only `path` in muted gold.
- Calendar heading is now `Sessions & Workshops in Oslo` with a styled ampersand.

## Design Notes

- The logo orb palette is preferred: plasma, abyss, muted gold.
- Green/cyan accents should be used carefully; they felt off-putting in hero/button contexts.
- Muted gold is acceptable when soft and restrained.
- Avoid gimmicky typographic accents like oversized individual letters.

## Technical Notes

- This remains a zero-build static site: HTML, CSS and vanilla JS.
- Calendar rendering lives in `scripts/calendar.js`.
- Event data lives in `data/events.js`.
- Main styling lives in `styles/main.css`.
- `node --check scripts/calendar.js`, `scripts/portal.js` and `scripts/app.js` passed during the session.

## Next Good Steps

- Review the page visually in browser, especially mobile spacing.
- Decide whether the three lever mapping should be stored directly in event data instead of inferred from modality.
- Replace `mailto:` booking with a real checkout plan: Stripe Checkout first, Stripe Connect later if facilitator payouts need automation.
- Add real facilitator video embeds once assets exist.
- Expand Science section into deeper article pages with citations and safety framing.
