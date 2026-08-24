# Client API usage

Base URL comes from `API_BASE_URL` in `.env`. Most routes are under `/api/...`. Auth uses a bearer token stored as AsyncStorage key `user_token`.

Helper: `getApiUrl(path)` in `src/config/env.ts`.

## Authentication

| Method | Path | Body / notes | Client |
|--------|------|--------------|--------|
| POST | `/api/login` | email, password, fcm_token | `Login` |
| POST | `/api/register` | profile fields + fcm_token | `Register` |
| POST | `/api/send-otp` | email / phone OTP send | auth services |
| POST | `/api/verify-otp` | OTP confirmation | OTP screen |
| POST | `/api/password-send-otp` | start reset | Forgot password |
| POST | `/api/password-verify-otp` | verify reset OTP | |
| POST | `/api/password-reset` | new password | Reset password |

Successful login/register returns `api_token` and user profile fields. Persist token before calling protected routes.

## Catalog & booking

| Method | Path | Purpose |
|--------|------|---------|
| GET/POST | `/api/get-category-list` | Service categories |
| GET/POST | `/api/get-subcategory` | Subcategories for a category |
| GET/POST | `/api/get-service` | Concrete services |
| GET/POST | `/api/get-fixer-list` | Fixers for location/service |
| POST | `/api/save-booking` | Create booking |
| GET/POST | `/api/get-booking-history` | History |
| GET/POST | `/api/get-all-booking` | Active / all bookings |
| GET/POST | `/api/get-single-booking` | Booking detail |
| POST | `/api/booking-delete` | Cancel / delete |
| POST | `/api/customer-accept-job` | Accept fixer offer |
| POST | `/api/fixer-accept-job` | Fixer-side accept (server) |
| POST | `/api/job-complete-customer` | Customer marks complete |
| POST | `/api/fixer-arrived` | Arrival signal |
| POST | `/api/save-rating` | Rate fixer |
| GET | `/api/customer-dashboard` | Dashboard aggregates |

Many POSTs use `multipart/form-data` (`FormData`) from the mobile client.

## Chat & notifications

| Method | Path | Purpose |
|--------|------|---------|
| POST | `/api/send-message` | Send chat message |
| GET/POST | `/api/get-single-chat` | Fetch thread |
| POST | `/api/notification-read` | Mark notification read |

## Profile & payments

| Method | Path | Purpose |
|--------|------|---------|
| GET/POST | `/api/user/profile` | Profile |
| POST | `/api/update-user-profile-detail` | Update profile |
| GET/POST | `/api/customer-addresses` | Manage addresses |
| POST | `/api/save-payment-card` | Save card metadata |

## Realtime auth

| Method | Path | Purpose |
|--------|------|---------|
| POST | `/broadcasting/auth` | Authorize Pusher private channel |

## Error handling convention

Services should surface `error.response.data.message` to the UI (toast). Prefer failing closed on auth errors (clear token / route to Sign In).

## Adding a new endpoint

1. Add path constant to `ENV.API.ENDPOINTS` and/or `AppURL`
2. Implement a function in `src/services/authServices` or `src/services/appServices`
3. Call from a hook or screen; avoid embedding raw URLs in UI
4. Document the route in this file
