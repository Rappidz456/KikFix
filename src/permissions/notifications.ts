import { useEffect } from "react";
import { PermissionsAndroid, Platform } from "react-native";
import { getApp } from '@react-native-firebase/app';
import { getMessaging, getToken, requestPermission } from '@react-native-firebase/messaging';

const requestUserPermission = async () => {
  const app = getApp();
  const messaging = getMessaging(app);

  if (Platform.OS === 'ios') {
    const authStatus = await requestPermission(messaging);
    const enabled =
      authStatus === 1 || // AUTHORIZED
      authStatus === 2;   // PROVISIONAL
    console.log('iOS permission granted:', enabled);
    return enabled;
  } else {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS
    );
    console.log('Android permission:', granted);
    return granted === PermissionsAndroid.RESULTS.GRANTED;
  }
};


const getDeviceToken = async () => {
  try {
    const app = getApp();
    const messaging = getMessaging(app);

    const token = await getToken(messaging);
    console.log("📲 FCM Token:", token);
    return token;
  } catch (error) {
    console.error("Error getting token:", error);
  }
};

export const useNotification = () => {
  useEffect(() => {
    (async () => {
      const hasPermission = await requestUserPermission();
      if (hasPermission) {
        await getDeviceToken();
      }
    })();
  }, []);
};
