import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  View,
  Text,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  AppState,
  RefreshControl,
} from 'react-native';
import React, { useState, useEffect } from 'react';
import { Bell, Plus, Timer } from 'lucide-react-native';
import { colors } from '@/design-system';
import { navigateToScreen } from '@/utils/navigation';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import StackParamList from '@/types/stack';
import CustomButton from '@/components/Button';
import { verticalScale } from '@/utils/screenSize';
import { Store } from '@/redux/Store/store';
import { clearData } from '@/redux/Reducers/bookingSlice';
import { initializePusher } from '@/services/pusher';
import quick_Actions from '@/json/quick_actions';
import { useRoute } from '@react-navigation/native';
import { stats_data } from '@/json/stats';
import PendingServiceItem from '@/components/PendingService';
import StatsGrid from '@/components/StatsCard';
import Pusher from 'pusher-js';
import { getAuthToken } from '@/utils/fcm_token';
import { setFixerData } from '@/redux/Reducers/fixerSlice';
import { setUnreadCount } from '@/redux/Reducers/unreadSlice';
import messaging from '@react-native-firebase/messaging';
import sortByCreatedAt from '@/utils/sort';
import { clearDataStep } from '@/redux/Reducers/stepSlice';
import { setStatus } from '@/redux/Reducers/statusSlice';
import { ActiveOverview, ActiveServices } from '@/components/ActiveService';
import { RecentHistoryService } from '@/components/HistoryService';
import renderEmptyState from '@/components/Empty';
import SectionHeader from '@/components/SectionHeader';
import Tabs from '@/components/Tabs';
import { styles } from './styles';
import { useToast } from '@/context/ToastContext';
import { useNotificationHandler } from '@/hooks/useNotificationHandler';
import { expireTimer } from '@/redux/Reducers/timerSlice';
import { useFixerAccept } from '@/hooks/useFixerAccept';
import { useBookingDelete } from '@/hooks/useBookingDelete';
import { useBottomSheet } from '@/context/BottomSheetContext';
import {
  get_all_notification,
  get_single_booking,
  fixerRating,
  saveBookingsData,
} from '@/services/appServices/serviceCategory';
import {
  useUserData,
  useChatMessagesCounter,
  useUnreadCount as count_unread,
  useBookingData,
} from '@/utils/reduxVar';
import {
  registerBackgroundHandler,
  registerOnMessage,
} from '@/utils/fcmOnMessage';
import {
  incrementUnreadCount,
  clearUnreadCount,
} from '@/redux/Reducers/chatSlice';
import { useDashboardData } from '@/hooks/useDashboardData';
import RatingSheet from '@/components/Rating';
import { generateTimeOptions } from '@/utils/format_time';
import useOnCompleteJob from '@/hooks/useOnCompleteJob';
import JobAcceptanceSheet from '@/components/JobAcceptance';
import BuyMoreTimeSheet from '@/components/BuyMoreTimeSheet';

