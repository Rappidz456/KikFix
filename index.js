/**
 * @format
 */

import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';
import messaging from '@react-native-firebase/messaging';
import { Store } from './src/redux/Store/store';
import { incrementUnreadCount } from './src/redux/Reducers/chatSlice';

messaging().setBackgroundMessageHandler(async remoteMessage => {
  console.log('setBackgroundMessageHandler triggered:', remoteMessage);

  let parsed = null;

  // Parse only if body is a string
  if (remoteMessage?.data?.body) {
    try {
      parsed = JSON.parse(remoteMessage.data.body);
    } catch (e) {
      console.error('❌ Failed to parse notification body', e);
      return;
    }
  }

  if (parsed?.booking_id) {
    const bookingId = parsed.booking_id;
    try {
      Store.dispatch(incrementUnreadCount(bookingId));
      console.log(
        `✅ Messages updated & unread count incremented for booking ${bookingId}`,
      );
    } catch (err) {
      console.error('❌ Failed to update chat on notification:', err);
    }
  } else {
    console.warn('⚠️ No booking_id found in notification');
  }
});

AppRegistry.registerComponent(appName, () => App);
