# Core domain logic

This document highlights **KikFix-specific** product rules (not framework boilerplate). Implementation lives primarily under `src/domain`.

## Booking wizard

Seven ordered steps (`BOOKING_STEPS` in `src/domain/booking/steps.ts`):

| Step | ID | Purpose |
|------|-----|---------|
| 1 | `category` | Choose top-level home-service category |
| 2 | `subcategory` | Narrow the trade |
| 3 | `service` | Pick the concrete service offering |
| 4 | `job_details` | Describe scope / job size |
| 5 | `location_timing` | Address + schedule + urgency |
| 6 | `fixer_selection` | Browse/sort available Fixers |
| 7 | `confirmation` | Instructions, contact preference, payment method, submit |

`StepRenderer` maps step numbers to UI; the domain module is the source of truth for labels and progression helpers (`isValidBookingStep`, `getBookingStepMeta`).

## Job status presentation

`formatStatus` (`src/utils/format_status.ts`) normalizes API snake_case statuses (`in_progress` → `In Progress`) for customer-facing UI.

## Ratings

`average_rating` (`src/utils/ratingFormula.ts`) aggregates `booking_rating.rating` values from completed bookings, ignoring nulls, rounded to one decimal.

## Payments (client-side validation)

`src/utils/cardsFormat.ts` owns KikFix card UX rules:

- Expiry formatting `MM/YY`
- Luhn checksum
- Brand-aware card number regex
- Dynamic Yup schema via `createValidationSchema`

Server remains source of truth for charging; the client enforces input quality before submit.

## Urgency & scheduling

Timing helpers under `src/utils` (`urgent`, `timeUtil`, `endTime`, timezone helpers) encode how ASAP vs scheduled slots are presented and persisted for booking payloads.

## Realtime event types (product)

FCM / Pusher events the customer app reacts to include:

- Fixer respond / counter-offer
- Fixer arrived / started / completed
- New chat message

Routing after open is deep-link based (`kikfix://app/...`).

## Product positioning

KikFix is a **home-services / handyman marketplace** (not sneaker repair). All customer-facing copy and onboarding should reflect homeowners booking Fixers for home jobs.
