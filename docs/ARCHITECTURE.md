# Architecture

## Overview

KikFix customer app is a React Native client that talks to a remote HTTP API, receives push via Firebase Cloud Messaging, and synchronizes chat/booking updates over Pusher private channels.

```
┌─────────────────────────────────────────────────────────┐
│                     App.tsx                             │
│  Providers: Gesture · BottomSheet · SafeArea · Redux    │
│             Persist · Toast · Navigation · Monitoring   │
└───────────────────────────┬─────────────────────────────┘
                            │
        ┌───────────────────┼───────────────────┐
        ▼                   ▼                   ▼
   StackNavigator     TabNavigator         Services
   (Auth, Booking,    (Home, Bookings,     (Axios, Pusher,
    Chat, Profile…)    History, Profile)    FCM, Monitoring)
                            │
                            ▼
                      Redux Store
                 (persisted slices + ephemeral UI)
```

## Layers

| Layer | Responsibility | Location |
|-------|----------------|----------|
| **Presentation** | Screens, components, NativeWind styles | `src/screens`, `src/components` |
| **Navigation** | Auth stack + main tabs + deep links | `src/navigation`, `App.tsx` linking |
| **Application** | Hooks orchestrating multi-step flows | `src/hooks` |
| **Domain** | Booking steps, statuses, product rules | `src/domain` |
| **State** | Normalized client state, persist | `src/redux` |
| **Infrastructure** | HTTP, realtime, push, env, monitoring | `src/services`, `src/config`, `src/utils` |

## Booking data flow

The booking wizard is the core product flow (7 steps). UI steps are rendered by `StepRenderer`; step identity and labels live in `src/domain/booking`.

```
User opens Booking
       │
       ▼
[1] Categories ──API──► get-category-list
       │
[2] Subcategory ─API──► get-subcategory
       │
[3] Service ─────API──► get-service
       │
[4] Job details (local form state + Redux)
       │
[5] Location & timing (Places / Geolocation)
       │
[6] Fixer list ──API──► get-fixer-list (+ sort)
       │
[7] Confirm ─────API──► save-booking
       │
       ▼
Success → FCM / Pusher keep job state fresh
```

State is split:

- **Ephemeral wizard state** — hooks (`useBookingFlow`, `useServiceRequest`)
- **Shared booking/job state** — Redux slices (`bookingSlice`, `fixerSlice`, `statusSlice`, …)
- **Auth identity** — `userSlice` + AsyncStorage `user_token`

## Realtime & notifications

```
FCM (background/foreground)
  └─► notification types (fixer respond/arrive/start/complete, counter-offer, message)
        └─► navigate via kikfix://app/Tab/:bookingId or …/chat/:bookingId

Pusher private-customer.{userId}
  └─► NewMessage / BookingUpdated
        └─► chatSlice + unreadSlice
```

Broadcast auth uses `/broadcasting/auth` with the bearer token.

## HTTP clients

Axios instances in `src/services/interceptors` attach `Authorization: Bearer <user_token>` from AsyncStorage. Endpoint maps live in `src/config/env.ts` (`ENV.API.ENDPOINTS`) and `src/constants/URLS.ts` (`AppURL`).

## Environments

| Profile | Typical host |
|---------|----------------|
| Development | `env.example` → staging-like sandbox |
| Staging | `https://staging.kikfix.com` |
| Production | `https://api.kikfix.com` |

Loaded via `react-native-config` into `src/config/env.ts`.

## Design system

Tokens in `src/design-system` (colors, typography, spacing) are the source of truth for visual consistency. Prefer tokens over hard-coded colors in new UI.

## Scalability notes

- Prefer new product rules in `src/domain` (testable, UI-agnostic)
- Keep screens thin: orchestration in hooks, HTTP in services
- Split large screens by extracting validation, list sections, and sheets into colocated modules
