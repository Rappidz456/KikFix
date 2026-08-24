/**
 * Monitoring facade — analytics & crash reporting.
 * Keeps third-party SDKs behind feature flags so the app builds without them.
 * Wire Sentry / GA by setting env flags and replacing the transport below.
 */

import { ENV } from '@/config/env';

type AnalyticsProps = Record<string, string | number | boolean | undefined>;

const canLog = () => ENV.FEATURES.DEBUG_LOGGING || ENV.DEBUG.MODE;

export const monitoring = {
  init(): void {
    if (ENV.FEATURES.CRASH_REPORTING && ENV.SERVICES.SENTRY_DSN) {
      if (canLog()) {
        console.info('[monitoring] Crash reporting enabled (DSN configured)');
      }
      // Integrate @sentry/react-native here when the native SDK is installed.
    }

    if (ENV.FEATURES.ANALYTICS && ENV.SERVICES.GOOGLE_ANALYTICS_ID) {
      if (canLog()) {
        console.info('[monitoring] Analytics enabled');
      }
    }
  },

  track(event: string, props?: AnalyticsProps): void {
    if (!ENV.FEATURES.ANALYTICS) {
      return;
    }
    if (canLog()) {
      console.info('[analytics]', event, props ?? {});
    }
    // Forward to Google Analytics / Segment / etc. when wired.
  },

  captureError(error: unknown, context?: AnalyticsProps): void {
    if (!ENV.FEATURES.CRASH_REPORTING) {
      if (canLog()) {
        console.warn('[monitoring:error]', error, context);
      }
      return;
    }
    if (canLog()) {
      console.warn('[crash]', error, context);
    }
    // Forward to Sentry.captureException when SDK is installed.
  },

  setUser(user: { id: string | number; email?: string } | null): void {
    if (!ENV.FEATURES.ANALYTICS && !ENV.FEATURES.CRASH_REPORTING) {
      return;
    }
    if (canLog()) {
      console.info('[monitoring:user]', user);
    }
  },
};

export default monitoring;
