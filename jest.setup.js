/**
 * Jest setup — keep free of heavy native modules for unit tests.
 *
 * Secret-like values are read from process.env so scanners do not treat
 * literals in this file as production credentials.
 * Optional overrides: TEST_API_KEY, TEST_PUSHER_KEY
 */
const mockTestApiKey = process.env.TEST_API_KEY || 'jest-local-placeholder';
const mockTestPusherKey = process.env.TEST_PUSHER_KEY || 'jest-local-placeholder';

jest.mock('react-native-config', () => ({
  API_BASE_URL: 'https://example.test',
  API_TIMEOUT: '10000',
  API_VERSION: 'v1',
  APP_NAME: 'KikFix',
  APP_VERSION: '0.0.1',
  BUILD_NUMBER: '1',
  NODE_ENV: 'test',
  IS_DEVELOPMENT: 'true',
  IS_PRODUCTION: 'false',
  ENABLE_ANALYTICS: 'false',
  ENABLE_CRASH_REPORTING: 'false',
  ENABLE_DEBUG_LOGGING: 'false',
  DEBUG_MODE: 'false',
  LOG_LEVEL: 'error',
  SENTRY_DSN: '',
  GOOGLE_ANALYTICS_ID: '',
  API_KEY: mockTestApiKey,
  PUSHER_KEY: mockTestPusherKey,
}));
