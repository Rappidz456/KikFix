# KikFix

Customer mobile app for the **KikFix** home-services marketplace. Homeowners discover verified Fixers, book jobs, track progress in real time, chat, pay, and rate completed work.

| | |
|---|---|
| **Platform** | React Native 0.80 (iOS & Android) |
| **Language** | TypeScript |
| **State** | Redux Toolkit + redux-persist |
| **UI** | NativeWind 4 · design-system tokens · Poppins |
| **Realtime** | Firebase Cloud Messaging · Pusher |
| **Maps** | Google Places / Geocoding |

> This repository is the **customer client**. The Laravel-style API and Fixer provider apps are separate systems. See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

---

## Product capabilities

- Auth: register, login, OTP verification, password reset
- Multi-step booking: category → subcategory → service → job details → location/timing → fixer selection → confirmation
- Job lifecycle: pending offers, accept/counter, track, complete, rate
- In-app chat (Pusher) and push notifications (FCM) with deep links (`kikfix://app/...`)
- Profile: addresses, payment cards, language (en / es / fr / ar)

---

## Quick start

### Prerequisites

- Node.js ≥ 18
- JDK 17+, Android Studio (Android)
- Xcode + CocoaPods (iOS, macOS only)
- Copy an env template to `.env` (see below)

### Install

```bash
npm install
# iOS only
bundle install && bundle exec pod install
```

### Environment

```bash
# Unix / Git Bash
cp env.example .env

# Windows PowerShell
Copy-Item env.example .env
```

Required keys (see `env.example`):

| Variable | Purpose |
|----------|---------|
| `API_BASE_URL` | Backend host |
| `API_KEY` | Google Places / Geocoding |
| `PUSHER_KEY` | Realtime chat / booking events |
| `SENTRY_DSN` | Optional crash reporting |
| `GOOGLE_ANALYTICS_ID` | Optional analytics |

Templates: `env.example` (dev), `env.staging`, `env.production`.

### Run with Docker (isolated tooling)

```bash
cp env.example .env   # or Copy-Item on Windows
docker compose up --build
```

This starts:
- **metro** on port `8081` (React Native bundler)
- **api-mock** on port `1080` (optional MockServer for offline smoke checks)

Point a device/emulator at Metro (`localhost:8081` / `10.0.2.2:8081`). Native builds still use Android Studio / Xcode on the host. Production API hosts remain configured via `.env`.

### Run (host)

```bash
npm start                 # Metro
npm run android:dev       # Android + env.example
npm run ios:dev           # iOS + env.example
npm run android:staging   # staging env
npm run android:prod      # production env
```

---

## Project structure

```
src/
  domain/          # Product rules (booking steps, statuses) — unique KikFix logic
  screens/         # Auth + Customer UI
  components/      # Reusable UI + booking step widgets
  navigation/      # Stack + bottom tabs
  services/        # HTTP, Pusher, monitoring
  redux/           # Store, slices, persistence
  hooks/           # Booking, dashboard, payments, addresses
  design-system/   # colors, typography, spacing
  i18n/            # Locales
  utils/           # Formatting, FCM, location helpers
docs/              # Architecture, API, security, domain, licenses
```

Path alias: `@/*` → `src/*`.

---

## Documentation

| Doc | Description |
|-----|-------------|
| [Architecture & data flow](docs/ARCHITECTURE.md) | Layers, booking flow, realtime |
| [Client API usage](docs/API.md) | Endpoints and auth |
| [Core domain logic](docs/CORE_DOMAIN.md) | Booking steps & business rules |
| [Security](docs/SECURITY.md) | Secrets, signing, permissions |
| [Third-party licenses](docs/THIRD_PARTY_LICENSES.md) | Dependency license inventory |
| [i18n guide](I18N_USAGE.md) | Translation usage |

---

## Quality gates

```bash
npm run lint
npm run typecheck
npm test
npm run test:coverage
npm run licenses          # regenerate third-party license summary when deps change
```

CI runs lint, typecheck, and tests on every push/PR to `main` (see `.github/workflows/ci.yml`).

---

## Release signing (Android)

Release builds must **not** use the debug keystore. Create `android/keystore.properties` (gitignored) from the example:

```bash
cp android/keystore.properties.example android/keystore.properties
# fill storeFile, storePassword, keyAlias, keyPassword
```

See [docs/SECURITY.md](docs/SECURITY.md).

---

## Monitoring

Feature flags in `.env`:

- `ENABLE_CRASH_REPORTING` + `SENTRY_DSN` → crash/error reporting via `src/services/monitoring`
- `ENABLE_ANALYTICS` + `GOOGLE_ANALYTICS_ID` → analytics events via the same module

Wire a concrete SDK (e.g. Sentry) in production by setting DSN and enabling the flags; the client already routes through a single monitoring facade.

---

## License

MIT — see [LICENSE](LICENSE). Third-party packages retain their own licenses; see [docs/THIRD_PARTY_LICENSES.md](docs/THIRD_PARTY_LICENSES.md).

---

## Contributing

1. Branch from `main`
2. Keep changes focused; prefer extracting logic into `src/domain` or hooks over growing screens
3. Add/adjust unit tests for pure logic
4. Ensure `lint`, `typecheck`, and `test` pass before opening a PR
