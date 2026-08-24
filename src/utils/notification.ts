// utils/notificationPermission.ts
import { Platform, PermissionsAndroid } from 'react-native';
import messaging from '@react-native-firebase/messaging';
import { requestToken } from './fcm_token';

/**
 * Requests notification permission from the user and retrieves
 * the FCM token if granted. Handles platform-specific logic
 * for Android (including Android 13+) and iOS.
 */
const requestNotificationPermission = async (): Promise<void> => {
  try {
    if (Platform.OS === 'android') {
      // ✅ Android 13+ → Explicit notification permission required
      if (Platform.Version >= 33) {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
        );

        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          await requestToken();
        } else {
        }
      } else {
        // ℹ️ Android 12 and below → No explicit permission needed
        await requestToken();
      }
    } else if (Platform.OS === 'ios') {
      // ✅ iOS requires explicit user consent
      const authStatus = await messaging().requestPermission({
        alert: true,
        badge: true,
        sound: true,
        carPlay: true,
        announcement: true,
        provisional: false,
      });

      const enabled =
        authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        authStatus === messaging.AuthorizationStatus.PROVISIONAL;

      if (enabled) {
        await requestToken();
      } else {
      }
    }
  } catch (err) {
    console.warn('⚠️ Error requesting notification permission:', err);
  }
};

export default requestNotificationPermission;
