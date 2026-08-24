import { memo, useState, useEffect, useRef, useMemo } from 'react';
import { View, Text, useWindowDimensions, AppState } from 'react-native';
import {
  Timer,
  MapPin,
  Clock,
  XCircle,
  PencilLine,
  MessageSquare,
  Calendar,
} from 'lucide-react-native';
import { colors, typography } from '@/design-system';
import CustomButton from '../Button';
import { formatTime } from '@/utils/format_time';
import { styles } from './styles';
import { useSelector } from 'react-redux';
import { RootSate, Store } from '@/redux/Store/store';
import {
  clearTimerStorage,
  saveTimersToStorage,
} from '@/utils/timePersistance';
import { expireTimer, startTimer } from '@/redux/Reducers/timerSlice';
import { parseBackendTimeAsUTC } from '@/utils/time_zone';
import numberFormat from '@/utils/numbeformat';
import { PendingServiceItemProps } from '@/types/pending';
import formatStatus from '@/utils/format_status';
import { setBookingData } from '@/redux/Reducers/bookingSlice';
import { navigateToScreen } from '@/utils/navigation';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import StackParamList from '@/types/stack';
import { addDeclinedFixer } from '@/redux/Reducers/fixerResetSlice';
import { time_duration } from '@/utils/timeUtil';
import { setServiceProvider } from '@/redux/Reducers/serviceProvidersRender';
import { horizontalScale } from '@/utils/screenSize';

