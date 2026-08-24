import { useState, useEffect } from 'react';
import {
  View,
  SafeAreaView,
  Text,
  TouchableOpacity,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import { colors, typography } from '@/design-system';
import * as Progress from 'react-native-progress';
import { ArrowLeft, MessageSquare } from 'lucide-react-native';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import StackParamList from '@/types/stack';
import LogoText from '@/components/LogoText';
import { verticalScale } from '@/utils/screenSize';
import { dashboard_data } from '@/services/appServices/serviceCategory';
import { useSelector } from 'react-redux';
import { RootSate, Store } from '@/redux/Store/store';
import { initializePusher } from '@/services/pusher';
import { getAuthToken } from '@/utils/fcm_token';
import CustomButton from '@/components/Button';
import { setFixerData } from '@/redux/Reducers/fixerSlice';
import { clearUnreadCount } from '@/redux/Reducers/chatSlice';
import { setStatus } from '@/redux/Reducers/statusSlice';
import KikFixLogo from '../../../../assets/images/KikFixLogo.svg';
import { styles } from './styles';

const TrackService = () => {
  const [duration, setDuration] = useState<string | null>(null);
  const [fixerArrived, setFixerArrived] = useState(false);
  const [in_progress, setInProgress] = useState(false);
  const [loading, setLoading] = useState(false);
  const [jobCompleted, setJobCompleted] = useState(false);

  const navigation = useNavigation<NavigationProp<StackParamList>>();
  const user_info = useSelector((state: RootSate) => state.user.user);
  const booking_data = useSelector(
    (state: RootSate) => state.customer.customer,
  );
  const chat_messages_counter = useSelector(
    (state: RootSate) => state.messages.unreadCounts,
  );
  const { status: status_change, bookingId: status_bookingId } = useSelector(
    (state: RootSate) => state.status,
  );

  const TOTAL_BARS = 3; // updated from 2 to 3

  // Map status to progress step
  const getStatusStep = () => {
    if (jobCompleted || (isCurrentBooking && status_change === 'fixer_done')) {
      return 3; // all steps completed
    } else if (status_change === 'in_progress') {
      return 2; // first two steps completed
    } else if (
      fixerArrived ||
      (isCurrentBooking && status_change === 'fixer_arrived')
    ) {
      return 1; // only first step completed
    }
    return 0; // no progress
  };

  function getTimeRange(timeString: string) {
    const minutes = parseInt(timeString);
    const interval = 15;
    const start = Math.floor(minutes / interval) * interval;
    const end = start + interval;
    return `${start}-${end} min`;
  }

  /** Initialize Pusher */
  const pusher_initialize = async () => {
    const authToken = await getAuthToken();
    const userId = user_info?.id;

    const { channel }: any = initializePusher({
      userId,
      authToken,
      channelName: `private-customer.${userId}`,
      events: {
        'fixer.accept': (data: any) => {
          console.log('📩 TrackService got event:', data);

          // validate against current booking
          if (
            data.id === booking_data?.booking_id &&
            data.fixer_id === booking_data?.fixer_id
          ) {
            if (data.status === 'fixer_arrived') {
              setFixerArrived(true);
              setInProgress(false);
              setJobCompleted(false);

              Store.dispatch(
                setStatus({
                  bookingId: booking_data?.booking_id as string,
                  status: 'fixer_arrived',
                }),
              );
            } else if (data.status === 'in_progress') {
              setFixerArrived(false);
              setInProgress(true);
              setJobCompleted(false);
              Store.dispatch(
                setStatus({
                  bookingId: booking_data?.booking_id as string,
                  status: 'in_progress',
                }),
              );
            } else if (data.status === 'fixer_done') {
              setJobCompleted(true);
              setInProgress(false);
              setFixerArrived(false);

              Store.dispatch(
                setStatus({
                  bookingId: booking_data?.booking_id as string,
                  status: 'fixer_done',
                }),
              );
            }
          } else {
            console.log(
              '⚠️ Ignored event for old booking/fixer:',
              data.booking_id,
              data.fixer_id,
            );
          }
        },
      },
      onConnected: () => console.log('Pusher Connected'),
      onError: (err: any) => console.log('Pusher Error', err),
    });

    return { channel };
  };

  /** ✅ Watch for booking change */
  useEffect(() => {
    if (!booking_data?.booking_id || !booking_data?.fixer_id) return;

    // reset state for new booking
    setFixerArrived(false);
    setJobCompleted(false);
    setDuration(null);

    let channel: any;

    const init = async () => {
      const { channel: subscribedChannel } = await pusher_initialize();
      channel = subscribedChannel;
    };

    init();

    return () => {
      if (channel) {
        channel.unbind_all();
        channel.unsubscribe();
      }
    };
  }, [booking_data?.booking_id, booking_data?.fixer_id]);

  /** ✅ Fetch ETA/distance + status */
  useEffect(() => {
    console.log(booking_data);
    const get_fixer_list = async () => {
      try {
        setLoading(true);

        const response = await dashboard_data();
        const activeRequests = response.data.active_requests || [];

        const matchedBooking = activeRequests.find(
          (req: any) =>
            req.id === booking_data?.booking_id &&
            req.fixer.id === booking_data?.fixer_id,
        );

        if (matchedBooking && matchedBooking.fixer) {
          setDuration(matchedBooking.fixer.time);
          if (matchedBooking.status === 'fixer_arrived') {
            setFixerArrived(true);
            Store.dispatch(
              setStatus({
                bookingId: booking_data?.booking_id as string,
                status: 'fixer_arrived',
              }),
            );
          } else if (matchedBooking.status === 'in_progress') {
            setInProgress(true);
            Store.dispatch(
              setStatus({
                bookingId: booking_data?.booking_id as string,
                status: 'in_progress',
              }),
            );
          } else if (matchedBooking.status === 'fixer_done') {
            setJobCompleted(true);
            Store.dispatch(
              setStatus({
                bookingId: booking_data?.booking_id as string,
                status: 'fixer_done',
              }),
            );
          }
        }
      } catch (error) {
        console.error('Error fetching fixer ETA:', error);
      } finally {
        setLoading(false);
      }
    };

    if (booking_data?.booking_id && booking_data?.fixer_id) {
      get_fixer_list();
    }
  }, [booking_data?.booking_id, booking_data?.fixer_id]);

  /** ✅ Helper to check if Redux status belongs to current booking */
  const isCurrentBooking = status_bookingId === booking_data?.booking_id;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={{ flex: 1, backgroundColor: colors.white[100] }}>
        {/* Header */}
        <View
          className="flex-row items-center p-4 gap-3"
          style={
            StatusBar.currentHeight
              ? { marginTop: StatusBar.currentHeight }
              : {}
          }
        >
          <TouchableOpacity
            className="mr-3 w-8 h-8 items-center justify-center bg-gray-200 rounded-full"
            onPress={() => navigation.goBack()}
          >
            <ArrowLeft size={15} />
          </TouchableOpacity>
          <Text
            style={{
              ...typography.h3,
              color: colors.black[900],
            }}
          >
            Your Fixer
          </Text>
        </View>

        {/* ETA + Distance */}
        <View className="items-center justify-center mt-4">
          <LogoText logoSource={<KikFixLogo width={200} height={90} />} />

          {!(
            fixerArrived ||
            (isCurrentBooking && status_change === 'fixer_arrived')
          ) &&
            !(
              jobCompleted ||
              (isCurrentBooking && status_change === 'fixer_done')
            ) &&
            !(
              in_progress ||
              (isCurrentBooking && status_change === 'in_progress')
            ) && (
              <>
                {loading ? null : (
                  <Text style={styles.textEstimated}>Estimated Arrival</Text>
                )}
                {loading ? (
                  <ActivityIndicator
                    size="large"
                    color={colors.secondary[500]}
                    style={{ top: verticalScale(0) }}
                  />
                ) : (
                  <>
                    <Text style={styles.textTimeRange}>
                      {getTimeRange(duration as string)}
                    </Text>
                    <Text style={styles.textMessageState}>
                      Your Fixer is on the way. You can contact them via message
                    </Text>
                  </>
                )}
              </>
            )}
        </View>

        {/* Status Messages */}
        {loading ? null : (
          <View className="items-center justify-center bottom-8">
            {jobCompleted ||
            (isCurrentBooking && status_change === 'fixer_done') ? (
              <Text style={styles.textStatus}>Job Completed Successfully!</Text>
            ) : fixerArrived ||
              (isCurrentBooking && status_change === 'fixer_arrived') ? (
              <Text style={styles.textStatus}>
                Your fixer has arrived and is ready to start your job soon
              </Text>
            ) : isCurrentBooking && status_change === 'in_progress' ? (
              <Text style={styles.textStatus}>Job Started.</Text>
            ) : null}
          </View>
        )}

        {/* Progress Bars */}
        {loading ? null : (
          <View
            className="items-center justify-center flex-row gap-4"
            style={{ marginTop: verticalScale(20) }}
          >
            {Array.from({ length: TOTAL_BARS }, (_, index) => {
              const currentStep = getStatusStep();
              let progress = 0;
              let indeterminate = false;

              if (index < currentStep) {
                progress = 1; // completed
              } else if (index === currentStep) {
                indeterminate = true; // current step in progress
              }

              return (
                <Progress.Bar
                  key={index}
                  progress={progress}
                  width={70}
                  color={colors.secondary[500]}
                  animated
                  indeterminate={indeterminate}
                  animationType="timing"
                  borderWidth={1}
                />
              );
            })}
          </View>
        )}
      </View>

      {/* Contact Section */}
      <View className="bg-black-50" style={{ flex: 1 }}>
        <View style={{ marginTop: verticalScale(30), alignItems: 'center' }}>
          <View style={styles.contentSection}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <View style={styles.footer}>
                <Text style={{ ...typography.h4, color: colors.white[50] }}>
                  K
                </Text>
              </View>
              <View>
                <Text style={{ ...typography.h6, color: colors.black[900] }}>
                  Contact Your Fixer
                </Text>
                <Text style={{ ...typography.bodyXs, color: colors.gray[500] }}>
                  Ask for Questions
                </Text>
              </View>
            </View>
            <View>
              <CustomButton
                element={<MessageSquare size={25} />}
                onPress={() => {
                  Store.dispatch(
                    setFixerData({
                      fixer_id: booking_data?.fixer_id as string,
                      fixer_name: `${booking_data?.fixer_name}`,
                      profile_image: booking_data?.profile_image,
                      booking_id: booking_data?.booking_id,
                    }),
                  );
                  navigation.navigate('chat');
                  Store.dispatch(
                    clearUnreadCount(booking_data?.booking_id as string),
                  );
                }}
                title=""
              />
              {chat_messages_counter[booking_data?.booking_id as string] && (
                <View className="absolute -top-2 -right-2 bg-green-500 rounded-full w-5 h-5 flex items-center justify-center">
                  <Text
                    style={{
                      color: 'white',
                      fontSize: 10,
                      fontWeight: 'bold',
                    }}
                  >
                    {chat_messages_counter[booking_data?.booking_id as string]}
                  </Text>
                </View>
              )}
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default TrackService;
