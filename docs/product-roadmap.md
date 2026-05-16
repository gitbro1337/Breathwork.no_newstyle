# Breathwork.no Product Roadmap

This captures the near-term build direction from the current static portal toward a full booking and education platform.

## Public Site

- Education layer: explain the major breathwork families through physiology, nervous system impact, safety and yogic framing.
- Calendar: curated Oslo events with modality, facilitator, venue, price, seats and booking status.
- Video library: each facilitator can publish one or two free tasters for education, trust and conversion.
- Facilitator profiles: training, lineage, contraindication standards, intro videos and upcoming events.

## Booking Flow

1. Guest discovers an event in the Breathwork.no calendar.
2. Guest pays through Breathwork.no checkout.
3. System creates a booking record and sends the host-side calendar reference.
4. Guest receives confirmation email, `.ics` calendar file and ticket page.
5. Guest receives facilitator-specific preparation content before class.
6. Guest receives integration and rebooking follow-up after class.
7. Loyalty incentive applies to repeat bookings with the same facilitator.

## Backend Requirements

- Stripe Checkout or Payment Links for first version, then Stripe Connect if facilitators need automated split payouts.
- Event store with facilitators, venues, capacity, booking inventory and external calendar references.
- Transactional email provider for confirmation, preparation, reminder, ticket and follow-up sequences.
- Admin interface for event management, video embeds, preparation copy and discount rules.
- Webhooks for payment success, refund, cancellation and calendar sync failures.

## Course Vision

Longer programs can become the premium product:

- 3-month taster course introducing major modalities safely.
- 6-month structured journey combining western physiology, nervous system education and pranayama.
- 12-month practitioner-style pathway with deeper yogic anatomy, integration circles and facilitator-led modules.

The course should not be positioned as medical treatment. It should be framed as education, practice and facilitated self-exploration with clear safety screening.
