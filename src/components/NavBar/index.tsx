import React, { useState } from 'react';
import { View, Text, SafeAreaView, Image, StatusBar } from 'react-native';
import { verticalScale, horizontalScale } from '@/utils/screenSize';
import { colors } from '@/design-system';
import {
  Bell,
  ArrowLeft,
  MapPin,
  Mail,
  Phone,
  XIcon,
} from 'lucide-react-native';
import { Store } from '@/redux/Store/store';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import StackParamList from '@/types/stack';
import { get_all_notification } from '@/services/appServices/serviceCategory';
import { setUnreadCount } from '@/redux/Reducers/unreadSlice';
import { registerOnMessage } from '@/utils/fcmOnMessage';
import { useUserData, useUnreadCount } from '@/utils/reduxVar';
import { getTimezoneMessage } from '@/utils/time_zone';
import InputField from '../TextInput';
import CustomButton from '../Button';
import * as Progress from 'react-native-progress';
import { styles } from './styles';
import { setUserData } from '@/redux/Reducers/userSlice';
import Geolocation from '@react-native-community/geolocation';
import Geocoder from 'react-native-geocoding';
import { HeaderProps } from '@/types/header';
import { clearDataStep } from '@/redux/Reducers/stepSlice';
import { useBottomSheet } from '@/context/BottomSheetContext';
import { clearData } from '@/redux/Reducers/bookingSlice';
import ENV from '@/config/env';
import { useBookingData } from '@/utils/reduxVar';

Geocoder.init(ENV.KEY.API_KEY);

