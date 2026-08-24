import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Image,
  Platform,
  KeyboardAvoidingView,
  ActivityIndicator,
} from 'react-native';
import {
  Clock,
  MapPin,
  MessageSquare,
  Calendar,
  Mail,
  Plus,
  CheckSquare,
  Square,
  CheckIcon,
} from 'lucide-react-native';
import { colors, typography } from '@/design-system';
import { horizontalScale, verticalScale } from '@/utils/screenSize';
import CustomButton from '../Button';
import { BookingFormProps } from '@/types/location';
import { getUrgencyColor } from '@/utils/urgent';
import { navigateToScreen } from '@/utils/navigation';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import StackParamList from '@/types/stack';
import { useBookingData } from '@/utils/reduxVar';
import { styles } from './styles';
import { useCreditCard } from '@/hooks/useCreditCardData';
import { Store } from '@/redux/Store/store';
import { setBookingData } from '@/redux/Reducers/bookingSlice';
import numberFormat from '@/utils/numbeformat';
import { time_duration } from '@/utils/timeUtil';

function BookingForm({
  location,
  timing,
  onNext,
  setPaymentMethod,
  paymentMethod,
  contactPreference,
  setContactPreference,
  specialInstructions,
  setSpecialInstructions,
  loadings = false,
}: BookingFormProps) {
  const [acceptTerms, setAcceptTerms] = useState(false);
  const navigation = useNavigation<NavigationProp<StackParamList>>();
  const booking_data = useBookingData();
  const { fetchCardList, cards, loading } = useCreditCard();

  React.useEffect(() => {
    fetchCardList();
    console.log('Booking_Data found in confirmation', booking_data);
  }, []);

  function calculateDurationBlock(fromTime: string, toTime: string) {
    if (!fromTime || !toTime) return { min: 0, max: 0 };

    const [fromH, fromM] = fromTime.split(':').map(Number);
    const [toH, toM] = toTime.split(':').map(Number);

    let fromMinutes = fromH * 60 + fromM;
    let toMinutes = toH * 60 + toM;

    // handle next-day case
    if (toMinutes < fromMinutes) {
      toMinutes += 24 * 60;
    }

    const durationHours = (toMinutes - fromMinutes) / 60;

    const min = Math.floor(durationHours) - 1;
    const max = min + 1;

    return { min, max };
  }

  const isValid =
    Boolean(contactPreference) &&
    Boolean(paymentMethod) &&
    Boolean(acceptTerms);

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        className="flex-1 bg-white p-6"
        contentContainerStyle={styles.scrollContainer} // add bottom space
        keyboardShouldPersistTaps="handled"
      >
        {/* Service Summary */}
        <View
          className="rounded-xl p-4 mb-6 border "
          style={styles.secondary5With500Border}
        >
          <View className="flex-row justify-between items-center">
            <View>
              <Text style={styles.h4Secondary500}>{booking_data?.name}</Text>
              <Text style={styles.bodySmallSecondary500}>
                with {booking_data?.provider_name}
              </Text>
            </View>
            <Image
              source={{
                uri: booking_data?.profile_image,
              }}
              className="w-12 h-12 rounded-full"
            />
          </View>

          {location && (
            <View className="flex-row mb-2 mt-3">
              <MapPin
                size={16}
                color={colors.secondary[500]}
                style={{ top: verticalScale(3) }}
              />
              <Text style={styles.addressStyle}>{location.address}</Text>
            </View>
          )}

          {timing && (
            <View className="flex-row items-center flex-wrap">
              <View className="flex-row items-center mr-4">
                <Calendar size={16} color={colors.secondary[500]} />
                <Text style={styles.bodyXsSecondary500Left}>{timing.date}</Text>
              </View>
              <View className="flex-row items-center mr-4">
                <Clock size={16} color={colors.secondary[500]} />
                <Text style={styles.bodyXsSecondary500Left}>
                  {timing.timeSlot.from} - {timing.timeSlot.to}
                </Text>
              </View>
              <View
                style={[
                  styles.urgencyBadge,
                  {
                    backgroundColor: getUrgencyColor(timing.urgency as string),
                  },
                ]}
              >
                <Text style={styles.linkWhite100}>{timing.urgency}</Text>
              </View>
            </View>
          )}
        </View>

        {/* Communication Preferences */}
        <View className="bg-white rounded-xl p-4 mb-6 border border-gray-200">
          <Text
            className="mb-4"
            style={{ ...typography.h6, color: colors.black[900] }}
          >
            How would you like to be contacted?
          </Text>
          <View className="flex-row items-center justify-around">
            {[
              { value: 'message', label: 'Message', icon: MessageSquare },
              { value: 'email', label: 'Email', icon: Mail },
            ].map(option => {
              const Icon = option.icon;
              return (
                <CustomButton
                  id={option.value}
                  style={[
                    styles.contactMethodBtn,
                    {
                      borderColor:
                        contactPreference === option.value
                          ? colors.secondary[500]
                          : '#d1d5db', // green-500 / gray-300
                      backgroundColor:
                        contactPreference === option.value
                          ? colors.secondary[5]
                          : '#ffffff', // green-50 / white
                    },
                  ]}
                  onPress={() => setContactPreference(option.value as any)}
                  element={
                    <Icon
                      size={20}
                      color={
                        contactPreference === option.value
                          ? colors.secondary[500]
                          : '#6b7280' // green-500 / gray-500
                      }
                    />
                  }
                  title={option.label}
                  textStyle={{
                    ...typography.link,
                    marginTop: verticalScale(9), // mt-2
                    color:
                      contactPreference === option.value
                        ? '#047857'
                        : '#374151', // text-green-700 / text-gray-700
                    fontWeight:
                      contactPreference === option.value ? '500' : '400',
                  }}
                />
              );
            })}
          </View>
        </View>

        <View className="bg-white rounded-xl p-4 mb-6 border border-gray-200">
          <View className="flex-row justify-between items-center mb-8">
            <Text style={{ ...typography.h6, color: colors.black[900] }}>
              Select Payment Method
            </Text>
            {/* Plus button to add new credit card */}
            <CustomButton
              style={styles.creditBtn}
              onPress={() => {
                navigateToScreen(navigation, 'add_card');
              }}
              title="Add new Card"
              textStyle={styles.linkWhite100}
              element={<Plus size={16} color={colors.white[100]} />}
            />
          </View>
          {loading ? (
            <ActivityIndicator color={colors.secondary[500]} size={30} />
          ) : (
            cards.map(option => {
              const isSelected = paymentMethod === option.id;
              return (
                <TouchableOpacity
                  key={option.id}
                  activeOpacity={0.8}
                  onPress={() => {
                    setPaymentMethod(option.id);
                    Store.dispatch(
                      setBookingData({
                        ...booking_data,
                        payment_id: option.id,
                      }),
                    );
                    console.log(booking_data);
                  }}
                  className={`bg-white rounded-xl p-4 mb-4 border flex-row ${
                    isSelected ? 'border-green-700' : 'border-gray-200'
                  }`}
                >
                  <View className="flex-row-reverse items-center gap-6">
                    {/* Left: Icon + Details */}
                    <View className="flex-row items-center justify-center">
                      <Image
                        source={{
                          uri:
                            option.image ||
                            'https://img.icons8.com/color/48/000000/bank-card-back-side.png',
                        }}
                        style={{ width: 40, height: 24, resizeMode: 'contain' }}
                      />
                      <View className="ml-3">
                        <Text style={styles.bodySmallBlack900}>
                          {option.name}
                        </Text>

                        <Text style={styles.bodyXsBlack600Top}>
                          **** **** **** {option.last4}
                        </Text>
                      </View>
                    </View>

                    {/* Right: Checkbox */}
                    <View>
                      {isSelected ? (
                        <CheckSquare size={22} color={colors.secondary[500]} />
                      ) : (
                        <Square size={22} color={colors.gray[500]} />
                      )}
                    </View>
                  </View>
                </TouchableOpacity>
              );
            })
          )}
        </View>

        {/* Special Instructions */}
        <View className="bg-white rounded-xl p-4 mb-6 border border-gray-200">
          <Text
            className="mb-4"
            style={{ ...typography.h6, color: colors.black[900] }}
          >
            Special Instructions (Optional)
          </Text>
          <TextInput
            placeholder="Any specific details, access instructions, or special requirements..."
            value={specialInstructions}
            placeholderTextColor={colors.black[100]}
            onChangeText={setSpecialInstructions}
            multiline
            numberOfLines={4}
            className="border border-gray-50 text-black-900 rounded-md px-3 h-24 bg-gray-50 text-body-small"
          />
          <Text className="mt-2" style={styles.bodyXsGray500}>
            Include any relevant details like gate codes, parking instructions,
            or specific areas to focus on.
          </Text>
        </View>

        <View className="bg-white rounded-xl p-4 mb-6 border border-gray-200">
          <Text
            className="mb-4"
            style={{ ...typography.h6, color: colors.black[900] }}
          >
            Estimated Cost
          </Text>
          <View style={{ gap: verticalScale(10) }}>
            <View
              style={{ flexDirection: 'row', justifyContent: 'space-between' }}
            >
              <Text style={{ ...typography.link, color: colors.black[900] }}>
                Service Rate:
              </Text>
              <Text style={{ ...typography.link, color: colors.black[900] }}>
                ${numberFormat(booking_data?.price as string)}/
                {booking_data?.charged_type === 'hourly' ? 'hr' : 'Fixed'}
              </Text>
            </View>
            <View
              style={{ flexDirection: 'row', justifyContent: 'space-between' }}
            >
              <Text style={{ ...typography.link, color: colors.black[900] }}>
                Estimated Duration
              </Text>
              {booking_data?.min_duration === null &&
              booking_data.max_duration === null ? (
                <Text style={{ ...typography.link, color: colors.black[900] }}>
                  {(() => {
                    const { min, max } = calculateDurationBlock(
                      booking_data?.fromTime as string,
                      booking_data?.toTime as string,
                    );
                    return `${min}-${max} hours`;
                  })()}
                </Text>
              ) : (
                <Text style={{ ...typography.link, color: colors.black[900] }}>
                  {booking_data?.min_duration}-{booking_data?.max_duration}{' '}
                  hours
                </Text>
              )}
            </View>
            <View
              style={{ flexDirection: 'row', justifyContent: 'space-between' }}
            >
              <Text style={{ ...typography.link, color: colors.black[900] }}>
                Equipment Charges
              </Text>
              <Text style={{ ...typography.link, color: colors.black[900] }}>
                $
                {booking_data?.equipment === 'yes'
                  ? numberFormat(booking_data?.equipment_charges as string)
                  : 0}
              </Text>
            </View>
            <View style={{ alignItems: 'center' }}>
              <View
                style={{
                  height: verticalScale(0.5),
                  borderWidth: 0.5,
                  width: horizontalScale(350),
                }}
              />
            </View>
            <View
              style={{ flexDirection: 'row', justifyContent: 'space-between' }}
            >
              <Text style={{ ...typography.h5, color: colors.black[900] }}>
                Total Charges
              </Text>
              <Text style={{ ...typography.h5, color: colors.black[900] }}>
                $
                {booking_data?.equipment === 'yes'
                  ? booking_data.charged_type === 'hourly'
                    ? numberFormat(
                        Number(
                          time_duration(
                            booking_data?.fromTime as string,
                            booking_data?.toTime as string,
                          ),
                        ) *
                          Number(booking_data?.price) +
                          Number(booking_data?.equipment_charges),
                      )
                    : numberFormat(
                        Number(booking_data?.price) +
                          Number(booking_data?.equipment_charges),
                      )
                  : booking_data?.equipment === 'no'
                  ? booking_data.charged_type === 'hourly'
                    ? numberFormat(
                        Number(
                          time_duration(
                            booking_data?.fromTime as string,
                            booking_data?.toTime as string,
                          ),
                        ) * Number(booking_data?.price),
                      )
                    : numberFormat(Number(booking_data?.price))
                  : null}
              </Text>
            </View>
          </View>
        </View>

        {/* Terms and Conditions */}
        <View className="bg-white rounded-xl p-4 mb-6 border border-gray-200">
          <View className="flex-row items-start">
            <CustomButton
              onPress={() => {
                setAcceptTerms(!acceptTerms);
              }}
              style={[
                styles.termsCheckBox,
                {
                  borderColor: acceptTerms
                    ? colors.secondary[500]
                    : colors.gray[500],
                  backgroundColor: acceptTerms
                    ? colors.secondary[500]
                    : 'transparent',
                },
              ]}
              element={
                acceptTerms ? (
                  <CheckIcon size={14} color={colors.white[100]} />
                ) : null
              }
              title=""
            />

            <View className="flex-1">
              <Text style={styles.bodyXsGray600}>
                I agree to the{' '}
                <Text className="text-green-600">Terms of Service</Text> and{' '}
                <Text className="text-green-600">Privacy Policy</Text>
              </Text>
              <Text className="mt-1" style={styles.bodyXsGray600}>
                By proceeding, you agree to our terms and authorize the selected
                handyman to contact you.
              </Text>
            </View>
          </View>
        </View>
        {/* Submit Button */}
        <CustomButton
          className={`w-full py-3 rounded-md items-center justify-center`}
          onPress={onNext}
          title={loadings ? 'Booking...' : 'Confirm Booking'}
          disabled={!isValid}
          style={[styles.btn, !isValid && styles.btnDisabled]}
          textStyle={styles.h6White100}
        />

        <Text className="text-center text-xs text-gray-500 mt-3">
          You'll receive a confirmation and the handyman's contact details
          shortly.
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

export default BookingForm;
