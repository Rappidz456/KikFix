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

LogBox.ignoreAllLogs();

// 🔹 Build deep link from notification data
function buildDeepLinkFromNotificationData(data: any): string | null {
  try {
    if (!data) return null;

    // 🔹 Step 1: Extract and parse the body (which may be a JSON string)
    let parsedBody: any = data.body;
    if (typeof parsedBody === 'string') {
      try {
        parsedBody = JSON.parse(parsedBody);
      } catch (e) {
        console.error('❌ Failed to parse notification body JSON:', e);
        parsedBody = {};
      }
    }

    // 🔹 Step 2: Extract bookingId and notification type with fallbacks
    const bookingId = parsedBody?.booking_id || parsedBody?.id;
    const notificationType = parsedBody?.notification_type;

    if (!bookingId || !notificationType) {
      console.warn('⚠️ Missing bookingId or notificationType', {
        bookingId,
        notificationType,
      });
      return null;
    }

    // 🔹 Step 4: Build the deep link dynamically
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
  } catch (error) {
    console.error('❌ Error building deep link from notification data:', error);
    return null;
  }
}

// 🔹 Linking config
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

    // 2. Check if opened from FCM notification (killed state)
    const message = await messaging().getInitialNotification();
    console.log('Initial FCM message:', message?.data);
    const deeplinkURL = buildDeepLinkFromNotificationData(message?.data);
    if (typeof deeplinkURL === 'string') {
      return deeplinkURL;
    }

    return null;
  },
  subscribe(listener: (url: string) => void) {
    // Handle standard deep links
    const onReceiveURL = ({ url }: { url: string }) => listener(url);
    const linkingSubscription = Linking.addEventListener('url', onReceiveURL);

    // Handle notifications (background -> app open)
    const unsubscribe = messaging().onNotificationOpenedApp(remoteMessage => {
      console.log('notification opened', remoteMessage);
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

      // Connect Pusher only when authenticated
      if (userId && authToken) {
        initializePusher({
          userId,
          authToken,
          channelName: `private-customer.${userId}`,
          events: {
            NewMessage: data => {
              console.log('📩 New message:', data);
              // 🔔 Show a toast or update UI
            },
            BookingUpdated: data => {
              console.log('🔄 Booking updated:', data);
              // maybe trigger API refresh or navigation
            },
          },
          onConnected: () => console.log('Pusher connected'),
          onError: err => console.error('Pusher error:', err),
        });
      }
    };
    effect();
  }, []);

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
            console.error('Failed to parse notification body', e);
            return null;
          }
        }
        const bookingId = parsed?.booking_id; // fallback if API sends id
        if (remoteMessage) {
          console.log('Opened via notification:', remoteMessage);
          if (bookingId) {
            Store.dispatch(incrementUnreadCount(bookingId as string));
            console.log('Incremented unread count for booking', bookingId);
          }
        } else {
          console.log('Opened directly via app icon (no notification)');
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
            console.log(
              `✅ Set unread count for booking ${unread.booking_id}: ${unread.total_unread_count}`,
            );
          }
        });
      } catch (error) {
        console.log('❌ Error fetching dashboard:', error);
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
