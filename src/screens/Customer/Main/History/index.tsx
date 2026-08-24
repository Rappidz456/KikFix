import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  StatusBar,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import {
  Star,
  Calendar,
  Clock,
  MapPin,
  MoreVertical,
  ToolCase,
} from 'lucide-react-native';
import { colors, typography } from '@/design-system';
import { horizontalScale, verticalScale } from '@/utils/screenSize';
import { service_booking } from '@/services/appServices/serviceCategory';
import { formatTime } from '@/utils/format_time';
import CustomButton from '@/components/Button';
import { statsData } from '@/json/stats';
import StatsCardRow from '@/components/StatsCardRow';
import { styles } from './styles';
import { fixerRating } from '@/services/appServices/serviceCategory';
import { useBottomSheet } from '@/context/BottomSheetContext';
import RatingSheet from '@/components/Rating';
import { useToast } from '@/context/ToastContext';
import average_rating from '@/utils/ratingFormula';
import { useDashboardData } from '@/hooks/useDashboardData';
import numberFormat from '@/utils/numbeformat';
import { time_duration } from '@/utils/timeUtil';

const ServiceHistoryScreen = () => {
  const [data, setData] = useState([]);
  const [service, setService] = useState({
    data: 0,
    rating: 0,
    total_price_spent: 0,
  });
  const [loading, setLoading] = useState(false);
  const [pendingReviews, setPendingReviews] = useState([]);
  const [refreshing, setRefreshing] = useState<boolean>(false);

  const { openBottomSheet, closeBottomSheet } = useBottomSheet();
  const { showToast } = useToast();
  const stats_data = statsData(service);

  const { services } = useDashboardData();

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star
          key={`full-${i}`}
          size={15}
          color="#facc15"
          fill="#facc15"
          style={{ marginRight: 2 }}
        />,
      );
    }

    if (hasHalfStar) {
      stars.push(
        <Star
          key="half"
          size={14}
          color="#facc15"
          style={{ opacity: 0.4, marginRight: 2 }}
        />,
      );
    }

    // Add empty for remaining
    while (stars.length < 5) {
      stars.push(
        <Star
          key={`empty-${stars.length}`}
          size={14}
          color="#d1d5db"
          style={{ marginRight: 2 }}
        />,
      );
    }

    return (
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        {stars}
      </View>
    );
  };

  const fetching_service_history = async () => {
    setLoading(true);
    try {
      const response = await service_booking();
      const bookings = response.data;
      setData(bookings);
      setService({
        data: bookings.length,
        rating: Number(average_rating(bookings)), // round to one decimal place
        total_price_spent: services.total_price_spent,
      });

      // ✅ Find bookings pending for review
      const pending = bookings.filter(
        (item: any) =>
          item.status === 'completed' && item.booking_rating === null,
      );
      setPendingReviews(pending);

      setLoading(false);
      return bookings;
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetching_service_history();
  }, []);

  const onRefresh = async () => {
    try {
      setRefreshing(true);
      await Promise.all([fetching_service_history()]);
    } catch (error) {
      console.log('❌ Refresh failed:', error);
    } finally {
      setRefreshing(false);
    }
  };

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
              fetching_service_history();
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

  return (
    <View style={styles.container} className="flex-1">
      <StatusBar
        translucent
        barStyle={'light-content'}
        backgroundColor={'transparent'}
      />
      {/* Header */}
      {loading ? (
        <View style={styles.loaderview}>
          <ActivityIndicator size="large" color={colors.primary[500]} />
        </View>
      ) : (
        <ScrollView
          className="px-4 py-4"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: verticalScale(30) }}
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
          {/* Pending Review Alert */}
          {pendingReviews.length > 0 && (
            <View
              className="border p-4 rounded-lg flex-row justify-between mb-4 items-center"
              style={styles.reviewsContainer}
            >
              {/* Left Side: Icon + Text */}
              <View className="flex-row items-center">
                <View
                  className="w-10 h-10 rounded-full items-center justify-center"
                  style={styles.secondary10}
                >
                  <Star size={20} color={colors.secondary[500]} />
                </View>

                <View className="ml-3" style={styles.reviewsPendingView}>
                  <Text style={styles.h6Secondary}>Pending Reviews</Text>
                  <Text style={styles.xsSecondary}>
                    You have {pendingReviews.length} service
                    {pendingReviews.length > 1 ? 's' : ''} to review
                  </Text>
                </View>
              </View>
            </View>
          )}

          <StatsCardRow data={stats_data} />

          {/* Cards */}
          {loading ? (
            <ActivityIndicator
              size="large"
              color={colors.primary[500]}
              style={{
                marginTop: verticalScale(50),
              }}
            />
          ) : (
            data.length === 0 && (
              <View className="items-center justify-center mt-10">
                <Text style={{ ...typography.bodyXs, color: colors.gray[500] }}>
                  No service history found.
                </Text>
              </View>
            )
          )}
          {data.map((item: any) => {
            const service_name = item.category;
            const fixer = item.fixer;
            const fixer_service = item.fixer_service ? item.fixer_service : 0;
            const customer = item.customer;
            return (
              <View
                key={item.id}
                className="bg-white-50 border border-gray-200 p-4 rounded-lg mb-4 shadow-sm"
              >
                <View className="flex-row gap-3">
                  <Image
                    source={{ uri: item.fixer.profile_image }}
                    className="w-12 h-12 rounded-full"
                  />
                  <View className="flex-1">
                    <View className="flex-row justify-between items-center">
                      <View className="flex-row items-center gap-6">
                        <Text style={styles.h6Black}>{service_name.name}</Text>
                        <Text
                          style={[
                            styles.linkCustom,
                            item.status === 'completed'
                              ? styles.secondary50
                              : item.status === 'upcoming'
                              ? styles.secondary50
                              : styles.red500,
                          ]}
                          onPress={() => console.log(item)}
                        >
                          {item.status.charAt(0).toUpperCase() +
                            item.status.slice(1)}
                        </Text>
                      </View>
                      <MoreVertical size={18} />
                    </View>
                    <Text
                      style={{ ...typography.bodyXs, color: colors.black[900] }}
                      className="mb-1"
                    >
                      {fixer.first_name} {fixer.last_name}
                    </Text>
                    <View className="flex-row gap-4 mb-1">
                      <View className="flex-row items-center gap-2">
                        <Calendar size={14} />
                        <Text style={styles.xsBlack}>{item.date}</Text>
                      </View>
                      <View className="flex-row items-center gap-2">
                        <Clock size={14} />
                        <Text style={styles.xsBlack}>
                          {formatTime(item.min_time)} -{' '}
                          {formatTime(item.max_time)}
                        </Text>
                      </View>
                    </View>
                    <View className="flex-row gap-2 mb-1">
                      <MapPin
                        size={14}
                        style={{
                          top: verticalScale(4),
                        }}
                      />
                      <Text
                        style={[
                          styles.xsBlack,
                          {
                            width: horizontalScale(250),
                          },
                        ]}
                      >
                        {item.address}
                      </Text>
                    </View>
                    <View className="flex-row gap-2 mb-2">
                      <ToolCase
                        size={14}
                        style={{
                          top: verticalScale(4),
                        }}
                      />
                      <Text
                        style={[
                          styles.xsBlack,
                          {
                            width: horizontalScale(250),
                          },
                        ]}
                      >
                        Equipment Charges: $
                        {numberFormat(item.fixer_service.equipment_charges)}
                      </Text>
                    </View>

                    {/* Service Images */}
                    <View className="flex-row gap-2">
                      <View className="relative">
                        <Image
                          source={{ uri: service_name.category_image }}
                          className="w-10 h-10 rounded-md"
                        />
                      </View>
                    </View>

                    {/* Bottom Info */}
                    <View className="flex-row justify-between items-center">
                      <View className="flex-row gap-2 items-center">
                        {item.hasReview && item.rating && (
                          <View className="flex-row items-center gap-1">
                            <Star size={14} color="#facc15" fill="#facc15" />
                            <Text className="text-xs">{item.rating}</Text>
                          </View>
                        )}

                        {item.booking_rating === null && (
                          <View style={styles.reviewPending}>
                            <Text style={styles.linkSecondary}>
                              Review Pending
                            </Text>
                          </View>
                        )}
                      </View>
                      <View className="items-end">
                        <Text className="font-medium text-black-900">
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
                                    Number(fixer_service?.equipment_charges),
                                )
                              : numberFormat(
                                  Number(fixer_service?.price) +
                                    Number(fixer_service?.equipment_charges),
                                )
                            : item?.equipment === 'no'
                            ? fixer_service.charged_type === 'hourly'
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
                        {item.booking_rating === null && (
                          <CustomButton
                            className="mt-2 rounded-lg px-5 py-1 flex-row items-center gap-2"
                            style={styles.secondary500}
                            element={
                              <Star size={12} color={colors.white[100]} />
                            }
                            onPress={() =>
                              handleRateFixer(item.id, item.fixer.id, 'fixer')
                            }
                            textStyle={styles.xsWhite}
                            title="Rate"
                          />
                        )}
                        {item.booking_rating &&
                          renderStars(item.booking_rating.rating)}
                      </View>
                    </View>
                  </View>
                </View>
              </View>
            );
          })}
        </ScrollView>
      )}
    </View>
  );
};

export default ServiceHistoryScreen;
