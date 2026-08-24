import React from 'react';
import { Linking, LogBox, Platform, StatusBar } from 'react-native';
import './global.css';
import './src/i18n';
import { LanguageProvider } from './src/i18n/LanguageContext';
import { NavigationContainer } from '@react-navigation/native';
import StackNav from './src/navigation/StackNavigator';
import { PersistGate } from 'redux-persist/integration/react';
import { RootSate, Store, persistor } from './src/redux/Store/store';
import { Provider, useSelector } from 'react-redux';
import firebase from '@react-native-firebase/app';
import messaging from '@react-native-firebase/messaging';
import { getAuthToken } from './src/utils/fcm_token';
import { initializePusher } from './src/services/pusher';
import { incrementUnreadCount } from './src/redux/Reducers/chatSlice';
import { dashboard_data } from './src/services/appServices/serviceCategory';
import AppStatusBar from '@/components/AppStatusBar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ToastProvider } from '@/context/ToastContext';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { BottomSheetProvider } from '@/context/BottomSheetContext';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { DeviceEventEmitter } from 'react-native';
import { buildDeepLinkFromNotificationData } from '@/utils/deepLink';
import monitoring from '@/services/monitoring';

// Keep noisy yellow boxes out of QA builds; prefer monitoring for real errors.
LogBox.ignoreAllLogs();

monitoring.init();

// Deep-link config for kikfix://app/...
const linking = {
  prefixes: ['kikfix://app'],
  config: {
    screens: {
      Tab: 'Tab/:bookingId',
      chat: 'chat/:bookingId',
    },
  },
  async getInitialURL() {
    const url = await Linking.getInitialURL();
    if (typeof url === 'string') {
      return url;
    }

    const message = await messaging().getInitialNotification();
    const deeplinkURL = buildDeepLinkFromNotificationData(message?.data);
    if (typeof deeplinkURL === 'string') {
      return deeplinkURL;
    }

    return null;
  },
  subscribe(listener: (url: string) => void) {
    const onReceiveURL = ({ url }: { url: string }) => listener(url);
    const linkingSubscription = Linking.addEventListener('url', onReceiveURL);

    const unsubscribe = messaging().onNotificationOpenedApp(remoteMessage => {
      const url = buildDeepLinkFromNotificationData(remoteMessage.data);
      if (typeof url === 'string') {
        listener(url);
      }
    });

    return () => {
      linkingSubscription.remove();
      unsubscribe();
    };
  },
};

const InnerApp = () => {
  const userId = useSelector((state: RootSate) => state.user.user?.id);

  React.useEffect(() => {
    const effect = async () => {
      if (firebase.apps.length > 0) {
        console.log('Firebase is working!');
      }

      const authToken = await getAuthToken();

      if (userId && authToken) {
        initializePusher({
          userId,
          authToken,
          channelName: `private-customer.${userId}`,
          events: {
            NewMessage: data => {
              console.log('📩 New message:', data);
            },
            BookingUpdated: data => {
              console.log('🔄 Booking updated:', data);
            },
          },
          onConnected: () => console.log('Pusher connected'),
          onError: err => {
            monitoring.captureError(err, { source: 'pusher' });
            console.error('Pusher error:', err);
          },
        });
      }
    };
    effect();
  }, [userId]);

  React.useEffect(() => {
    const unsubscribe = messaging().onNotificationOpenedApp(remoteMessage => {
      const deepLink = buildDeepLinkFromNotificationData(remoteMessage.data);
      if (deepLink) Linking.openURL(deepLink);
    });

    messaging()
      .getInitialNotification()
      .then(async remoteMessage => {
        let parsed = remoteMessage?.data;

        if (typeof parsed?.body === 'string') {
          try {
            parsed = JSON.parse(remoteMessage?.data?.body as string);
          } catch (e) {
            monitoring.captureError(e, { source: 'fcm_body_parse' });
            return null;
          }
        }
        const bookingId = parsed?.booking_id;
        if (remoteMessage) {
          if (bookingId) {
            Store.dispatch(incrementUnreadCount(bookingId as string));
          }
        }
        return;
      });
    return unsubscribe;
  }, []);

  React.useEffect(() => {
    const chat_unread = async () => {
      try {
        const response = await dashboard_data();
        const active_requests = response?.data?.active_requests || [];

        active_requests.forEach((request: any) => {
          const unread = request?.unread_chat_count;
          if (unread && unread.total_unread_count > 0) {
            Store.dispatch(incrementUnreadCount(unread.booking_id));
          }
        });
      } catch (error) {
        monitoring.captureError(error, { source: 'dashboard_unread' });
      }
    };
    chat_unread();
  }, []);

  return (
    <LanguageProvider>
      <NavigationContainer
        linking={linking}
        onReady={() => {
          DeviceEventEmitter.emit('NAVIGATION_READY');
        }}
      >
        <StackNav />
      </NavigationContainer>
    </LanguageProvider>
  );
};

const App = () => (
  <>
    <GestureHandlerRootView style={{ flex: 1 }}>
      <BottomSheetModalProvider>
        <SafeAreaProvider>
          <Provider store={Store}>
            <PersistGate loading={null} persistor={persistor}>
              <ToastProvider>
                <BottomSheetProvider>
                  {Platform.OS === 'ios' ? (
                    <AppStatusBar />
                  ) : (
                    <StatusBar
                      translucent
                      backgroundColor={'transparent'}
                      barStyle="light-content"
                    />
                  )}
                  <InnerApp />
                </BottomSheetProvider>
              </ToastProvider>
            </PersistGate>
          </Provider>
        </SafeAreaProvider>
      </BottomSheetModalProvider>
    </GestureHandlerRootView>
  </>
);

export default App;
