// utils/notificationHandlers.ts

import messaging, { FirebaseMessagingTypes } from '@react-native-firebase/messaging';

/**
 * Type definition for an FCM message callback handler.
 */
export type MessageCallback = (remoteMessage: FirebaseMessagingTypes.RemoteMessage) => void;

/**
 * Registers a foreground listener for Firebase Cloud Messaging (FCM) notifications.
 * This listener is triggered when the app is open and active.
 *
 * @param {MessageCallback} callback - A function to handle incoming messages.
 * @returns {() => void} A function to unsubscribe from the listener.
 *
 * @example
 * registerOnMessage((message) => {
 *   console.log('Foreground FCM:', message);
 * });
 */
export const registerOnMessage = (callback: MessageCallback): (() => void) => {
  return messaging().onMessage(async (remoteMessage) => {
    console.log('📩 Foreground FCM:', remoteMessage);
    callback(remoteMessage);
  });
};

/**
 * Registers a background handler for Firebase Cloud Messaging (FCM) notifications.
 * This runs when the app is in the background or terminated.
 *
 * @param {MessageCallback} callback - A function to handle incoming messages.
 *
 * @example
 * registerBackgroundHandler((message) => {
 *   console.log('Background FCM:', message);
 * });
 */
export const registerBackgroundHandler = (callback: MessageCallback): void => {
  messaging().setBackgroundMessageHandler(async (remoteMessage) => {
    console.log('🌙 Background FCM:', remoteMessage);
    callback(remoteMessage);
  });
};
