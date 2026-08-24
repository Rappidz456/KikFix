# Security

## Secrets

| Asset | Policy |
|-------|--------|
| `.env` | Gitignored. Use `env.example` / staging / production templates |
| `*.jks` / release keystores | Gitignored. Never commit |
| `android/keystore.properties` | Gitignored |
| Firebase `google-services.json` / `GoogleService-Info.plist` | Required for builds; treat as sensitive in public forks — prefer CI secrets for open source |

Debug keystore (`android/app/debug.keystore`) is the standard React Native debug key and is committed for local development only.

## Android release signing

1. Generate a release keystore locally (do not commit it)
2. Copy `android/keystore.properties.example` → `android/keystore.properties`
3. Fill paths and passwords
4. Release builds pick up the release signing config when the properties file exists; otherwise Gradle fails closed instead of silently signing with debug

## Permissions

The app requests only what the product needs:

- **Network** — API, Pusher, FCM
- **Location (fine/coarse)** — nearby Fixers, job address
- **Camera / media read** — profile and job photos
- **Notifications** — job and chat alerts

SMS, call log, contacts, body sensors, Bluetooth LE advertising, VoIP, and similar high-risk permissions are **not** declared. Keep it that way unless a product requirement is documented.

## Transport

iOS ATS: arbitrary loads disabled (`NSAllowsArbitraryLoads = false`). Prefer HTTPS API hosts only.

## Dependency hygiene

```bash
npm audit
npm run licenses
```

Address high/critical advisories before production releases. Update lockfile intentionally; prefer a single package manager (`npm` + `package-lock.json`).

## Logging

Do not log tokens, full card numbers, or OTPs. Prefer the monitoring facade (`src/services/monitoring`) over ad-hoc `console.log` in production paths.
