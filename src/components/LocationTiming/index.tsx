import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Platform,
  KeyboardAvoidingView,
  ActivityIndicator,
} from 'react-native';
import React, { useRef, useState } from 'react';
import { Calendar, Home, Navigation, Plus, X } from 'lucide-react-native';
import Select from '../Dropdown';
import { colors, typography } from '@/design-system';
import { Store } from '@/redux/Store/store';
import 'react-native-get-random-values';
import ENV from '@/config/env';
import Geocoder from 'react-native-geocoding';
import { setBookingData } from '@/redux/Reducers/bookingSlice';
import { urgencyOptions } from '@/json/timings';
import CustomButton from '../Button';
import {
  generateDates,
  generateTimeOptions,
  formatDate,
} from '@/utils/format_time';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import moment from 'moment';
import { parse } from 'date-fns';
import { useBookingData, useSelectedUrgencyId } from '@/utils/reduxVar';
import { styles } from './styles';
import { getCalculatedToTime } from '@/utils/timeUtil';
import { fontScale, horizontalScale, verticalScale } from '@/utils/screenSize';
import { useManageAddresses } from '@/hooks/useManageAddress';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import StackParamList from '@/types/stack';
import { useBottomSheet } from '@/context/BottomSheetContext';
import sortByCreatedAt from '@/utils/sort';
import UrgencyOptionButton from '../UrgentOptionBtn';
import UpdatedAddress from '../AddressList';

Geocoder.init(ENV.KEY.API_KEY as string);

