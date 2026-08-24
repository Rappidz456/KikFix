import { useEffect } from 'react';
import messaging from '@react-native-firebase/messaging';
import { Store } from '@/redux/Store/store';
import {
  incrementUnreadCount,
} from '@/redux/Reducers/chatSlice';
import { setUnreadCount } from '@/redux/Reducers/unreadSlice';
import {
  registerBackgroundHandler,
  registerOnMessage,
} from '@/utils/fcmOnMessage';
import { get_all_notification } from '@/services/appServices/serviceCategory';
import monitoring from '@/services/monitoring';
import { useNotificationHandler } from '@/hooks/useNotificationHandler';

/**
 * Parses FCM remote message body payloads used by the customer dashboard.
 */
export const parseFcmBody = (remoteMessage: any): any | null => {
  if (!remoteMessage?.data?.body) {
    return null;
  }
  try {
    if (typeof remoteMessage.data.body === 'string') {
      return JSON.parse(remoteMessage.data.body);
    }
    return remoteMessage.data.body;
  } catch (error) {
    monitoring.captureError(error, { source: 'fcm_body_parse' });
    return null;
  }
};

type DashboardRefresh = () => void | Promise<void>;

/**
 * Owns FCM background/foreground sync for the customer main dashboard.
 * Keeps screen components focused on rendering.
 */
export const useFcmDashboardSync = (options?: {
  onRefreshJobs?: DashboardRefresh;
}) => {
  useEffect(() => {
    messaging().setBackgroundMessageHandler(async remoteMessage => {
      monitoring.track('fcm_background', {
        hasData: Boolean(remoteMessage?.data),
      });
      const parsed = parseFcmBody(remoteMessage);
      if (parsed?.booking_id) {
        Store.dispatch(incrementUnreadCount(String(parsed.booking_id)));
      }
    });
  }, []);

  useEffect(() => {
    const unsubscribe = registerOnMessage(async (remoteMessage: any) => {
      const parsed = parseFcmBody(remoteMessage);
      if (parsed?.booking_id) {
        Store.dispatch(incrementUnreadCount(parsed.booking_id));
      }
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    const unsubscribeForeground = registerOnMessage(
      async (remoteMessage: any) => {
        try {
          if (remoteMessage?.data) {
            const res = await get_all_notification('');
            const backendUnread = res?.pagination?.total_count ?? 0;
            Store.dispatch(setUnreadCount(backendUnread));
          }
        } catch (err) {
          monitoring.captureError(err, { source: 'fcm_unread_refresh' });
        }
      },
    );
    return () => {
      unsubscribeForeground();
    };
  }, []);

  useEffect(() => {
    registerBackgroundHandler((remoteMessage: any) => {
      const parsed = parseFcmBody(remoteMessage);
      if (parsed?.booking_id) {
        Store.dispatch(incrementUnreadCount(String(parsed.booking_id)));
      }
    });
    registerBackgroundHandler((remoteMessage: any) => {
      const parsed = parseFcmBody(remoteMessage);
      if (parsed?.id && parsed?.notification_type) {
        // Imperative handler (not a React Hook despite the name).
        // eslint-disable-next-line react-hooks/rules-of-hooks
        useNotificationHandler({
          type: parsed.notification_type,
          bookingId: parsed.id,
        });
      }
    });
  }, []);

  useEffect(() => {
    if (options?.onRefreshJobs) {
      // optional hook point for app-state driven refresh owned by the screen
    }
  }, [options?.onRefreshJobs]);
};

export default useFcmDashboardSync;
