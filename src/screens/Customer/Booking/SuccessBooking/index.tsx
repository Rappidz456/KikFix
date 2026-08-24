import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NavigationProp } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { RootSate, Store } from '@/redux/Store/store';
import StackParamList from '@/types/stack';
import { CheckCircle, Calendar, MessageSquare } from 'lucide-react-native';
import CustomButton from '@/components/Button';
import { horizontalScale, verticalScale } from '@/utils/screenSize';
import { colors, typography } from '@/design-system';
import { clearDataStep } from '@/redux/Reducers/stepSlice';
import React from 'react';
import { navigateToScreen } from '@/utils/navigation';
import { clearData } from '@/redux/Reducers/bookingSlice';
import { setFixerData } from '@/redux/Reducers/fixerSlice';
import messaging from '@react-native-firebase/messaging';
import { incrementUnreadCount } from '@/redux/Reducers/chatSlice';
import { useBookingData } from '@/utils/reduxVar';
import numberFormat from '@/utils/numbeformat';

export default function BookingSuccessScreen() {
  const navigation = useNavigation<NavigationProp<StackParamList>>();
  const booking = useBookingData();
  const user_steps = useSelector((state: RootSate) => state.step.step?.steps);
  const customer_data = useSelector(
    (state: RootSate) => state.customer.customer,
  );
  const chat_unread = useSelector(
    (state: RootSate) => state.messages.unreadCounts,
  );
  React.useEffect(() => {
    console.log(user_steps);
    console.log('booking', booking);
    console.log('data', customer_data);
    Store.dispatch(clearDataStep());
  }, []);

  React.useEffect(() => {
    const unsubscribe = messaging().onMessage(async remoteMessage => {
      console.log('Foreground FCM:', remoteMessage);
      let parsed: any = null;

      // Parse only if body is a string
      if (remoteMessage?.data?.body) {
        try {
          parsed = JSON.parse(remoteMessage.data.body as string);
        } catch (e) {
          console.error('Failed to parse notification body', e);
          return;
        }
      }

      if (parsed.booking_id) {
        const bookingId = parsed.booking_id;
        console.log(bookingId);

        Store.dispatch(incrementUnreadCount(bookingId));
      }
    });
    return unsubscribe;
  }, []);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.white[100] }}>
      <ScrollView
        contentContainerStyle={{
          paddingBottom: verticalScale(40),
        }}
        className="bg-white-100 p-5"
      >
        <View
          className="items-center"
          style={{
            marginTop: Platform.OS === 'android' ? verticalScale(10) : 0,
          }}
        >
          {/* Main Card */}
          <View>
            {/* Header */}
            <View className="items-center">
              <CheckCircle
                size={64}
                color={colors.secondary[500]}
                className="mx-auto mb-4"
              />
              <Text
                className="text-center mb-1 mt-3"
                style={{
                  ...typography.h1,
                  color: colors.secondary[500],
                }}
              >
                Booking Confirmed!
              </Text>
              <Text
                className="text-center mb-6"
                style={{
                  ...typography.body,
                  color: colors.gray[600],
                }}
              >
                Your handyman service has been successfully booked.
              </Text>
            </View>

            {/* Service Details */}
            <View className="bg-gray-50 rounded-lg p-4 mb-6 border border-gray-200">
              <DetailRow label="Service" value={booking?.name || 'N/A'} />
              <DetailRow
                label="Handyman"
                value={booking?.provider_name || 'N/A'}
              />
              <DetailRow
                label="Date & Time"
                value={`${booking?.date || ''}  ${booking?.fromTime || ''} - ${
                  booking?.toTime
                }`}
              />
              <DetailRow
                label="Total Cost"
                value={`$${numberFormat(booking?.final_price as string) || 0}`}
                bold
              />
            </View>

            {/* Status Badge */}

            {/* Stay Connected */}
            <View className="bg-blue-50 rounded-lg p-4 mb-6 border border-blue-200">
              <Text
                className="mb-3"
                style={{
                  ...typography.link,
                  color: colors.black[900],
                }}
              >
                Stay Connected
              </Text>
              <View className="flex-row justify-between">
                <CustomButton
                  className="flex-1 items-center py-3 mx-1 bg-white rounded-lg border border-gray-200"
                  onPress={() => {
                    Store.dispatch(
                      setFixerData({
                        profile_image: booking?.profile_image,
                        fixer_id: booking?.fixer_id,
                        fixer_name: `${booking?.provider_name}`,
                        booking_id: booking?.booking_id,
                      }),
                    );
                    console.log(booking);
                    navigateToScreen(navigation, 'chat');
                  }}
                  element={<MessageSquare size={20} />}
                  title="Chat"
                  textStyle={{
                    ...typography.h6,
                    color: colors.gray[600],
                  }}
                />
                {chat_unread[customer_data?.booking_id as string] > 0 && (
                  <View className="absolute -top-2 -right-2 bg-green-500 rounded-full w-5 h-5 flex items-center justify-center">
                    <Text
                      style={{
                        color: 'white',
                        fontSize: 10,
                        fontWeight: 'bold',
                      }}
                    >
                      {chat_unread[customer_data?.booking_id as string]}
                    </Text>
                  </View>
                )}
              </View>
              <Text
                className="mt-4 text-center"
                style={{
                  ...typography.h6,
                  color: colors.gray[600],
                }}
              >
                Connect with {booking?.name || 'your provider'} anytime
              </Text>
            </View>

            {/* What's Next */}
            <View className="bg-blue-50 rounded-lg p-5 mb-6 gap-1">
              <Text
                className="mb-2"
                style={{
                  ...typography.h6,
                  color: colors.black[900],
                }}
              >
                What's Next?
              </Text>
              <Text
                className="text-sm"
                style={{
                  ...typography.bodyXs,
                  color: colors.gray[600],
                }}
              >
                • {booking?.name || 'Your handyman'} will arrive at your
                location
              </Text>
              <Text
                className="text-sm"
                style={{
                  ...typography.bodyXs,
                  color: colors.gray[600],
                }}
              >
                • You'll receive real-time updates
              </Text>
              <Text
                className="text-sm text-gray-500"
                style={{
                  ...typography.bodyXs,
                  color: colors.gray[600],
                }}
              >
                • Chat, call, or video call if needed
              </Text>
              <Text
                className="text-sm text-gray-500"
                style={{
                  ...typography.bodyXs,
                  color: colors.gray[600],
                }}
              >
                • Rate the service when completed
              </Text>
            </View>

            {/* Additional Actions */}
            <TouchableOpacity
              className="mb-3"
              style={{
                ...typography.h6,
                backgroundColor: colors.white[100],
                paddingVertical: verticalScale(12),
                borderRadius: 8,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                gap: horizontalScale(8),
                borderWidth: 1,
                borderColor: colors.gray[100],
              }}
              onPress={() => navigateToScreen(navigation, 'booking_calendar')}
            >
              <Calendar size={16} />
              <Text className="text-gray-700">View Calendar</Text>
            </TouchableOpacity>

            <TouchableOpacity
              className=""
              style={{
                ...typography.h6,
                backgroundColor: colors.white[100],
                paddingVertical: verticalScale(12),
                borderRadius: 8,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                gap: horizontalScale(8),
                borderWidth: 1,
                borderColor: colors.gray[100],
              }}
              onPress={() => {
                Store.dispatch(clearDataStep());
                Store.dispatch(clearData());
                console.log('user', user_steps);
                navigateToScreen(navigation, 'Tab');
              }}
            >
              <Text className="text-gray-700 text-center">Back to Home</Text>
            </TouchableOpacity>
          </View>

          {/* Emergency Contact */}
          <View className="w-full max-w-md p-4 mt-4 bg-red-50 border border-red-200 rounded-xl">
            <View className="flex-row justify-between items-center">
              <View>
                <Text className="font-medium text-red-900">Need Help?</Text>
                <Text className="text-sm text-red-700">
                  24/7 KikFix support
                </Text>
              </View>
              <TouchableOpacity className="px-3 py-1 rounded-lg border border-red-300">
                <Text className="text-red-600 text-sm">Call Support</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function DetailRow({
  label,
  value,
  bold,
}: {
  label: string;
  value: string;
  bold?: boolean;
}) {
  return (
    <View className="flex-row justify-between mb-2">
      <Text
        style={{
          ...typography.link,
          color: colors.gray[600],
        }}
      >
        {label}
      </Text>
      <Text
        className={`text-sm ${bold ? 'font-bold' : ''}`}
        style={{
          ...typography.bodyXs,
          color: colors.gray[600],
        }}
      >
        {value}
      </Text>
    </View>
  );
}
