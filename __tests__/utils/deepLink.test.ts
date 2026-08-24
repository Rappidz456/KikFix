import { buildDeepLinkFromNotificationData } from '@/utils/deepLink';

describe('buildDeepLinkFromNotificationData', () => {
  it('builds chat deep links', () => {
    expect(
      buildDeepLinkFromNotificationData({
        body: JSON.stringify({
          booking_id: 42,
          notification_type: 'Send Message',
        }),
      }),
    ).toBe('kikfix://app/chat/42');
  });

  it('builds fixer respond links', () => {
    expect(
      buildDeepLinkFromNotificationData({
        body: {
          booking_id: 7,
          notification_type: 'Fixer Respond',
        },
      }),
    ).toBe('kikfix://app/Tab/7?type=fixer_respond');
  });

  it('returns null for incomplete payloads', () => {
    expect(buildDeepLinkFromNotificationData({})).toBeNull();
    expect(buildDeepLinkFromNotificationData(null)).toBeNull();
  });
});