const PendingServiceItem = memo(
  ({
    item,
    onCancel,
    unreadMessages,
    onTimeExpired,
    isExpired = false,
    handleUnread,
    loading,
    onRefresh,
  }: PendingServiceItemProps) => {
    const [hasRefreshed, setHasRefreshed] = useState(false);
    const { width } = useWindowDimensions();
    const isSmallScreen = width < 375;

    const cardWidth = Math.min(width * 0.9, 400);
    const cardPadding = isSmallScreen ? 12 : 16;
    const textGap = isSmallScreen ? 6 : 4;
    const navigation = useNavigation<NavigationProp<StackParamList>>();

    const category = item.customer?.id ? item.category : null;
    const service = item.customer?.id ? item.fixer_service : null;
    const timerData = useSelector((state: RootSate) => state.timer[item.id]);
    const intervalRef = useRef<ReturnType<typeof setInterval>>(null);
    const [tick, setTick] = useState(0);

    const fixer_service = item.fixer_service;
    const isTimerExpired = timerData?.isExpired || isExpired;

    useEffect(() => {
      if (
        item.status === 'fixer_rejected' ||
        item.status === 'fixer_not_respond'
      ) {
        Store.dispatch(expireTimer(item.id));
        Store.dispatch(
          addDeclinedFixer({
            booking_id: item.id,
            fixer_id: fixer_service.fixer_id,
          }),
        );
        clearTimerStorage(item.id);
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
      }
    }, [item.status, item.id]);

    useEffect(() => {
      if (!fixer_service?.time || !item.updated_at) return;

      // ✅ Only run when status still requires timer
      if (item.status !== 'pending') {
        return;
      }

      const durationMinutes = parseFloat(fixer_service.time as string);
      if (durationMinutes <= 0) return;

      const createdAtUTC = parseBackendTimeAsUTC(item.updated_at);
      const expiresAtUTC = createdAtUTC + durationMinutes * 60 * 1000;
      const now = Date.now();

      // Always reinitialize when booking updates
      Store.dispatch(
        startTimer({ bookingId: item.id, expiresAt: expiresAtUTC }),
      );

      // Save updated timer
      saveTimersToStorage(Store.getState().timer);
    }, [
      fixer_service?.time,
      item.updated_at,
      item.status, // ✅ include booking status change
    ]);

    // Save timers to persistent storage
    useEffect(() => {
      const saveTimers = async () => {
        const state = Store.getState();
        await saveTimersToStorage(state.timer);
      };

      if (timerData) saveTimers();
    }, [timerData]);

    useEffect(() => {
      if (!timerData?.endTime || timerData.isExpired) return;

      const updateTimer = () => {
        const now = Date.now();
        const diff = timerData.endTime - now;

        if (diff <= 0) {
          Store.dispatch(expireTimer(item.id));
          clearTimerStorage(item.id);
          if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
          }

          // Trigger refresh when timer expires (only once)
          if (!hasRefreshed && onRefresh) {
            setHasRefreshed(true);
            onTimeExpired(item.id);
            onRefresh();
          }
        }
      };

      updateTimer();

      if (!timerData.isExpired) {
        intervalRef.current = setInterval(updateTimer, 1000);
      }

      const handleAppStateChange = (nextAppState: string) => {
        if (nextAppState === 'active' && timerData && !timerData.isExpired) {
          updateTimer();
        }
      };

      const subscription = AppState.addEventListener(
        'change',
        handleAppStateChange,
      );

      return () => {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
        }
        subscription.remove();
      };
    }, [timerData?.endTime, timerData?.isExpired, item.id, hasRefreshed]);

    // Compute display time left
    const {
      minutes,
      seconds,
      isExpired: computedExpired,
    } = useMemo(() => {
      if (!timerData?.endTime || timerData.isExpired) {
        return { minutes: 0, seconds: 0, isExpired: true };
      }

      const diff = Math.max(0, timerData.endTime - Date.now());
      const totalSeconds = Math.floor(diff / 1000);
      const mins = Math.floor(totalSeconds / 60);
      const secs = totalSeconds % 60;

      return {
        minutes: mins,
        seconds: secs,
        isExpired: totalSeconds <= 0,
      };
    }, [timerData, tick]);

    // Force re-render every second
    useEffect(() => {
      if (!timerData?.endTime || timerData.isExpired) return;

      const tickInterval = setInterval(() => {
        setTick(prev => prev + 1);
      }, 1000);

      return () => clearInterval(tickInterval);
    }, [timerData?.endTime, timerData?.isExpired]);

    const finalIsExpired = isTimerExpired || computedExpired;
    const remainingTime = minutes * 60 + seconds;

    return (
      <View
        style={[
          styles.cardContainer,
          {
            width: cardWidth,
            padding: cardPadding,
          },
        ]}
      >
        <View style={styles.contentContainer}>
          {/* Left Section */}
          <View style={styles.iconContainer}>
            <Timer
              size={isSmallScreen ? 15 : 20}
              color={colors.secondary[500]}
            />
          </View>

          <View style={styles.leftSection}>
            <View style={[styles.textContainer, { gap: textGap }]}>
              {/* First Row */}
              <View style={styles.firstRow}>
                {category?.name && (
                  <Text
                    style={[typography.h6, styles.categoryText]}
                    numberOfLines={1}
                  >
                    {category.name}
                  </Text>
                )}
                <View style={styles.statusBadge}>
                  <Text
                    style={[typography.link, styles.statusText]}
                    numberOfLines={1}
                  >
                    {item.status === 'pending'
                      ? 'Waiting for Fixer'
                      : formatStatus(item.status)}
                  </Text>
                </View>
                <View style={{ position: 'relative' }}>
                  <CustomButton
                    element={
                      <MessageSquare size={20} color={colors.secondary[500]} />
                    }
                    title=""
                    onPress={handleUnread}
                  />
                  {unreadMessages[item.id] > 0 && (
                    <View className="absolute -top-2 -right-2 bg-green-500 rounded-full w-5 h-5 flex items-center justify-center">
                      <Text
                        style={{
                          color: 'white',
                          fontSize: 10,
                          fontWeight: 'bold',
                        }}
                      >
                        {unreadMessages[item.id]}
                      </Text>
                    </View>
                  )}
                </View>
              </View>

              {/* Second Row */}
              <View style={styles.secondRow}>
                <View style={styles.addressRow}>
                  <MapPin size={11} style={styles.locationIcon} />
                  <Text
                    style={[typography.bodyXs, styles.addressText]}
                    ellipsizeMode="tail"
                  >
                    {item.address}
                  </Text>
                </View>
                <View style={styles.timeRow}>
                  <Clock size={11} />
                  <Text
                    style={[typography.bodyXs, styles.timeText]}
                    numberOfLines={1}
                  >
                    {formatTime(item.min_time)} - {formatTime(item.max_time)}
                  </Text>
                </View>
                <View style={styles.timeRow}>
                  <Calendar size={11} />
                  <Text
                    style={[typography.bodyXs, styles.timeText]}
                    numberOfLines={1}
                  >
                    {item.date}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* Right Section */}
        <View style={styles.rightSection}>
          <View style={styles.priceRow}>
            {service?.price && (
              <Text style={[typography.h4, styles.priceText]} numberOfLines={1}>
                $
                {item?.equipment === 'yes'
                  ? fixer_service.charge_type === 'hourly'
                    ? numberFormat(
                        Number(
                          time_duration(
                            item?.min_time as string,
                            item?.max_time as string,
                          ),
                        ) *
                          Number(fixer_service?.price) +
                          numberFormat(Number(item.equipment_charges)),
                      )
                    : numberFormat(Number(fixer_service?.price)) +
                      numberFormat(Number(item.equipment_charges))
                  : item?.equipment === 'no'
                  ? fixer_service.charge_type === 'hourly'
                    ? numberFormat(
                        Number(
                          time_duration(
                            item?.min_time as string,
                            item?.max_time as string,
                          ),
                        ) * Number(fixer_service?.price),
                      )
                    : numberFormat(Number(fixer_service?.price))
                  : null}
              </Text>
            )}
          </View>

          <View
            style={{
              flexDirection: 'row',
              gap: horizontalScale(5),
              alignItems: 'center',
            }}
          >
            <Text style={[typography.bodyXs, styles.timeText]}>
              Equipment Charges:
            </Text>
            <Text style={[typography.h6, styles.timeText]}>
              ${fixer_service.equipment_charges}
            </Text>
          </View>

          {item.equipment === 'yes' ? <></> : null}

          <View style={styles.timerContainer}>
            {!finalIsExpired && (
              <Text
                style={[
                  styles.timerText,
                  remainingTime < 30 ? styles.timerWarning : styles.timerNormal,
                ]}
              >
                ⏱ Time Left: {minutes.toString().padStart(2, '0')}:
                {seconds.toString().padStart(2, '0')}
              </Text>
            )}
          </View>

          <View style={styles.buttonContainer}>
            {/* Hide the "Change Time" button after timer expires */}
            {finalIsExpired && (
              <CustomButton
                title="Change Fixer"
                textStyle={[typography.bodyXs, styles.buttonText]}
                style={styles.button}
                onPress={() => {
                  Store.dispatch(
                    setBookingData({
                      booking_id: item.id,
                      address: item.address,
                      date: item.date,
                      fromTime: formatTime(item.min_time),
                      toTime: formatTime(item.max_time),
                      selected_urgency_id: item.urgency_level?.toLowerCase?.(),
                      urgency_level: item.urgency_level,
                      latitude: item.latitude,
                      longitude: item.longitude,
                      service_id: item.service_id,
                      category_id: item.category?.id,
                      subcategory_id: item.subcategory?.id,
                      name: item.service?.name,
                      selected_category_id: item.category?.id,
                      selected_subCategory_id: item.subcategory?.id,
                      selected_specificService_id: item.service?.id,
                      serve: item.service_detail?.title,
                      selected_jobDetail_id: item.service_detail_id,
                      service_detail_id: item.service_detail?.id,
                      address_id: item.address_id,
                      payment_id: item.payment_id,
                      equipment: item.equipment,
                      category_name: item.category?.name,
                      subCategory_name: item.subcategory?.name,
                      specificService_name: item.service?.name,
                    }),
                  );
                  console.log(
                    'change fixer service detail id',
                    item.service_detail_id,
                  );
                  Store.dispatch(setServiceProvider(true));
                  console.log('booking_id', item.id);
                  console.log('Fixer_Name', item.fixer.id);
                  navigateToScreen(navigation, 'Cust', {
                    step: 6,
                    step_data: 6,
                  });
                }}
                element={<PencilLine size={15} color={colors.secondary[400]} />}
              />
            )}
            <CustomButton
              title={loading === item.id ? 'Cancelling....' : 'Cancel'}
              element={<XCircle size={15} color={'red'} />}
              textStyle={[typography.bodyXs, styles.cancelButtonText]}
              style={[styles.button, styles.cancelButton]}
              onPress={() => onCancel(item.id)}
            />
          </View>
        </View>
      </View>
    );
  },
);

export default PendingServiceItem;
