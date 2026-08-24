/**
 * Builds KikFix deep links from FCM notification payloads.
 */

export function buildDeepLinkFromNotificationData(data: any): string | null {
  try {
    if (!data) return null;

    let parsedBody: any = data.body;
    if (typeof parsedBody === 'string') {
      try {
        parsedBody = JSON.parse(parsedBody);
      } catch {
        parsedBody = {};
      }
    }

    const bookingId = parsedBody?.booking_id || parsedBody?.id;
    const notificationType = parsedBody?.notification_type;

    if (!bookingId || !notificationType) {
      return null;
    }

    switch (notificationType) {
      case 'Fixer Respond':
        return `kikfix://app/Tab/${bookingId}?type=fixer_respond`;
      case 'Fixer Complete Booking':
        return `kikfix://app/Tab/${bookingId}?type=fixer_complete`;
      case 'Fixer Start Job':
        return `kikfix://app/Tab/${bookingId}?type=fixer_start_job`;
      case 'Send Message':
        return `kikfix://app/chat/${bookingId}`;
      case 'Fixer Arrived':
        return `kikfix://app/Tab/${bookingId}?type=fixer_arrived`;
      case 'Fixer Counter Offer':
        return `kikfix://app/Tab/${bookingId}?type=fixer_counter_offer`;
      default:
        return null;
    }
  } catch {
    return null;
  }
}
