import { parseFcmBody } from '@/hooks/useFcmDashboardSync';

jest.mock('@react-native-firebase/messaging', () => () => ({
  setBackgroundMessageHandler: jest.fn(),
}));

jest.mock('@/redux/Store/store', () => ({
  Store: { dispatch: jest.fn() },
}));

jest.mock('@/services/appServices/serviceCategory', () => ({
  get_all_notification: jest.fn(),
}));

jest.mock('@/utils/fcmOnMessage', () => ({
  registerOnMessage: jest.fn(() => jest.fn()),
  registerBackgroundHandler: jest.fn(),
}));

jest.mock('@/hooks/useNotificationHandler', () => ({
  useNotificationHandler: jest.fn(),
}));

jest.mock('@/services/monitoring', () => ({
  __esModule: true,
  default: {
    track: jest.fn(),
    captureError: jest.fn(),
    init: jest.fn(),
    setUser: jest.fn(),
  },
}));

describe('parseFcmBody', () => {
  it('parses JSON string bodies', () => {
    expect(
      parseFcmBody({
        data: { body: JSON.stringify({ booking_id: 9 }) },
      }),
    ).toEqual({ booking_id: 9 });
  });

  it('returns null for missing body', () => {
    expect(parseFcmBody({})).toBeNull();
    expect(parseFcmBody(null)).toBeNull();
  });

  it('returns null for invalid JSON', () => {
    expect(parseFcmBody({ data: { body: '{bad' } })).toBeNull();
  });
});
