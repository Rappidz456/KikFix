import {
  View,
  Text,
  ScrollView,
  FlatList,
  ActivityIndicator,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import React from 'react';
import PendingServiceItem from '@/components/PendingService';
import { Store } from '@/redux/Store/store';
import { setFixerData } from '@/redux/Reducers/fixerSlice';
import { clearUnreadCount } from '@/redux/Reducers/chatSlice';
import { navigateToScreen } from '@/utils/navigation';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import StackParamList from '@/types/stack';
import { colors, typography } from '@/design-system';
import CustomButton from '@/components/Button';
import { ArrowLeft } from 'lucide-react-native';
import { horizontalScale, verticalScale } from '@/utils/screenSize';
import { useFixerAccept } from '@/hooks/useFixerAccept';
import { useDashboardData } from '@/hooks/useDashboardData';
import { useBookingDelete } from '@/hooks/useBookingDelete';
import { useChatMessagesCounter } from '@/utils/reduxVar';

const PendingRequestsScreen = () => {
  const [loading, setLoading] = React.useState<boolean>(false);

  const { fixerAccept } = useFixerAccept();
  const { dashboard_info, pending_services } = useDashboardData();
  const { deleteBooking, loadingJobId } = useBookingDelete();
  const navigation = useNavigation<NavigationProp<StackParamList>>();
  const chat_messages = useChatMessagesCounter();

  React.useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        await dashboard_info();
      } catch (error) {
        console.log('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <>
      <SafeAreaView className="flex-1 bg-gray-50">
        <StatusBar barStyle={'dark-content'} />

        {/* Header */}
        <View className="flex-row gap-4 items-center p-4 mt-10">
          <View>
            <CustomButton
              element={<ArrowLeft size={15} />}
              style={{
                width: horizontalScale(40),
                borderRadius: 30,
                height: verticalScale(40),
                backgroundColor: colors.gray[100],
                alignItems: 'center',
                justifyContent: 'center',
              }}
              onPress={() => navigation.goBack()}
              title=""
            />
          </View>
          <View>
            <Text style={{ ...typography.h4, color: colors.black[900] }}>
              Pending Requests
            </Text>
            <Text style={{ ...typography.bodyXs, color: colors.black[900] }}>
              Jobs waiting for fixer acceptance
            </Text>
          </View>
        </View>

        {pending_services.length > 0 && (
          <View className="mx-4 mb-4 bg-green-100 border border-green-100 p-3 rounded-md">
            <Text style={{ ...typography.link, color: colors.secondary[500] }}>
              Your service requests are waiting for fixer acceptance.
            </Text>
          </View>
        )}

        {/* Loader vs Content */}
        {loading ? (
          <View className="flex-1 justify-center items-center">
            <ActivityIndicator size="large" color={colors.secondary[500]} />
            <Text style={{ marginTop: 10, color: colors.black[600] }}>
              Loading pending requests...
            </Text>
          </View>
        ) : (
          <ScrollView className="px-4">
            <FlatList
              data={pending_services}
              keyExtractor={item => item.id.toString()}
              scrollEnabled={false}
              renderItem={({ item }) => (
                <PendingServiceItem
                  item={item}
                  loading={loadingJobId}
                  onChangeTime={() => {}}
                  onCancel={() => deleteBooking(item.id)}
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
                  onTimeExpired={() => fixerAccept(item.id, dashboard_info)}
                />
              )}
              onEndReachedThreshold={0.5}
              removeClippedSubviews
              initialNumToRender={5}
              maxToRenderPerBatch={5}
              windowSize={5}
              ListEmptyComponent={() => (
                <Text className="text-center text-gray-500 mt-4">
                  No pending requests found
                </Text>
              )}
            />
          </ScrollView>
        )}
      </SafeAreaView>
    </>
  );
};

export default PendingRequestsScreen;