const FixedHeader = ({
  onBack,
  currentStep,
  isHistoryScreen = false,
  isProfileScreen = false,
  searchValue,
  isBookingStarted = false,
  onSearchChange,
  showSearch = false,
  isBooking = false,
}: HeaderProps) => {
  const navigation = useNavigation<NavigationProp<StackParamList>>();
  const userData = useUserData();
  const count_unread = useUnreadCount();
  const time_message = getTimezoneMessage();
  const [more, setMore] = useState<boolean>(false);
  const { openBottomSheet, closeBottomSheet } = useBottomSheet();
  const booking_data = useBookingData();

  const get_Current_Location = () => {
    Geolocation.getCurrentPosition(
      position => {
        const { latitude, longitude } = position.coords;
        console.log('✅ Got location:', latitude, longitude);
        Geocoder.from(latitude, longitude)
          .then(json => {
            const formattedAddress =
              json.results[0]?.formatted_address || 'Unknown location';
            console.log('📍 Address:', formattedAddress);
            Store.dispatch(
              setUserData({
                ...(userData as any),
                address: formattedAddress,
              } as any),
            );
          })
          .catch(error => {
            console.log('Geocoding error:', error);
          });
      },
      error => {
        console.log('Error getting location:', error.message);
      },
      {
        enableHighAccuracy: false,
        timeout: 1000,
      },
    );
  };

  React.useEffect(() => {
    get_Current_Location();
  }, []);

  React.useEffect(() => {
    const fetchAllNotifications = async () => {
      const res = await get_all_notification(''); // first page
      const pagination = res.pagination;
      const backendUnread = pagination.total_count;
      console.log(backendUnread);
      Store.dispatch(setUnreadCount(backendUnread));
    };
    fetchAllNotifications();
  }, []);

  React.useEffect(() => {
    const unsubscribeForeground = registerOnMessage(async remoteMessage => {
      console.log('📩 Foreground FCM:', remoteMessage.data);
      let parsed: any = null;

      // Parse only if body is a string
      if (remoteMessage?.data?.body) {
        try {
          parsed = JSON.parse(remoteMessage.data.body as string);
        } catch (e) {
          console.error('❌ Failed to parse notification body', e);
          return;
        }
      }

      try {
        if (remoteMessage.data) {
          const res = await get_all_notification(''); // first page
          const pagination = res.pagination;
          const backendUnread = pagination.total_count;
          console.log(backendUnread);
          Store.dispatch(setUnreadCount(backendUnread));
        }
      } catch (err) {
        console.error('Failed to fetch unread count:', err);
      }
    });

    return () => {
      unsubscribeForeground();
    };
  }, []);

  const renderTitle = () => {
    if (!currentStep) return null;

    // Get selected category name from userData or booking data
    const selectedCategoryName = booking_data?.category_name;
    const selectedSubcategoryName = booking_data?.subCategory_name;
    const selectedSpecificServiceName = booking_data?.specificService_name;

    // ✅ Dynamic step-based title
    switch (currentStep) {
      case 1:
        return 'Request a Service';
      case 2:
        // ✅ Show selected category name if exists
        return selectedCategoryName;

      case 3:
        return selectedSubcategoryName;

      case 4:
        return selectedSpecificServiceName;

      case 5:
        return 'Location and Timing';

      case 6:
        return 'Available Handyman';

      case 7:
        return 'Booking Details';

      default:
        return 'Request a Service';
    }
  };

  const handleOpen = () => {
    openBottomSheet(
      <View style={{ alignItems: 'center', marginTop: verticalScale(10) }}>
        <View style={{ alignItems: 'center' }}>
          <Text style={styles.h4Red500}>
            Sure you want to cancel your booking?
          </Text>
        </View>
        <View style={styles.bottomSheetInnerView}>
          <CustomButton
            title={`No, Don't Cancel`}
            onPress={closeBottomSheet}
            style={styles.btnCancel}
            textStyle={styles.btnCancelText}
          />
          <CustomButton
            onPress={() => {
              Store.dispatch(clearDataStep());
              navigation.reset({
                index: 0,
                routes: [{ name: 'Tab' }],
              });
              closeBottomSheet();
              Store.dispatch(clearData());
            }}
            title="Yes"
            style={styles.btnCancelYes}
            textStyle={styles.linkWhite100}
          />
        </View>
      </View>,
      ['25%'],
    );
  };

  const defaultImage =
    userData?.social_image ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(
      `${userData?.first_name ?? ''} ${userData?.last_name ?? ''}`,
    )}&background=random`;

  return (
    <SafeAreaView
    // ensure consistent top padding
    >
      <StatusBar barStyle={'light-content'} />
      {/* Top Navigation */}
      {!isHistoryScreen &&
        !isProfileScreen &&
        !isBooking &&
        !isBookingStarted && (
          <View style={[styles.header]}>
            <View style={styles.headerInnerView}>
              <Text style={styles.h3White100}>
                {time_message} {''}
                <Text>{`${userData?.first_name} ${userData?.last_name}`}</Text>
              </Text>
              <View className="relative">
                <CustomButton
                  style={styles.notificationBellBtn}
                  onPress={() => navigation.navigate('notification')}
                  element={<Bell color={colors.secondary[500]} size={20} />}
                  title=""
                />
                {count_unread === 0 ? null : (
                  <View style={styles.countUnreadView}>
                    <Text className="text-white-50 text-[10px] font-semibold">
                      {count_unread}
                    </Text>
                  </View>
                )}
              </View>
            </View>

            {/* Search Bar */}
            {showSearch && (
              <View style={styles.inputView}>
                <InputField
                  placeholder="Search"
                  keyboardType="default"
                  label={''}
                  value={searchValue ?? ''}
                  customStyle={{
                    width: horizontalScale(378),
                  }}
                  onChangeText={(text: string) =>
                    onSearchChange && onSearchChange(text)
                  }
                  onBlur={() => {}}
                />
              </View>
            )}

            {/* Location Row */}
            <View
              className="flex-row gap-2 items-center h-14"
              style={{
                width: horizontalScale(370),
                marginTop: verticalScale(20),
              }}
            >
              <MapPin color="white" size={14} />
              <Text
                style={styles.linkWhite100}
                numberOfLines={more === true ? 0 : 1}
                onPress={() => {
                  setMore(prev => !prev);
                }}
              >
                {userData?.address}
              </Text>
            </View>
          </View>
        )}

      {isBooking && (
        <View style={styles.headerBooking}>
          <View style={styles.headerInnerView}>
            <Text style={styles.h3White100}>
              {time_message} {''}
              <Text>{`${userData?.first_name} ${userData?.last_name}`}</Text>
            </Text>
            <View className="relative">
              <CustomButton
                style={styles.notificationBellBtn}
                onPress={() => navigation.navigate('notification')}
                element={<Bell color={colors.secondary[500]} size={20} />}
                title=""
              />
              {count_unread === 0 ? null : (
                <View style={styles.countUnreadView}>
                  <Text className="text-white-50 text-[10px] font-semibold">
                    {count_unread}
                  </Text>
                </View>
              )}
            </View>
          </View>

          {/* Location Row */}
          <View
            className="flex-row gap-2 items-center h-14"
            style={{
              width: horizontalScale(370),
              marginTop:
                isBooking === true ? verticalScale(0) : verticalScale(20),
            }}
          >
            <MapPin color="white" size={14} />
            <Text
              style={styles.linkWhite100}
              numberOfLines={more === true ? 0 : 1}
              onPress={() => {
                setMore(prev => !prev);
              }}
            >
              {userData?.address}
            </Text>
          </View>
        </View>
      )}

      {isProfileScreen && (
        <View className="p-6" style={styles.headerProfile}>
          <View style={styles.headerProfileInnerView}>
            <Text style={styles.h3White100}>Profile</Text>
            <View className="relative">
              <CustomButton
                style={styles.notificationBellBtn}
                onPress={() => navigation.navigate('notification')}
                element={<Bell color={colors.secondary[500]} size={20} />}
                title=""
              />
              {count_unread === 0 ? null : (
                <View style={styles.countUnreadView}>
                  <Text className="text-white-50 text-[10px] font-semibold">
                    {count_unread}
                  </Text>
                </View>
              )}
            </View>
          </View>
          <View style={styles.profileInfoView}>
            <View style={styles.profileInfoContainer}>
              <View style={styles.profileInfoView}>
                <View style={{ bottom: verticalScale(6) }}>
                  <View style={styles.profileInfoFlex}>
                    <Image
                      source={{ uri: defaultImage }}
                      className="w-14 h-14 rounded-full"
                    />
                    <View style={styles.profileDetailView}>
                      <Text style={styles.h6White100}>
                        {`${userData?.first_name} ${userData?.last_name}`}
                      </Text>
                      <Text style={styles.h6White100}>
                        {userData?.user_type}
                      </Text>
                    </View>
                  </View>
                  <View style={styles.profileContact}>
                    <View style={styles.iconTextFlex}>
                      <Mail size={18} color={colors.white[100]} />
                      <Text style={styles.linkWhite}>{userData?.email}</Text>
                    </View>
                    <View style={styles.iconTextFlex}>
                      <Phone size={18} color={colors.white[100]} />
                      <Text style={styles.linkWhite}>
                        {userData?.contact_number}
                      </Text>
                    </View>
                    <View
                      style={[
                        styles.iconTextFlex,
                        {
                          width: horizontalScale(300),
                        },
                      ]}
                    >
                      <MapPin size={18} color={colors.white[100]} />
                      <Text
                        style={[
                          styles.linkWhite,
                          {
                            width: horizontalScale(280),
                          },
                        ]}
                        numberOfLines={2}
                      >
                        {userData?.address}
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </View>
      )}

      {isHistoryScreen && (
        <View className="p-6" style={styles.historyCard}>
          <View style={styles.historyInnerView}>
            <Text style={styles.h3White100}>Booking History</Text>
            <View className="relative">
              <CustomButton
                style={styles.notificationBellBtn}
                onPress={() => navigation.navigate('notification')}
                element={<Bell color={colors.secondary[500]} size={20} />}
                title=""
              />
              {count_unread === 0 ? null : (
                <View style={styles.countUnreadView}>
                  <Text className="text-white-50 text-[10px] font-semibold">
                    {count_unread}
                  </Text>
                </View>
              )}
            </View>
          </View>
          <View
            style={{ marginTop: verticalScale(30), left: horizontalScale(5) }}
          >
            <Text style={styles.h5White100}>Track All Your Bookings</Text>
          </View>
        </View>
      )}

      {isBookingStarted && (
        <View>
          {currentStep ? (
            <>
              {/* Title */}
              <View
                style={[
                  styles.headerBookingStarted,
                  currentStep > 4 && styles.headerBlank,
                ]}
              >
                <View className="mt-10">
                  <View className="flex-row justify-between">
                    <View className="flex-row">
                      {onBack && (
                        <CustomButton
                          element={<ArrowLeft size={15} />}
                          className="mr-3 w-8 h-8 items-center justify-center bg-gray-200 rounded-full"
                          onPress={onBack}
                          title=""
                        />
                      )}
                      <Text
                        style={[
                          styles.h4White100,
                          currentStep > 4 && styles.h4Black900,
                        ]}
                      >
                        {renderTitle()}
                      </Text>
                    </View>
                    <View>
                      <CustomButton
                        element={<XIcon size={15} color={colors.red[500]} />}
                        className="mr-3 w-8 h-8 items-center justify-center rounded-full"
                        style={{ backgroundColor: colors.red[30] }}
                        title=""
                        onPress={handleOpen}
                      />
                    </View>
                  </View>

                  {currentStep !== 5 &&
                    currentStep !== 6 &&
                    currentStep !== 7 && (
                      <View className="px-8 py-4 mt-4">
                        <View className="flex-row justify-between">
                          {[1, 2, 3, 4].map((step, index) => {
                            const isCompleted = currentStep > step;
                            const isActive = currentStep === step;

                            return (
                              <Progress.Bar
                                key={index}
                                progress={isCompleted || isActive ? 1 : 0}
                                width={70} // Each bar width - adjust as needed
                                color={colors.white[100]}
                                unfilledColor={colors.secondary[10]}
                                borderWidth={0}
                                height={6}
                                borderRadius={10}
                                style={{ marginHorizontal: 3 }}
                                animated
                              />
                            );
                          })}
                        </View>
                      </View>
                    )}
                </View>
              </View>
            </>
          ) : null}

          {/* Location Row */}
        </View>
      )}
    </SafeAreaView>
  );
};

export default FixedHeader;