const LocationTimingStep = ({
  onNext,
}: {
  jobSize: any;
  onBack: () => void;
  onNext: (data: any) => void;
}) => {
  const booking_data = useBookingData();
  const selected_urgenct_id = useSelectedUrgencyId();

  // Initialize state from Redux store
  const [selectedUrgency, setSelectedUrgency] = useState<string | null>(
    booking_data?.selected_urgency_id || null,
  );
  const [customAddress, setCustomAddress] = useState(
    booking_data?.address || '',
  );
  const [date, setDate] = useState<string>(booking_data?.date || '');
  const [fromTime, setFromTime] = useState<string>(
    (booking_data?.fromTime as string) || '',
  );
  const [toTime, setToTime] = useState<string>(
    (booking_data?.toTime as string) || '',
  );
  const [error, setError] = useState<string>('');
  const [toolsOption, setToolsOption] = useState<'yes' | 'no' | null>(
    (booking_data?.equipment as any) || null,
  );
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);

  const placesRef = useRef<any>(null);
  const { openBottomSheet, closeBottomSheet } = useBottomSheet();

  const navigation = useNavigation<NavigationProp<StackParamList>>();

  const {
    addresses: dummyAddresses,
    fetchAddressList,
    loading,
  } = useManageAddresses();

  // Sync local state with Redux when booking_data changes
  React.useEffect(() => {
    if (booking_data) {
      if (
        booking_data.selected_urgency_id &&
        booking_data.selected_urgency_id !== selectedUrgency
      ) {
        setSelectedUrgency(booking_data.selected_urgency_id);
      }
      if (booking_data.date && booking_data.date !== date) {
        setDate(booking_data.date);
      }
      if (booking_data.fromTime && booking_data.fromTime !== fromTime) {
        setFromTime(booking_data.fromTime as string);
      }
      if (booking_data.toTime && booking_data.toTime !== toTime) {
        setToTime(booking_data.toTime as string);
      }
      if (booking_data.equipment && booking_data.equipment !== toolsOption) {
        setToolsOption(booking_data.equipment as any);
      }
      if (booking_data.address && booking_data.address !== customAddress) {
        setCustomAddress(booking_data.address);
      }
    }
  }, [booking_data]);

  React.useEffect(() => {
    if (booking_data?.address) {
      setCustomAddress(booking_data.address as string);
      placesRef.current?.setAddressText(booking_data.address);
    }
  }, [booking_data?.address]);

  React.useEffect(() => {
    if (booking_data?.duration && fromTime) {
      const calculatedToTime = getCalculatedToTime(
        fromTime,
        booking_data?.duration as string,
      );
      setToTime(calculatedToTime);

      Store.dispatch(
        setBookingData({
          ...booking_data,
          fromTime,
          toTime: calculatedToTime,
        }),
      );
    }
  }, [fromTime]);

  React.useEffect(() => {
    fetchAddressList();
    console.log(booking_data);
  }, []);

  // Set initial address when addresses load
  React.useEffect(() => {
    if (dummyAddresses.length > 0) {
      // If we already have a selected address in Redux, use that
      if (booking_data?.selected_address_id) {
        const savedAddr = dummyAddresses.find(
          addr => addr.id === booking_data.selected_address_id,
        );
        if (savedAddr) {
          updateAddressInRedux(savedAddr);
          return;
        }
      }

      // Otherwise use the latest address
      const sorted = [...dummyAddresses].sort((a, b) => {
        const dateA = a?.updated_at ? new Date(a.updated_at).getTime() : 0;
        const dateB = b?.updated_at ? new Date(b.updated_at).getTime() : 0;
        return dateB - dateA; // newest first
      });

      const latest = sorted[0];
      updateAddressInRedux(latest);
    }
  }, [dummyAddresses]);

  const data = generateDates();
  const timeOptions = generateTimeOptions();

  const showDatePicker = () => setDatePickerVisibility(true);
  const hideDatePicker = () => setDatePickerVisibility(false);

  const updateAddressInRedux = (address: any) => {
    if (!address) return;

    const fullAddress = [
      address.address,
      address.postal_code,
      address.address_type,
    ]
      .filter(Boolean)
      .join(', ');

    Store.dispatch(
      setBookingData({
        ...booking_data,
        latitude: address.lat,
        longitude: address.long,
        address: fullAddress,
        selected_address_id: address.id,
      }),
    );
  };

  const handleSelectAddress = (address: any) => {
    updateAddressInRedux(address);
    closeBottomSheet();
  };

  const getSelectedAddress = () => {
    if (!booking_data?.selected_address_id || !dummyAddresses.length)
      return null;
    return dummyAddresses.find(
      addr => addr.id === booking_data.selected_address_id,
    );
  };

  const selectedAddress = getSelectedAddress();

  const summaryAddress = selectedAddress
    ? `${selectedAddress.address}, ${selectedAddress.postal_code}`
    : typeof customAddress === 'string' && customAddress.trim()
    ? customAddress
    : typeof booking_data?.address === 'string' && booking_data.address.trim()
    ? booking_data.address
    : '';

  const handleConfirm = (selectedDate: Date) => {
    const formattedDate = moment(selectedDate).format('DD-MM-YYYY');
    setDate(formattedDate);

    Store.dispatch(
      setBookingData({
        ...booking_data,
        date: formattedDate,
      }),
    );

    hideDatePicker();
  };

  // Validation function for time comparison
  const validateTimeRange = (from: string, to: string): boolean => {
    if (!from || !to) return true; // No error if either is empty

    const [fromH, fromM] = from.split(':').map(Number);
    const [toH, toM] = to.split(':').map(Number);

    return fromH < toH || (fromH === toH && fromM < toM);
  };

  // Use current values from state or fallback to Redux
  const currentUrgency = selectedUrgency || booking_data?.selected_urgency_id;
  const currentDate = date || booking_data?.date;
  const currentFromTime = fromTime || booking_data?.fromTime || '';
  const currentToTime = toTime || booking_data?.toTime || '';

  const isDisabled =
    !currentUrgency ||
    !summaryAddress ||
    !currentDate ||
    !toolsOption ||
    Boolean(error) ||
    (booking_data?.serve === 'Custom Hours'
      ? !currentFromTime || !currentToTime
      : booking_data?.service_detail_id
      ? !currentFromTime
      : !currentFromTime || !currentToTime);

  const validateAndProceed = () => {
    const currentUrgency = selectedUrgency || booking_data?.selected_urgency_id;
    const currentAddress = summaryAddress;
    const currentDate = booking_data?.date || date;
    const currentFromTime = fromTime || booking_data?.fromTime;

    let currentToTime: string | null | number | undefined = null;

    if (booking_data?.serve === 'Custom Hours') {
      currentToTime = toTime || booking_data?.toTime || '';
    } else if (booking_data?.duration && currentFromTime) {
      currentToTime = getCalculatedToTime(
        currentFromTime as string,
        booking_data?.duration as string,
      );
    } else {
      currentToTime = toTime || booking_data?.toTime || '';
    }

    if (!currentUrgency) return setError('Please select the urgency level.');
    if (!toolsOption)
      return setError('Please select whether the fixer should bring tools.');
    if (!currentAddress) return setError('Please provide a service address.');
    if (!currentDate) return setError('Please select a preferred date.');
    if (!currentFromTime || !currentToTime)
      return setError('Please select a valid time.');

    // Final validation check
    const isValidTimeRange = validateTimeRange(
      currentFromTime as string,
      currentToTime as string,
    );
    if (!isValidTimeRange) {
      return setError('"From" time must be earlier than "To" time.');
    }

    setError('');
    Store.dispatch(
      setBookingData({
        ...booking_data,
        date: currentDate,
        fromTime: currentFromTime,
        toTime: currentToTime,
        urgency_level: currentUrgency,
        selected_urgency_id: currentUrgency,
        address: currentAddress,
        equipment: toolsOption,
      }),
    );
    onNext({});
  };

  const onPressUrgencyOption = (id: string) => {
    setSelectedUrgency(id);
    // Determine new date based on urgency
    let newDate: string | null = null;
    if (id === 'urgent') {
      const today = new Date();
      today.setDate(today.getDate()); // urgent = next day
      newDate = moment(today).format('DD-MM-YYYY');
      setDate(newDate);
      setFromTime('');
      Store.dispatch(
        setBookingData({
          ...booking_data,
          selected_urgency_id: id,
          urgency_level: id,
          date: newDate as any,
        }),
      );
    } else {
      // For standard or low, clear the date
      // First set from time null and disable the select your time dropdown
      newDate = null;
      setDate('');
      setFromTime('');
      setToTime('');
      Store.dispatch(
        setBookingData({
          ...booking_data,
          selected_urgency_id: id,
          urgency_level: id,
          date: newDate as any,
          fromTime: '',
          toTime: '',
        }),
      );
    }
  };

  const handleSheet = () => {
    const sortedAddresses = sortByCreatedAt(dummyAddresses);
    openBottomSheet(
      <View style={{ flex: 1 }}>
        <View style={{ alignSelf: 'flex-end', marginBottom: verticalScale(20) }}>
          <TouchableOpacity
            onPress={() => closeBottomSheet()}
            style={{
              height: verticalScale(35),
              width: horizontalScale(35),
              borderRadius: 30,
              backgroundColor: colors.secondary[500],
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={fontScale(18)} color={colors.white[100]} />
          </TouchableOpacity>
        </View>

        {/* Header */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: verticalScale(10),
            bottom: verticalScale(10),
          }}
        >
          <Text style={{ ...typography.h5, color: colors.black[900] }}>
            Select Address
          </Text>
          <CustomButton
            onPress={() => {
              closeBottomSheet();
              navigation.navigate('addAddress', { step: 5 });
            }}
            title="Add"
            element={<Plus size={fontScale(17)} color={colors.white[100]}/>}
            textStyle={{ ...typography.h6, color: colors.white[100] }}
            style={styles.addNewBtn}
          />
        </View>

        {/* Address List */}
        <View>
          {sortedAddresses.map(address => {
            const isSelected =
              selectedAddress?.id === address.id ||
              booking_data?.selected_address_id === address.id;

            return (
              <TouchableOpacity
                key={address.id}
                activeOpacity={0.8}
                className={`flex-row items-center p-3 mb-3 rounded-2xl border ${
                  isSelected
                    ? 'bg-green-50 border-green-500'
                    : 'bg-white border-gray-300'
                }`}
                onPress={() => handleSelectAddress(address)}
              >
                <View className="w-10 h-10 rounded-full bg-gray-100 items-center justify-center mr-3">
                  <Home size={fontScale(20)} color={colors.gray[600]} />
                </View>
                <View className="flex-1">
                  <Text style={styles.linkBlack600}>
                    {address.address_type}
                  </Text>
                  <Text style={styles.bodyXsBlack900}>
                    {address.address}, {address.postal_code}
                  </Text>
                </View>
                {isSelected && (
                  <View className="w-6 h-6 rounded-full bg-green-500 items-center justify-center">
                    <Text style={{ color: colors.white[100], fontSize: 12 }}>
                      ✓
                    </Text>
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Add new address button */}
        <View
          style={{ alignItems: 'center', marginTop: verticalScale(15) }}
        ></View>
      </View>,
      ['65%'],
    );
  };

  // Check if service summary should be shown
  const shouldShowServiceSummary = () => {
    const hasUrgency = currentUrgency && currentUrgency.trim() !== '';
    const hasAddress = summaryAddress && summaryAddress.trim() !== '';
    const hasDate = currentDate && currentDate.trim() !== '';
    const hasToolsOption = toolsOption !== null;

    if (booking_data?.serve === 'Custom Hours') {
      return (
        hasUrgency &&
        hasAddress &&
        hasDate &&
        hasToolsOption &&
        currentFromTime &&
        currentToTime &&
        !error
      );
    } else if (booking_data?.service_detail_id) {
      return (
        hasUrgency &&
        hasAddress &&
        hasDate &&
        hasToolsOption &&
        currentFromTime &&
        !error
      );
    } else {
      return (
        hasUrgency &&
        hasAddress &&
        hasDate &&
        hasToolsOption &&
        currentFromTime &&
        currentToTime &&
        !error
      );
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}
    >
      <ScrollView className="bg-gray-50" keyboardShouldPersistTaps="handled">
        <View className="p-6">
          <View
            className="flex-col gap-6 rounded-xl border p-4 mb-6"
            style={styles.secondary5005}
          >
            <View className="flex-row items-center justify-between">
              <View>
                <Text style={styles.h5Secondary500}>{booking_data?.name}</Text>
                {booking_data?.serve && (
                  <Text style={styles.bodySmall500}>{booking_data?.serve}</Text>
                )}
              </View>
              <View className="text-right">
                <Text className="text-sm text-green-700">Step 4 of 4</Text>
                <View className="w-16 h-1 bg-green-300 rounded-full mt-1">
                  <View className="w-full h-full bg-green-700 rounded-full"></View>
                </View>
              </View>
            </View>
          </View>

          <View className="mb-6">
            <Text className="mb-3" style={styles.textStyle}>
              How urgent is this service?
            </Text>
            <View className="items-center">
              <View className="flex-row flex-wrap gap-20">
                {urgencyOptions.map(option => {
                  const isSelected =
                    selectedUrgency === option.id ||
                    selected_urgenct_id === option.id;
                  return (
                    <UrgencyOptionButton
                      key={option.id}
                      option={option}
                      isSelected={isSelected}
                      onPress={() => onPressUrgencyOption(option.id)}
                    />
                  );
                })}
              </View>
            </View>
          </View>

          <View className="">
            <Text className="mb-3" style={styles.textStyle}>
              Service Location
            </Text>
            {loading ? (
              <ActivityIndicator size={30} color={colors.secondary[500]} />
            ) : selectedAddress ? (
              <>
                <UpdatedAddress
                  selectedAddress={selectedAddress}
                  onPress={handleSheet}
                  handleSheet={handleSheet}
                  title="Change"
                />
              </>
            ) : (
              <View
                style={{ alignItems: 'center', marginTop: verticalScale(10) }}
              >
                <CustomButton
                  onPress={() => navigation.navigate('manage_address')}
                  title="Add Address"
                  textStyle={{ ...typography.h6, color: colors.white[100] }}
                  style={styles.btnChoose}
                />
              </View>
            )}
          </View>

          <View className="flex-col mb-4 mt-5">
            <Text style={styles.linkBlack600}>Preferred Date</Text>
            <CustomButton
              style={styles.calendarBtn}
              disabled={
                selectedUrgency === 'urgent' ||
                booking_data?.selected_urgency_id === 'urgent'
              }
              title={
                booking_data?.date
                  ? formatDate(
                      parse(booking_data.date, 'dd-MM-yyyy', new Date()),
                    )
                  : date
                  ? formatDate(date)
                  : 'Select a date'
              }
              onPress={showDatePicker}
              textStyle={{
                color:
                  date || booking_data?.date
                    ? colors.black[900]
                    : colors.gray[500],
              }}
              element={<Calendar size={20} color={colors.gray[600]} />}
            />
          </View>

          {booking_data?.serve === 'Custom Hours' ? (
            <View className="mb-6">
              <Text className="mb-2" style={styles.textStyle}>
                Preferred Time
              </Text>

              <View className="flex-row gap-3">
                <View className="flex-1">
                  <Text className="mb-1" style={styles.linkBlack600}>
                    From
                  </Text>
                  <Select
                    items={timeOptions}
                    dropdownStyle={styles.dropdownStyle}
                    selectedValue={
                      booking_data?.fromTime !== undefined &&
                      booking_data?.fromTime !== null
                        ? String(booking_data.fromTime)
                        : fromTime !== undefined && fromTime !== null
                        ? String(fromTime)
                        : undefined
                    }
                    onValueChange={(value: string) => {
                      setFromTime(value);
                      Store.dispatch(
                        setBookingData({
                          ...booking_data,
                          fromTime: value,
                        }),
                      );
                      if ((booking_data?.toTime || toTime) && value) {
                        if (value >= (booking_data?.toTime || toTime)) {
                          setError(
                            '"From" time must be earlier than "To" time.',
                          );
                        } else {
                          setError('');
                        }
                      }
                    }}
                    placeholder="Start"
                    disabled={!date && !booking_data?.date}
                    containerStyle={{
                      opacity: !date && !booking_data?.date ? 0.4 : 1,
                    }}
                  />
                </View>

                <View className="flex-1">
                  <Text className="mb-1" style={styles.linkBlack600}>
                    To
                  </Text>
                  <Select
                    items={timeOptions}
                    dropdownStyle={styles.dropdownStyle}
                    selectedValue={
                      booking_data?.toTime !== undefined &&
                      booking_data?.toTime !== null
                        ? String(booking_data.toTime)
                        : toTime !== undefined && toTime !== null
                        ? String(toTime)
                        : undefined
                    }
                    onValueChange={(value: string) => {
                      setToTime(value);
                      Store.dispatch(
                        setBookingData({
                          ...booking_data,
                          toTime: value,
                        }),
                      );
                      if ((booking_data?.fromTime || fromTime) && value) {
                        if ((booking_data?.fromTime || fromTime) >= value) {
                          setError(
                            '"From" time must be earlier than "To" time.',
                          );
                        } else {
                          setError('');
                        }
                      }
                    }}
                    placeholder="End"
                    disabled={!date && !booking_data?.date}
                    containerStyle={{
                      opacity: !date && !booking_data?.date ? 0.4 : 1,
                    }}
                  />
                </View>
              </View>

              {error ? (
                <Text className="text-red-500 text-xs mt-2">{error}</Text>
              ) : (
                <Text className="text-gray-400 text-xs mt-2">
                  Select a time window (e.g., 9 to 17).
                </Text>
              )}
            </View>
          ) : booking_data?.service_detail_id ? (
            <View className="mb-8">
              <Text className="mb-2" style={styles.textStyle}>
                Select Your Time
              </Text>

              <View className="flex-row gap-3">
                <View className="flex-1">
                  <Select
                    items={timeOptions}
                    dropdownStyle={styles.dropdownTimeStyle}
                    selectedValue={
                      booking_data?.fromTime !== undefined &&
                      booking_data?.fromTime !== null
                        ? String(booking_data.fromTime)
                        : fromTime !== undefined && fromTime !== null
                        ? String(fromTime)
                        : undefined
                    }
                    onValueChange={(value: string) => {
                      setFromTime(value);

                      if (
                        booking_data?.service_detail_id &&
                        booking_data?.duration
                      ) {
                        const calculatedToTime = getCalculatedToTime(
                          value,
                          booking_data?.duration as string,
                        );
                        setToTime(calculatedToTime);

                        Store.dispatch(
                          setBookingData({
                            ...booking_data,
                            fromTime: value,
                            toTime: calculatedToTime,
                          }),
                        );
                      } else {
                        Store.dispatch(
                          setBookingData({
                            ...booking_data,
                            fromTime: value,
                          }),
                        );
                      }
                    }}
                    placeholder="Start"
                    disabled={!date && !booking_data?.date}
                    containerStyle={{
                      opacity: !date && !booking_data?.date ? 0.4 : 1,
                    }}
                  />
                </View>
              </View>
            </View>
          ) : (
            <View className="mb-6">
              <Text className="mb-2" style={styles.textStyle}>
                Preferred Time
              </Text>

              <View className="flex-row gap-3">
                <View className="flex-1">
                  <Text className="mb-1" style={styles.linkBlack600}>
                    From
                  </Text>
                  <Select
                    items={timeOptions}
                    dropdownStyle={styles.dropdownStyle}
                    selectedValue={
                      booking_data?.fromTime !== undefined &&
                      booking_data?.fromTime !== null
                        ? String(booking_data.fromTime)
                        : fromTime !== undefined && fromTime !== null
                        ? String(fromTime)
                        : undefined
                    }
                    onValueChange={(value: string) => {
                      setFromTime(value);
                      Store.dispatch(
                        setBookingData({
                          ...booking_data,
                          fromTime: value,
                        }),
                      );
                      if ((booking_data?.toTime || toTime) && value) {
                        if (value >= (booking_data?.toTime || toTime)) {
                          setError(
                            '"From" time must be earlier than "To" time.',
                          );
                        } else {
                          setError('');
                        }
                      }
                    }}
                    placeholder="Start"
                    disabled={!date && !booking_data?.date}
                    containerStyle={{
                      opacity: !date && !booking_data?.date ? 0.4 : 1,
                    }}
                  />
                </View>

                <View className="flex-1">
                  <Text className="mb-1" style={styles.linkBlack600}>
                    To
                  </Text>
                  <Select
                    items={timeOptions}
                    dropdownStyle={styles.dropdownStyle}
                    selectedValue={
                      booking_data?.toTime !== undefined &&
                      booking_data?.toTime !== null
                        ? String(booking_data.toTime)
                        : toTime !== undefined && toTime !== null
                        ? String(toTime)
                        : undefined
                    }
                    placeholder="End"
                    disabled={!date && !booking_data?.date}
                    containerStyle={{
                      opacity: !date && !booking_data?.date ? 0.4 : 1,
                    }}
                    onValueChange={(value: string) => {
                      setToTime(value);
                      Store.dispatch(
                        setBookingData({
                          ...booking_data,
                          toTime: value,
                        }),
                      );
                      if ((booking_data?.fromTime || fromTime) && value) {
                        if ((booking_data?.fromTime || fromTime) >= value) {
                          setError(
                            '"From" time must be earlier than "To" time.',
                          );
                        } else {
                          setError('');
                        }
                      }
                    }}
                  />
                </View>
              </View>

              {error ? (
                <Text className="text-red-500 text-xs mt-2">{error}</Text>
              ) : (
                <Text className="text-gray-400 text-xs mt-2">
                  Select a time window (e.g., 9 to 17).
                </Text>
              )}
            </View>
          )}

          <View className="mb-6">
            <Text className="mb-3" style={styles.textStyle}>
              Do you want the fixer to bring the tools?
            </Text>

            <View className="flex-row gap-4">
              <TouchableOpacity
                className={`flex-1 flex-row items-center p-3 rounded-lg border ${
                  toolsOption === 'yes'
                    ? 'bg-green-50 border-green-500'
                    : 'bg-white border-gray-300'
                }`}
                onPress={() => {
                  setToolsOption('yes');
                  Store.dispatch(
                    setBookingData({
                      ...booking_data,
                      equipment: 'yes',
                    }),
                  );
                }}
              >
                <View
                  className={`w-5 h-5 mr-3 rounded-full border ${
                    toolsOption === 'yes'
                      ? 'bg-green-600 border-green-600'
                      : 'bg-white border-gray-400'
                  }`}
                />
                <Text style={styles.linkBlack600}>Yes</Text>
              </TouchableOpacity>

              <TouchableOpacity
                className={`flex-1 flex-row items-center p-3 rounded-lg border ${
                  toolsOption === 'no'
                    ? 'bg-green-50 border-green-500'
                    : 'bg-white border-gray-300'
                }`}
                onPress={() => {
                  setToolsOption('no');
                  Store.dispatch(
                    setBookingData({
                      ...booking_data,
                      equipment: 'no',
                    }),
                  );
                }}
              >
                <View
                  className={`w-5 h-5 mr-3 rounded-full border ${
                    toolsOption === 'no'
                      ? 'bg-green-600 border-green-600'
                      : 'bg-white border-gray-400'
                  }`}
                />
                <Text style={styles.linkBlack600}>No</Text>
              </TouchableOpacity>
            </View>
          </View>

          {shouldShowServiceSummary() && (
            <View
              className="rounded-xl border gap-2 p-4 mb-6"
              style={styles.secondary5005}
            >
              <View className="flex-row items-center mb-3">
                <Navigation size={16} color={colors.primary[600]} />
                <Text className="ml-2" style={styles.h5Secondary500}>
                  Service Summary
                </Text>
              </View>

              <Text style={styles.textStyle}>
                Location:{' '}
                <Text style={styles.bodyXsBlack900}>{summaryAddress}</Text>
              </Text>
              <Text style={styles.linkBlack600}>
                Date:{' '}
                <Text style={styles.bodySmallBlack600}>
                  {data.find(d => d.value === (date || booking_data?.date))
                    ?.label || '—'}
                </Text>
              </Text>

              {(currentFromTime || currentToTime) && (
                <Text style={styles.linkBlack600}>
                  Time:{' '}
                  <Text style={styles.textSmall}>
                    {currentFromTime}
                    {(() => {
                      if (
                        booking_data?.serve === 'Custom Hours' &&
                        (!booking_data?.duration ||
                          booking_data.duration === 'null-null')
                      ) {
                        return currentToTime ? ` – ${currentToTime}` : '';
                      }

                      if (
                        booking_data?.service_detail_id &&
                        booking_data?.duration
                      ) {
                        return ` – ${getCalculatedToTime(
                          currentFromTime as string,
                          booking_data?.duration as string,
                        )}`;
                      }

                      if (!booking_data?.service_detail_id && currentToTime) {
                        return ` – ${currentToTime}`;
                      }

                      return '';
                    })()}
                  </Text>
                </Text>
              )}

              <Text style={styles.textStyle}>
                Urgency:{' '}
                <Text style={styles.textSmall}>
                  {urgencyOptions.find(
                    opt =>
                      opt.id ===
                      (selectedUrgency || booking_data?.selected_urgency_id),
                  )?.name ??
                    (selectedUrgency || booking_data?.selected_urgency_id)}
                </Text>
              </Text>
            </View>
          )}

          <CustomButton
            title="Find Available Handymen"
            style={[
              styles.btn,
              isDisabled ? styles.btnDisabled : styles.btnEnabled,
            ]}
            disabled={isDisabled}
            onPress={validateAndProceed}
            textStyle={{
              ...typography.h6,
              color: !isDisabled ? colors.white[400] : colors.gray[500],
            }}
          />
          <Text className="text-center text-xs text-gray-500 mt-3">
            We'll show you handymen available for your selected location and
            time.
          </Text>
        </View>
      </ScrollView>

      <DateTimePickerModal
        isVisible={isDatePickerVisible}
        mode="date"
        minimumDate={new Date()}
        onConfirm={handleConfirm}
        onCancel={hideDatePicker}
      />
    </KeyboardAvoidingView>
  );
};

export default LocationTimingStep;
