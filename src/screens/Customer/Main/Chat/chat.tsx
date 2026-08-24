import { useEffect, useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
  Animated,
  Easing,
  StatusBar,
  ImageSourcePropType,
  ActivityIndicator,
} from 'react-native';
import { ArrowLeft, Send, Image as ImageIcon, Star } from 'lucide-react-native';
import { colors, typography } from '@/design-system';
import {
  NavigationProp,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import StackParamList from '@/types/stack';
import {
  get_single_chat,
  onMarkAsRead,
  send_message,
} from '@/services/appServices/serviceCategory';
import { horizontalScale, verticalScale } from '@/utils/screenSize';
import messaging from '@react-native-firebase/messaging';
import { AppState } from 'react-native';
import { useSelector } from 'react-redux';
import { RootSate, Store } from '@/redux/Store/store';
import { clearUnreadCount } from '@/redux/Reducers/chatSlice';
import { registerOnMessage } from '@/utils/fcmOnMessage';

// ------- Types -------
type Sender = 'customer' | 'handyman';
type MsgType = 'text' | 'image' | 'location' | 'voice' | 'system';
type MsgStatus = 'sending' | 'sent' | 'delivered' | 'read';

interface Message {
  id: string;
  text: string;
  sender: Sender;
  timestamp: string;
  type: MsgType;
  status: MsgStatus;
}

const Chat = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);

  // Animated values
  const entry = useRef(new Animated.Value(0)).current;
  const navigation = useNavigation<NavigationProp<StackParamList>>();
  const userData = useSelector((state: RootSate) => state.user.user);
  const fixerData = useSelector((state: RootSate) => state.fixer.fixer);

  const route = useRoute();
  const params: any = route.params;
  const deepLinkBookingId = params?.bookingId;
  // bookingId to use for API calls:
  const reduxBookingId = useSelector(
    (state: RootSate) => state.fixer.fixer?.booking_id,
  );

  const bookingId = deepLinkBookingId || reduxBookingId;
  console.log('bookingId from deep link:', deepLinkBookingId);

  useEffect(() => {
    Animated.timing(entry, {
      toValue: 1,
      duration: 180,
      easing: Easing.out(Easing.quad),
      useNativeDriver: true,
    }).start();
  }, []);

  const fetchMessages = async () => {
    try {
      setLoading(true); // ✅ show loader before fetching

      const response = await get_single_chat(
        fixerData?.fixer_id as string,
        bookingId,
      );

      console.log('API Response:', response);

      // Check if messages are inside response.data.message (or another key)
      const rawMessages = response?.data?.message ?? response?.data ?? [];

      if (Array.isArray(rawMessages) && rawMessages.length > 0) {
        const mapped = rawMessages.map((m: any) =>
          mapApiMessageToLocal(m, userData?.id as number),
        );
        setMessages(mapped.reverse()); // newest at bottom since FlatList is inverted
      } else {
        console.log('❌ No messages found in response');
        setMessages([]); // clear old messages
      }
    } catch (err) {
      console.log('❌ Error fetching chat:', err);
    } finally {
      setLoading(false); // ✅ stop loader
    }
  };

  const mapApiMessageToLocal = (
    apiMsg: any,
    currentUserId: number,
  ): Message => {
    return {
      id: String(apiMsg.id),
      text: apiMsg.message || '',
      sender: apiMsg.sender_id === currentUserId ? 'customer' : 'handyman',
      timestamp: apiMsg.created_at,
      type: apiMsg.attachment ? 'image' : 'text',
      status: 'read',
    };
  };

  const markedMessage = async (id: string | number) => {
    try {
      const response = await onMarkAsRead(id);
      console.log('Response', response);
      return response;
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    Store.dispatch(clearUnreadCount(bookingId));
    markedMessage(fixerData?.fixer_id);
    fetchMessages();
    console.log('Fixer_data', fixerData);
  }, []);

  // inside Chat component
  useEffect(() => {
    // 🔹 Foreground listener
    const unsubscribeForeground = registerOnMessage(async remoteMessage => {
      console.log('📩 Foreground FCM:', remoteMessage);
      // If it's a chat message, fetch again
      console.log('FCM message received:', remoteMessage);

      if (remoteMessage?.notification?.body) {
        // fallback if you only get notification body
        const tempMsg: Message = {
          id: Date.now().toString(),
          text: remoteMessage.notification.body,
          sender: 'handyman', // fallback sender
          timestamp: new Date().toISOString(),
          type: 'text',
          status: 'delivered',
        };
        setMessages(prev => [tempMsg, ...prev]);
        Store.dispatch(clearUnreadCount(bookingId));
        return;
      }
    });

    // 🔹 Background (app open from notification)
    const unsubscribeOpened = messaging().onNotificationOpenedApp(
      async remoteMessage => {
        console.log('📩 Opened from background:', remoteMessage);
        if (remoteMessage?.data?.notification_type === 'Send Message') {
          fetchMessages();
          Store.dispatch(clearUnreadCount(bookingId));
        }
        return;
      },
    );

    // 🔹 Killed state
    messaging()
      .getInitialNotification()
      .then(remoteMessage => {
        if (remoteMessage?.data?.notification_type === 'Send Message') {
          console.log('📩 Opened from quit state:', remoteMessage);
          Store.dispatch(clearUnreadCount(bookingId));
          fetchMessages();
          return;
        }
      });

    // optional: handle app state changes
    const appStateSub = AppState.addEventListener('change', state => {
      if (state === 'active') {
        console.log('🔄 App came to foreground, syncing messages');
        fetchMessages();
        return;
      }
    });

    return () => {
      unsubscribeForeground();
      unsubscribeOpened();
      appStateSub.remove();
    };
  }, []);

  const send_message_api = async (text: string, tempId: string) => {
    const data = {
      receiver_id: fixerData?.fixer_id, // <-- dynamic based on your app
      message: text,
      booking_id: bookingId,
    };

    try {
      const response = await send_message(data);

      if (response?.user) {
        console.log('Message sent successfully');
        console.log(response);
        // Update local state → mark as sent
        setMessages(prev =>
          prev.map(m => (m.id === tempId ? { ...m, status: 'sent' } : m)),
        );
      }
      return response;
    } catch (error) {
      console.log(error);

      // Mark message as failed
      setMessages(prev =>
        prev.map(m =>
          m.id === tempId ? { ...m, status: 'failed' as MsgStatus } : m,
        ),
      );
    }
  };

  // Simulate typing while user types in the input

  const handleSendMessage = async () => {
    const trimmed = newMessage.trim();
    if (!trimmed) return;
    const tempId = Date.now().toString();

    const msg: Message = {
      id: Date.now().toString(),
      text: trimmed,
      sender: 'customer',
      timestamp: new Date().toISOString(),
      type: 'text',
      status: 'sending',
    };

    setMessages(prev => [msg, ...prev]); // FlatList is inverted
    setNewMessage('');

    await send_message_api(newMessage, tempId);

    // delivery + read simulation
    setTimeout(() => {
      setMessages(prev =>
        prev.map(m => (m.id === msg.id ? { ...m, status: 'delivered' } : m)),
      );
    }, 800);
    setTimeout(() => {
      setMessages(prev =>
        prev.map(m => (m.id === msg.id ? { ...m, status: 'read' } : m)),
      );
    }, 1600);
  };

  // ------- Helpers -------
  const formatTime = (iso: string) => {
    const d = new Date(iso);
    return d.toLocaleTimeString(undefined, {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatDate = (iso: string) => {
    const date = new Date(iso);
    const today = new Date();
    const yest = new Date();
    yest.setDate(today.getDate() - 1);
    const ds = date.toDateString();
    if (ds === today.toDateString()) return 'Today';
    if (ds === yest.toDateString()) return 'Yesterday';
    return date.toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
    });
  };

  // Group messages by day for headers in an inverted FlatList
  const grouped = useMemo(() => {
    const map = new Map<string, Message[]>();
    for (const m of messages) {
      const k = formatDate(m.timestamp);
      const arr = map.get(k) || [];
      arr.push(m);
      map.set(k, arr);
    }
    return Array.from(map.entries()).map(([date, items]) => ({ date, items }));
  }, [messages]);

  // Flatten for FlatList with headers (inverted order)
  const flatData = useMemo(() => {
    const rows: Array<
      | { type: 'header'; id: string; date: string }
      | { type: 'msg'; id: string; msg: Message }
    > = [];

    grouped.forEach(({ date, items }) => {
      // sort messages newest -> oldest
      const sorted = items
        .slice()
        .sort(
          (a, b) =>
            new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
        );

      // push messages first
      sorted.forEach(msg => rows.push({ type: 'msg', id: msg.id, msg }));

      // then push the header (so when inverted, header shows on top)
      rows.push({ type: 'header', id: `h-${date}`, date });
    });

    return rows;
  }, [grouped]);

  // message enter animation per row
  const renderItem = ({ item }: { item: any }) => {
    if (item.type === 'header') {
      return (
        <View className="w-full items-center my-3">
          <View className="px-3 py-1 rounded-full bg-gray-100">
            <Text className="text-xs text-gray-600">{item.date}</Text>
          </View>
        </View>
      );
    }
    const m: Message = item.msg;
    const sentByUser = m.sender === 'customer';

    return (
      <Animated.View
        style={{
          transform: [
            {
              translateY: entry.interpolate({
                inputRange: [0, 1],
                outputRange: [10, 0],
              }),
            },
          ],
          opacity: entry,
        }}
        className={`w-full mb-2 ${sentByUser ? 'items-end' : 'items-start'}`}
      >
        <View
          className={`max-w-[80%] rounded-2xl px-3 py-2 ${
            sentByUser ? 'bg-green-500' : 'bg-white border border-gray-200'
          }`}
        >
          {!!m.text && (
            <Text
              className={`${sentByUser ? 'text-white-50' : 'text-gray-900'}`}
              style={{
                ...typography.link,
              }}
            >
              {m.text}
            </Text>
          )}
          <View
            className={`flex-row items-center justify-between mt-1 ${
              sentByUser ? 'opacity-80' : 'opacity-70'
            }`}
          >
            <Text
              className={`text-[10px] ${
                sentByUser ? 'text-white-50' : 'text-gray-500'
              }`}
            >
              {formatTime(m.timestamp)}
            </Text>
          </View>
        </View>
      </Animated.View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      className="bg-white-50"
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 0}
    >
      <StatusBar barStyle={'dark-content'} />
      <SafeAreaView className="flex-1 bg-gray-50">
        {/* Header */}
        <View
          className="bg-white-50 py-4"
          style={
            StatusBar.currentHeight
              ? { paddingTop: StatusBar.currentHeight }
              : {}
          }
        >
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center">
              <TouchableOpacity
                onPress={() => navigation.goBack()}
                className="p-2 mr-1"
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              >
                <ArrowLeft size={22} color={'black'} />
              </TouchableOpacity>
              <View className="flex-row items-center">
                <View className="mr-3">
                  <View className="flex-row items-center">
                    <Image
                      source={
                        { uri: fixerData?.profile_image } as ImageSourcePropType
                      }
                      style={{ height: 32, width: 32, borderRadius: 999 }}
                    />
                    <View className="ml-4">
                      <Text
                        style={{
                          ...typography.h5,
                          color: colors.black[900],
                        }}
                      >
                        {fixerData?.fixer_name}
                      </Text>
                      <Text
                        style={{
                          ...typography.bodyXs,
                          color: colors.gray[600],
                        }}
                      >
                        Fixer
                      </Text>
                    </View>
                    <View
                      style={{
                        width: horizontalScale(65),
                        height: verticalScale(25),
                        borderRadius: 5,
                        backgroundColor: colors.gray[100],
                        marginLeft: horizontalScale(8),
                        marginTop: verticalScale(4),
                        flexDirection: 'row',
                        justifyContent: 'center',
                        gap: horizontalScale(8),
                        alignItems: 'center',
                      }}
                    >
                      <Star size={12} color={colors.black[500]} />
                      <Text
                        style={{
                          ...typography.bodyXs,
                          color: colors.gray[600],
                          textAlign: 'center',
                        }}
                      >
                        {fixerData?.average_rating
                          ? parseFloat(fixerData.average_rating).toFixed(1)
                          : '0.0'}
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </View>
        {/* Messages (inverted) */}
        {loading ? (
          <View className="flex-1 justify-center items-center">
            <ActivityIndicator size={30} color={colors.secondary[500]} />
          </View>
        ) : (
          <FlatList
            data={flatData}
            keyExtractor={item => item.id}
            renderItem={renderItem}
            inverted
            className="flex-1 px-3"
            contentContainerStyle={{ paddingVertical: verticalScale(10) }}
            keyboardShouldPersistTaps="handled"
          />
        )}

        {/* Attachment Sheet */}
        <View className="px-3 py-2">
          <View className="flex-row items-center">
            <View className="flex-1">
              <View className="relative">
                <TextInput
                  value={newMessage}
                  onChangeText={setNewMessage}
                  placeholder="Type a message..."
                  className="rounded-2xl bg-gray-200 px-4 py-2 pl-6 text-[15px] text-black-900"
                  placeholderTextColor={colors.black[900]}
                  onSubmitEditing={handleSendMessage}
                  returnKeyType="send"
                />
              </View>
            </View>
            <TouchableOpacity
              onPress={handleSendMessage}
              disabled={!newMessage.trim()}
              className={`ml-2 px-3 py-2 rounded-2xl ${
                newMessage.trim() ? 'bg-green-500' : 'bg-green-500'
              }`}
            >
              <Send size={18} color="#ffffff" />
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
};

export default Chat;
