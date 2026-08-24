// utils/authUtils.ts

import AsyncStorage from '@react-native-async-storage/async-storage';
import messaging from '@react-native-firebase/messaging';

/**
 * Registers the device for Firebase Cloud Messaging (FCM)
 * and retrieves the unique push notification token.
 *
 * @returns {Promise<string | undefined>} The FCM token if successful, or undefined if an error occurs.
 *
 * @example
 * const fcmToken = await requestToken();
 * if (fcmToken) {
 *   console.log('FCM Token:', fcmToken);
 * }
 */
export const requestToken = async (): Promise<string | undefined> => {
  try {
    // Ensure device is registered for remote messages
    await messaging().registerDeviceForRemoteMessages();

    // Retrieve FCM token
    const token = await messaging().getToken();
    return token;
  } catch (error) {
    console.error('❌ Error fetching FCM token:', error);
  }
};

/**
 * Retrieves the stored authentication token from AsyncStorage.
 *
 * @returns {Promise<string>} The saved auth token or an empty string if not found or on error.
 *
 * @example
 * const authToken = await getAuthToken();
 * if (authToken) {
 *   console.log('User is authenticated.');
 * }
 */
export const getAuthToken = async (): Promise<string> => {
  try {
    const token = await AsyncStorage.getItem('user_token');
    return token || '';
  } catch (error) {
    console.error('❌ Error getting auth token:', error);
    return '';
  }
};
