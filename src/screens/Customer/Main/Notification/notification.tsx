import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  FlatList,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import { ArrowLeft, Bell } from 'lucide-react-native';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import StackParamList from '@/types/stack';
import {
  get_all_notification,
  read_notification,
} from '@/services/appServices/serviceCategory';
import { typography, colors } from '@/design-system';
import {
  setUnreadCount,
  clearUnread,
  decrementUnread,
} from '@/redux/Reducers/unreadSlice';
import { Store } from '@/redux/Store/store';
import NotificationCard from '@/components/NotificationCard';
import { formatTime } from '@/utils/format_time';
import { Notifications } from '@/types/notification';
import CustomButton from '@/components/Button';

export default function Notification() {
  const [notifications, setNotifications] = useState<Notifications[]>([]);
  const [selectedTab, setSelectedTab] = useState<'all' | 'unread'>('all');
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [allPage, setAllPage] = useState(1); // For pagination in All tab
  const [hasMoreAll, setHasMoreAll] = useState(true);
  const [hasMoreUnread, setHasMoreUnread] = useState(true);
  const [totalCount, setTotalCount] = useState(0);
  const [totalUnreadCount, setTotalUnreadCount] = useState<number>(0);
  const [allNotifications, setAllNotifications] = useState<Notifications[]>([]);
  const [unreadNotifications, setUnreadNotifications] = useState<
    Notifications[]
  >([]);
  const [isLoadingUnread, setIsLoadingUnread] = useState(false);

  const navigation = useNavigation<NavigationProp<StackParamList>>();

  // Reset and fetch when tab changes
  useEffect(() => {
    if (selectedTab === 'unread') {
      if (unreadNotifications.length === 0) {
        fetchAllUnreadNotifications();
      }
    } else {
      if (allNotifications.length === 0) {
        fetchAllNotifications();
      }
    }
  }, [selectedTab]);

  const fetchAllNotifications = async (append = false) => {
    if (append) setLoadingMore(true);
    else setLoading(true);

    try {
      const nextPage = append ? allPage + 1 : 1;
      const res = await get_all_notification(nextPage);

      if (res?.status && Array.isArray(res.data)) {
        const pagination = res.pagination ?? {};
        setTotalUnreadCount(pagination.total_count || 0);

        const items = res.data ?? [];
        const mapped = items.map((n: any) => ({
          id: n.id,
          title: n.title || 'Notification',
          message: n.message || '',
          timestamp: new Date(n.created_at),
          read: n.is_read === 1 || !!n.read_at,
          actionable: !!n.action_label,
          providerImage: n.sender?.profile_image ?? undefined,
          providerName: n.sender?.display_name ?? 'Unknown',
          senderId: n.sender_id,
          receiverId: n.receiver_id,
        })) as Notifications[];

        if (!append) {
          // Set initial state
          const backendUnread = pagination.total_count;
          Store.dispatch(setUnreadCount(backendUnread));
          setAllPage(nextPage);
          setAllNotifications(mapped);
          setNotifications(mapped);
        } else {
          // Append to existing notifications
          const updatedAllNotifications = [...allNotifications, ...mapped];
          setAllNotifications(updatedAllNotifications);
          setNotifications(updatedAllNotifications);
          setAllPage(pagination.current_page ?? nextPage);
        }

        setHasMoreAll(pagination.has_more ?? false);
        setTotalCount(pagination.total_items ?? 0);
      }
    } catch (error) {
      console.log('❌ Error fetching all notifications:', error);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  const fetchAllUnreadNotifications = async () => {
    if (isLoadingUnread) return;

    setIsLoadingUnread(true);
    setLoading(true);

    try {
      let currentPage = 1;
      let hasMorePages = true;
      let allUnreadNotifications: Notifications[] = [];
      let totalFetched = 0;
      let totalCountFromApi = 0;

      // Fetch page by page until no more pages
      while (hasMorePages && totalFetched < 1000) {
        // Safety limit
        const res = await get_all_notification(currentPage);

        if (!res?.status || !Array.isArray(res.data)) {
          break;
        }

        const pagination = res.pagination ?? {};

        // On first page, set the total unread count
        if (currentPage === 1) {
          totalCountFromApi = pagination.total_count || 0;
          setTotalUnreadCount(totalCountFromApi);
          Store.dispatch(setUnreadCount(totalCountFromApi));
          setTotalCount(pagination.total_items || 0);
        }

        hasMorePages = pagination.has_more ?? false;

        const items = res.data ?? [];
        const mapped = items.map((n: any) => ({
          id: n.id,
          title: n.title || 'Notification',
          message: n.message || '',
          timestamp: new Date(n.created_at),
          read: n.is_read === 1 || !!n.read_at,
          actionable: !!n.action_label,
          providerImage: n.sender?.profile_image ?? undefined,
          providerName: n.sender?.display_name ?? 'Unknown',
          senderId: n.sender_id,
          receiverId: n.receiver_id,
        })) as Notifications[];

        // Filter only unread notifications
        const unreadOnly = mapped.filter(n => !n.read);
        allUnreadNotifications = [...allUnreadNotifications, ...unreadOnly];

        currentPage++;
        totalFetched += items.length;

        // Small delay to be nice to the server
        if (hasMorePages) {
          await new Promise(resolve => setTimeout(resolve, 100));
        }
      }

      // Update state with all unread notifications
      setUnreadNotifications(allUnreadNotifications);
      setNotifications(allUnreadNotifications);
      setHasMoreUnread(false); // No more to load for unread tab

      console.log(
        `✅ Loaded ${allUnreadNotifications.length} unread notifications from ${
          currentPage - 1
        } pages`,
      );
    } catch (error) {
      console.log('❌ Error fetching all unread notifications:', error);
    } finally {
      setIsLoadingUnread(false);
      setLoading(false);
    }
  };

  const marked_notification = async (id: number | string | null) => {
    try {
      await read_notification({ notification_id: id });
    } catch (error) {
      console.log('❌ Error marking as read:', error);
    }
  };

  const markAsRead = async (id: number | string | null) => {
    try {
      await marked_notification(id);

      // Update in All notifications
      setAllNotifications(prevAll => {
        const updated = prevAll.map(n =>
          n.id === id ? { ...n, read: true } : n,
        );
        return updated;
      });

      // Update in Unread notifications (remove it)
      setUnreadNotifications(prevUnread => prevUnread.filter(n => n.id !== id));

      setNotifications(prev =>
        selectedTab === 'unread'
          ? prev.filter(n => n.id !== id)
          : prev.map(n => (n.id === id ? { ...n, read: true } : n)),
      );

      setTotalUnreadCount(prev => Math.max(0, prev - 1));
      Store.dispatch(decrementUnread());
    } catch (error) {
      console.log('❌ Error marking notification as read:', error);
    }
  };

  const markAllAsRead = async () => {
    try {
      // Get all unread notifications based on current tab
      const unreadNotificationsToMark =
        selectedTab === 'unread'
          ? [...notifications]
          : allNotifications.filter(n => !n.read);

      if (unreadNotificationsToMark.length === 0) return;

      // Optimistically update UI
      setTotalUnreadCount(0);
      Store.dispatch(clearUnread());

      // Update All notifications
      setAllNotifications(prev => prev.map(n => ({ ...n, read: true })));

      // Clear Unread notifications
      setUnreadNotifications([]);

      // Update displayed notifications
      if (selectedTab === 'unread') {
        setNotifications([]);
      } else {
        setNotifications(prev => prev.map(n => ({ ...n, read: true })));
      }

      // Mark each as read on server
      const markPromises = unreadNotificationsToMark.map(n =>
        read_notification({ notification_id: n.id })
          .then(() => console.log(`✅ Marked notification ${n.id} as read`))
          .catch(err => console.log(`❌ Error marking ${n.id} as read`, err)),
      );

      await Promise.all(markPromises);

      console.log(
        `✅ Marked ${unreadNotificationsToMark.length} notifications as read`,
      );
    } catch (error) {
      console.log('❌ Error in markAllAsRead:', error);
    }
  };

  const renderFooter = () => {
    if (selectedTab === 'unread') {
      // For unread tab, no pagination needed since we load all at once
      return null;
    }

    if (loadingMore) {
      return (
        <View className="py-4">
          <ActivityIndicator size="small" color={colors.primary[600]} />
        </View>
      );
    }

    if (hasMoreAll) {
      return (
        <View className="py-4">
          <Text className="text-center text-gray-500 text-sm">
            Loading more...
          </Text>
        </View>
      );
    }

    return (
      <View className="py-4">
        <Text className="text-center text-gray-500 text-sm">
          No more notifications
        </Text>
      </View>
    );
  };

  const handleLoadMore = () => {
    if (selectedTab === 'all' && hasMoreAll && !loadingMore && !loading) {
      fetchAllNotifications(true);
    }
    // No load more for unread tab since we load all at once
  };

  const displayedNotifications =
    selectedTab === 'unread' ? unreadNotifications : allNotifications;

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <StatusBar barStyle={'dark-content'} />
      {/* Header */}
      <View
        className="bg-white border-b border-gray-200 p-4 mt-2"
        style={
          StatusBar.currentHeight ? { paddingTop: StatusBar.currentHeight } : {}
        }
      >
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center gap-3">
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              className="p-2 rounded-full"
            >
              <ArrowLeft width={20} height={20} color="#111827" />
            </TouchableOpacity>
            <Text className="text-lg font-semibold text-black-900">
              Notifications
            </Text>
          </View>
        </View>
      </View>

      {/* Tabs */}
      <View className="p-4">
        <View className="flex-row bg-white p-1 rounded-xl border border-gray-100">
          <CustomButton
            onPress={() => setSelectedTab('all')}
            className={`flex-1 py-2 rounded-xl items-center ${
              selectedTab === 'all' ? 'bg-gray-100' : ''
            }`}
            textStyle={{
              ...typography.h6,
              color:
                selectedTab === 'all' ? colors.black[900] : colors.gray[600],
            }}
            title="All"
          />
          <TouchableOpacity
            onPress={() => setSelectedTab('unread')}
            className={`flex-1 py-2 rounded-xl items-center relative ${
              selectedTab === 'unread' ? 'bg-gray-100' : ''
            }`}
          >
            <View className="flex-row items-center justify-center gap-2">
              <Text
                style={{
                  ...typography.h6,
                  color:
                    selectedTab === 'unread'
                      ? colors.black[900]
                      : colors.gray[600],
                }}
              >
                Unread
              </Text>
              {totalUnreadCount > 0 && (
                <View
                  className="px-2 py-0 items-center justify-center rounded-full"
                  style={{
                    backgroundColor: colors.secondary[500],
                  }}
                >
                  <Text className="text-xs text-white-50 font-medium">
                    {totalUnreadCount}
                  </Text>
                </View>
              )}
            </View>
          </TouchableOpacity>
        </View>
      </View>

      {/* List */}
      <View className="px-5 pb-6 flex-1">
        {loading ? (
          <View className="flex-1 items-center justify-center">
            <ActivityIndicator size="large" color={colors.primary[600]} />
            {selectedTab === 'unread' && isLoadingUnread && (
              <Text className="mt-4 text-gray-600">
                Loading all unread notifications...
              </Text>
            )}
          </View>
        ) : notifications.length === 0 ? (
          <View className="bg-white p-8 rounded-lg items-center">
            <Bell width={48} height={48} color="#9CA3AF" />
            <Text className="text-lg font-medium mt-4 text-black-900">
              No notifications
            </Text>
            <Text className="text-sm text-gray-500 mt-2">
              {selectedTab === 'unread'
                ? "You're all caught up!"
                : 'No notifications yet'}
            </Text>
          </View>
        ) : (
          <FlatList
            data={displayedNotifications}
            keyExtractor={item => `notification-${item.id}`}
            renderItem={({ item }) => (
              <NotificationCard
                item={item}
                formatTime={formatTime}
                onMarkAsRead={id => markAsRead(id)}
              />
            )}
            onEndReached={handleLoadMore}
            onEndReachedThreshold={0.5}
            ListFooterComponent={renderFooter}
            showsVerticalScrollIndicator={false}
            initialNumToRender={10}
            maxToRenderPerBatch={10}
            windowSize={21}
            onRefresh={() => {
              if (selectedTab === 'unread') {
                fetchAllUnreadNotifications();
              } else {
                setAllPage(1);
                fetchAllNotifications();
              }
            }}
            refreshing={loading && !loadingMore}
          />
        )}
      </View>
    </SafeAreaView>
  );
}