const KikFixDashboard = () => {
  const {
    services,
    setHistory,
    history,
    loading,
    pending_services,
    setPendingServices,
    active_services,
    setActiveServices,
    dashboard_info,
  } = useDashboardData();
  const { onSatisfiedJob, onNotSatisfyJob } = useOnCompleteJob();

  const [activeTab, setActiveTab] = useState<'overview' | 'active' | 'pending'>(
    'overview',
  );
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [serviceStatuses, setServiceStatuses] = useState<{
    [key: string]: string;
  }>({});

  const appState = React.useRef(AppState.currentState);
  const { showToast } = useToast();
  const { fixerAccept } = useFixerAccept();
  const { loadingJobId, deleteBooking } = useBookingDelete();
  const { openBottomSheet, closeBottomSheet } = useBottomSheet();

  const userData = useUserData();
  const stats = stats_data(services);
  const route = useRoute();
  const user_data = useBookingData();
  const navigation = useNavigation<NavigationProp<StackParamList>>();
  const chat_messages = useChatMessagesCounter();

  React.useEffect(() => {
    dashboard_info();
  }, []);

  React.useEffect(() => {
    messaging().setBackgroundMessageHandler(async remoteMessage => {
      console.log('setBackgroundMessageHandler triggered:', remoteMessage);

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

      if (parsed?.booking_id) {
        const bookingId = parsed.booking_id;
        try {
          Store.dispatch(incrementUnreadCount(bookingId as string));
          console.log(
            `Messages updated & unread count incremented for booking ${bookingId}`,
          );
        } catch (err) {
          console.error('Failed to update chat on notification:', err);
        }
      } else {
        console.warn('No booking_id found in notification');
      }
    });
  }, []);

  React.useEffect(() => {
    console.log('Booking_data from dashboard', user_data);
  }, []);

  useEffect(() => {
    const unsubscribe = registerOnMessage(async (remoteMessage: any) => {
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
      console.log('Got message:', remoteMessage);
    });
    return unsubscribe;
  }, []);

  React.useEffect(() => {
    const unsubscribeForeground = registerOnMessage(
      async (remoteMessage: any) => {
        console.log('Foreground FCM:', remoteMessage.data);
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
      },
    );
    return () => {
      unsubscribeForeground();
    };
  }, []);

  // --- Track app state ---

  useEffect(() => {
    const subscription = AppState.addEventListener(
      'change',
      async nextAppState => {
        console.log(
          'Insight ad AppState:',
          appState.current,
          '->',
          nextAppState,
        );
        // Detect if app is coming back to foreground
        if (
          appState.current.match(/inactive|background/) ||
          nextAppState === 'active'
        ) {
          console.log('Inside if', appState.current, '->', nextAppState);
          console.log('🔄 App returned to foreground → refreshing jobs');
          const res = await get_all_notification(''); // first page
          const pagination = res.pagination;
          const backendUnread = pagination.total_count;
          console.log(backendUnread);
          dashboard_info();
          registerBackgroundHandler((remoteMessage: any) => {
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

            if (parsed.booking_id) {
              try {
                // Call API to fetch latest messages
                Store.dispatch(
                  incrementUnreadCount(parsed?.booking_id as string),
                );
                console.log('✅ Messages updated & unread count incremented');
              } catch (err) {
                console.error('❌ Failed to update chat on notification:', err);
              }
            }
          });
          registerBackgroundHandler((remoteMessage: any) => {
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

            if (parsed.id && parsed.notification_type) {
              useNotificationHandler({
                type: parsed.notification_type,
                bookingId: parsed.id,
                // onCompleteJob: onCompleteJob,
              });
            }
          });
          Store.dispatch(setUnreadCount(backendUnread));
          console.log('Unread', chat_messages);
          if (serviceStatuses) {
          }
          pusher_initialize();
        }
        appState.current = nextAppState;
        return;
      },
    );

    return () => {
      subscription.remove();
    };
  }, []);

  React.useEffect(() => {
    let pusher: Pusher | null | any = null;
    const setupPusher = async () => {
      pusher = await pusher_initialize();
    };
    setupPusher();
    return () => {
      if (pusher) {
        console.log('Pusher disconnected on unmount');
      }
    };
  }, []);

  React.useEffect(() => {}, []);

  const handleRateFixer = (bookingId: string, userId: string, type: string) => {
    openBottomSheet(
      <RatingSheet
        onSubmit={async rating => {
          const data = {
            booking_id: bookingId,
            reviewee_id: userId,
            reviewee_type: type,
            rating: rating,
            review: '',
          };
          try {
            const response = await fixerRating(data);
            console.log(response);
            if (response) {
              closeBottomSheet();
              showToast('Rated SuccessFully', 'success');
              return response;
            }
          } catch (error) {
            console.log('❌ Rating failed:', error);
          }
        }}
        onCancel={closeBottomSheet}
      />,
      ['30%'],
    );
  };

  const onNotSatisfied = async (id: string, fixer_id: string) => {
    try {
      handleRateFixer(id, fixer_id, 'fixer');
      onNotSatisfyJob(id);
      showToast('Job Completed', 'success');
      setActiveServices(prev => prev.filter(job => job.id !== id));
      try {
        const completeBooking = await get_single_booking(id);
        setHistory(prevJobs => {
          const alreadyExists = prevJobs.some(job => job.id === id);
          if (alreadyExists) {
            return sortByCreatedAt(
              prevJobs.map(job =>
                job.id === id ? { ...job, ...completeBooking.data } : job,
              ),
            );
          }
          return sortByCreatedAt([completeBooking.data, ...prevJobs]);
        });
      } catch (error) {
        console.log(error);
      }
      return;
    } catch (error) {
      console.log(error);
    }
  };

  const onSatisfied = async (id: string, fixer_id: string) => {
    try {
      handleRateFixer(id, fixer_id, 'fixer');
      onSatisfiedJob(id);
      showToast('Job Completed', 'success');
      setActiveServices(prev => prev.filter(job => job.id !== id));
      try {
        const completeBooking = await get_single_booking(id);
        setHistory(prevJobs => {
          const alreadyExists = prevJobs.some(job => job.id === id);
          if (alreadyExists) {
            return sortByCreatedAt(
              prevJobs.map(job =>
                job.id === id ? { ...job, ...completeBooking.data } : job,
              ),
            );
          }
          return sortByCreatedAt([completeBooking.data, ...prevJobs]);
        });
      } catch (error) {
        console.log(error);
      }
      return;
    } catch (error) {}
  };

  const pusher_initialize = async () => {
    const authToken = await getAuthToken();
    const userId = userData?.id;

    const { pusher, channel }: any = initializePusher({
      userId,
      authToken,
      channelName: `private-customer.${userId}`,
      events: {
        'fixer.accept': async (data: any) => {
          console.log('Data Pusher', data);
          if (data.id) {
            setServiceStatuses(prev => ({
              ...(prev ?? {}),
              [data.id]: data.status,
            }));
          }
          if (data.status === 'fixer_accepted') {
            try {
              const completeBooking = await get_single_booking(data.id);
              setActiveServices(prevJobs => {
                const alreadyExists = prevJobs.some(job => job.id === data.id);
                if (alreadyExists) {
                  return sortByCreatedAt(
                    prevJobs.map(job =>
                      job.id === data.id
                        ? { ...job, ...completeBooking.data }
                        : job,
                    ),
                  );
                }
                return sortByCreatedAt([completeBooking.data, ...prevJobs]);
              });
              setPendingServices(prev =>
                prev.filter(job => job.id !== data.id),
              );
              Store.dispatch(
                setStatus({ bookingId: data.id, status: 'fixer_accepted' }),
              );
              showToast('Fixer Accepted Job', 'success');
              setActiveTab('active');
            } catch (error) {
              console.log(error);
            }
            return;
          }
          if (data.status === 'fixer_start') {
            Store.dispatch(
              setStatus({ bookingId: data.id, status: 'fixer_start' }),
            );
            showToast('Fixer arriving soon. See the Track', 'success');
            return;
          }
          if (data.status === 'fixer_arrived') {
            showToast('Your Fixer Arrived at your location', 'success');
            console.log(serviceStatuses);
            return;
          }
          if (data.status === 'fixer_not_respond') {
            const completeBooking = await get_single_booking(data.id);
            setPendingServices(prevJobs => {
              const alreadyExists = prevJobs.some(job => job.id === data.id);
              if (alreadyExists) {
                return sortByCreatedAt(
                  prevJobs.map(job =>
                    job.id === data.id
                      ? { ...job, ...completeBooking.data }
                      : job,
                  ),
                );
              }
              return sortByCreatedAt([completeBooking.data, ...prevJobs]);
            });
            Store.dispatch(
              setStatus({ bookingId: data.id, status: 'Fixer Not Responded' }),
            );
            Store.dispatch(expireTimer(data.id));
            showToast('Fixer Not Responded', 'warning');
            return;
          }
          if (data.status === 'fixer_rejected') {
            const completeBooking = await get_single_booking(data.id);
            Store.dispatch(expireTimer(completeBooking.data.id));
            setPendingServices(prevJobs => {
              const alreadyExists = prevJobs.some(job => job.id === data.id);
              if (alreadyExists) {
                return sortByCreatedAt(
                  prevJobs.map(job =>
                    job.id === data.id
                      ? { ...job, ...completeBooking.data }
                      : job,
                  ),
                );
              }
              return sortByCreatedAt([completeBooking.data, ...prevJobs]);
            });
            Store.dispatch(
              setStatus({ bookingId: data.id, status: 'fixer_rejected' }),
            );
            showToast('Fixer Rejected Your Job', 'error');
            return;
          }
          if (data.status === 'in_progress') {
            showToast('Fixer Started Job', 'success');
            setServiceStatuses(prev => ({
              ...(prev ?? {}),
              [data.id]: data.status,
            }));
            Store.dispatch(
              setStatus({ bookingId: data.id, status: data.status }),
            );
            return;
          }
          if (data.status === 'fixer_done') {
            setServiceStatuses(prev => ({
              ...(prev ?? {}),
              [data.id]: data.status,
            }));
            Store.dispatch(
              setStatus({ bookingId: data.id, status: data.status }),
            );
            openBottomSheet(
              <JobAcceptanceSheet
                onNotSatisfied={() => onNotSatisfied(data.id, data.fixer_id)}
                onSatisfied={() => onSatisfied(data.id, data.fixer_id)}
                NotSatisfied={'Not Satisfied'}
                Satisfied={'Yes Satisfied'}
                titleStyle={styles.h4Black900}
                bottomSheetInnerView={styles.bottomSheetInnerView}
                styleBtnCancel={styles.btnCancel}
                btnCancelText={styles.btnCancelText}
                styleBtnCancelYes={styles.btnCancelYes}
                btnYesText={styles.linkWhite100}
              />,
              ['25%'],
            );
          }
        },
      },
      onConnected: () => console.log('✅ Pusher Connected'),
      onError: (err: any) => console.log('❌ Pusher Error', err),
    });

    return { pusher, channel };
  };

  useNotificationHandler({
    // onCompleteJob: onCompleteJob,
  });

  const onRefresh = async () => {
    try {
      setRefreshing(true);
      await Promise.all([dashboard_info()]);
    } catch (error) {
      console.log('❌ Refresh failed:', error);
    } finally {
      setRefreshing(false);
    }
  };

  const handleOpenSheet = (userData: any) => {
    const availableSlots = generateTimeOptions().filter(
      slot => slot.value > userData?.max_time,
    );

    const handleConfirm = async (selectedTo: string) => {
      const payload = {
        booking_id: userData.id,
        category_id: userData.category_id,
        subcategory_id: Number(userData.subcategory_id),
        service_id: Number(userData.service_id),
        service_detail_id: userData.service_detail_id || '',
        latitude: userData.latitude,
        longitude: userData.longitude,
        address: userData.address,
        urgency_level: userData.urgency_level,
        date: userData.date,
        fixer_id: userData.fixer_id,
        min_time: userData.min_time,
        max_time: selectedTo,
        contact_method: userData.contact_method,
        instruction: userData.instruction,
        address_id: userData.address_id,
        equipment: userData.equipment,
        payment_id: userData.payment_id,
        increase_time: 'yes',
        fixer_service_id: userData.fixer_service_id,
      };

      try {
        const res = await saveBookingsData(payload);
        if (res) {
          showToast('Time Extended', 'success');
          dashboard_info();
          closeBottomSheet();
        }
      } catch (err: any) {
        showToast(err.message, 'error');
      }
    };

    openBottomSheet(
      <BuyMoreTimeSheet
        userData={userData}
        availableSlots={availableSlots}
        onConfirm={handleConfirm}
        onClose={() => closeBottomSheet()}
      />,
      ['30%'],
    );
  };

  const Active_Services = ({ item }: any) => (
    <ActiveServices
      unread_Messages={chat_messages}
      item={item}
      serviceStatuses={serviceStatuses}
      handleBuyMoreTime={() => handleOpenSheet(item)}
    />
  );

  const Active_Overview = ({ item }: any) => (
    <ActiveOverview item={item} onTrackPress={() => {}} />
  );

  const RecentHistoryServices = ({ item }: any) => (
    <RecentHistoryService
      serviceName={item.category?.name}
      createdAt={item.created_at}
      rating={item.booking_rating}
      onPressDetails={() => console.log('Details for', item.id)}
    />
  );

  return (
    <SafeAreaView style={styles.containerWrap}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={'transparent'}
        translucent
      />

      <ScrollView
        className={`p-4`}
        contentContainerStyle={styles.scrollContainerBottom}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.primary[500]}
            colors={[colors.primary[500]]}
            progressBackgroundColor="#fff"
          />
        }
      >
        {/* Welcome Section */}
        <View>
          <View className={`flex-row items-center gap-2 mb-4`}>
            <View className="relative">
              <CustomButton
                style={styles.notificationBtn}
                onPress={() => navigateToScreen(navigation, 'notification')}
                element={
                  <Bell
                    size={16}
                    color={colors.black[500]}
                    className={`mr-2`}
                  />
                }
                textStyle={styles.h6}
                title="Notification"
              />
              {count_unread() === 0 ? null : (
                <View style={styles.count_unread_position}>
                  <Text className="text-white-50 text-[10px] font-semibold">
                    {count_unread()}
                  </Text>
                </View>
              )}
            </View>

            <CustomButton
              style={{ backgroundColor: colors.secondary[500] }}
              className={`rounded-md px-3 py-2 flex-row items-center gap-4`}
              onPress={() => {
                Store.dispatch(clearDataStep());
                Store.dispatch(clearData());
                navigateToScreen(navigation, 'Cust');
              }}
              title="Book Service"
              textStyle={styles.h6White100}
              element={<Plus size={16} color="white" className={`mr-2`} />}
            />
          </View>
        </View>

        {/* Stats Cards */}
        <StatsGrid stats={stats} />

        {/* Pending request screen section */}
        {pending_services.length >= 1 && (
          <View style={styles.itemCenter}>
            {loading ? (
              <ActivityIndicator />
            ) : (
              <View style={styles.pendingViewContainer}>
                <View style={styles.pendingFlex}>
                  <Timer size={15} color={colors.primary[500]} />
                  <Text
                    style={styles.pendingLink}
                  >{`You have ${pending_services.length} pending requests waiting for fixer acceptance.`}</Text>
                </View>
                <CustomButton
                  title="View Pending Jobs"
                  textStyle={styles.pendingLink}
                  style={styles.pendingBtn}
                  onPress={() => {
                    navigateToScreen(navigation, 'pending');
                  }}
                />
              </View>
            )}
          </View>
        )}

        {/* Tabs */}
        <View
          style={{
            marginTop: pending_services.length >= 1 ? verticalScale(25) : 0,
          }}
        >
          {/* Tab Content */}
          <Tabs
            onPress={key => setActiveTab(key as any)}
            initialTab="overview"
            active_tab={activeTab}
            tabs={[
              {
                key: 'overview',
                label: 'Overview',
                count: active_services.length,
                content: (
                  <View>
                    {/* Active Services */}
                    <View>
                      <SectionHeader
                        title="Active Services"
                        onPressAction={() => setActiveTab('active')}
                        actionLabel="View All"
                      />
                      <View style={styles.itemCenter}>
                        {active_services.length > 0 ? (
                          <FlatList
                            data={active_services
                              ?.slice() // copy to avoid mutating state
                              ?.sort(
                                (a: any, b: any) =>
                                  new Date(b.created_at).getTime() -
                                  new Date(a.created_at).getTime(),
                              )
                              ?.slice(0, 2)}
                            renderItem={Active_Overview}
                            keyExtractor={item => item.id || item.id}
                          />
                        ) : (
                          renderEmptyState('clock', 'No Active jobs', '')
                        )}
                      </View>
                    </View>

                    {/* Quick Actions */}
                    <View className={`mt-4 p-1`}>
                      <Text style={styles.h5Black900}>Quick Actions</Text>
                      <View className={`flex-row flex-wrap justify-between`}>
                        {quick_Actions.map(action => (
                          <View
                            key={action.id}
                            className={`py-2 gap`}
                            style={styles.statsGrid}
                          >
                            <TouchableOpacity
                              key={action.id}
                              onPress={() => {
                                action.id === '2'
                                  ? navigateToScreen(navigation, 'history')
                                  : action.id === '1'
                                  ? navigateToScreen(navigation, 'Cust')
                                  : action.id === '3'
                                  ? navigateToScreen(navigation, 'notification')
                                  : action.id === '5'
                                  ? navigateToScreen(navigation, 'pending')
                                  : action.id === '6'
                                  ? navigateToScreen(
                                      navigation,
                                      'booking_calendar',
                                    )
                                  : null;
                              }}
                              className={`rounded-xl py-8 bg-gray-50 p-6 items-center top-2`}
                            >
                              <action.icon
                                size={24}
                                color={
                                  action.color.includes('kikfix')
                                    ? '#10b981'
                                    : '#6b7280'
                                }
                              />
                              <Text style={styles.bodySmallBlack}>
                                {action.title}
                              </Text>
                            </TouchableOpacity>
                          </View>
                        ))}
                      </View>
                    </View>

                    {/* Recent Services */}
                    <View className={`mt-3`}>
                      <SectionHeader
                        title="Recent Services"
                        onPressAction={() =>
                          navigateToScreen(navigation, 'history')
                        }
                        actionLabel="View All"
                      />
                      {history.length > 0 ? (
                        <FlatList
                          data={history
                            ?.slice() // copy to avoid mutating state
                            ?.sort(
                              (a: any, b: any) =>
                                new Date(b.created_at).getTime() -
                                new Date(a.created_at).getTime(),
                            )
                            ?.slice(0, 3)}
                          renderItem={RecentHistoryServices}
                          keyExtractor={(item: any) => item.id}
                        />
                      ) : (
                        renderEmptyState('clock', 'No Recent Services', '')
                      )}
                    </View>
                  </View>
                ),
              },
              {
                key: 'pending',
                label: 'Pending',
                count: pending_services.length,
                content: (
                  <View style={styles.tabContent}>
                    {pending_services.length === 0 ? (
                      renderEmptyState(
                        'clock',
                        'No Pending jobs',
                        'Jobs you create will appear here.',
                      )
                    ) : (
                      <FlatList
                        data={pending_services
                          ?.slice() // copy to avoid mutating state
                          ?.sort(
                            (a: any, b: any) =>
                              new Date(b.created_at).getTime() -
                              new Date(a.created_at).getTime(),
                          )
                          ?.slice(0, 2)}
                        keyExtractor={item => item.id.toString()}
                        scrollEnabled={false}
                        renderItem={({ item }) => (
                          <PendingServiceItem
                            item={item}
                            onTimeExpired={() =>
                              fixerAccept(item.id, dashboard_info)
                            }
                            loading={loadingJobId}
                            onChangeTime={() => {}}
                            onCancel={async () => {
                              deleteBooking(item.id);
                              await dashboard_info();
                            }}
                            unreadMessages={chat_messages}
                            handleUnread={() => {
                              Store.dispatch(
                                setFixerData({
                                  fixer_id: item?.fixer?.id,
                                  fixer_name: `${item?.fixer?.first_name} ${item?.fixer?.last_name}`,
                                  profile_image: item?.fixer?.profile_image,
                                  id: item.id,
                                  booking_id: item.id,
                                }),
                              );
                              Store.dispatch(clearUnreadCount(item.id));
                              navigateToScreen(navigation, 'chat');
                            }}
                            onRefresh={dashboard_info}
                          />
                        )}
                        onEndReachedThreshold={0.5}
                        removeClippedSubviews
                        initialNumToRender={5}
                        maxToRenderPerBatch={5}
                        windowSize={5}
                        ListFooterComponent={
                          pending_services?.length > 2 ? (
                            <View style={styles.listFooter}>
                              <CustomButton
                                style={styles.viewPending}
                                textStyle={styles.linkSecondary500}
                                title="View All Pending Jobs"
                                onPress={() =>
                                  navigateToScreen(navigation, 'pending')
                                }
                              />
                            </View>
                          ) : null
                        }
                      />
                    )}
                  </View>
                ),
              },
              {
                key: 'active',
                label: 'Active Jobs',
                count: active_services.length,
                content: (
                  <View style={styles.tabContent}>
                    {active_services.length === 0 ? (
                      renderEmptyState(
                        'clock',
                        'No accepted jobs',
                        'The accepted jobs will appear here.',
                      )
                    ) : (
                      <FlatList
                        data={active_services}
                        keyExtractor={item => item.id.toString()}
                        scrollEnabled={false}
                        renderItem={Active_Services}
                        onEndReachedThreshold={0.5}
                        removeClippedSubviews
                        initialNumToRender={5}
                        maxToRenderPerBatch={5}
                        windowSize={5}
                        ListFooterComponent={
                          loading ? (
                            <View style={{ paddingVertical: 20 }}>
                              <ActivityIndicator size="small" color="#000" />
                            </View>
                          ) : null
                        }
                      />
                    )}
                  </View>
                ),
              },
            ]}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default KikFixDashboard;
