import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import { Star, MapPin, Clock, Filter, Calendar } from 'lucide-react-native';
import { verticalScale, horizontalScale } from '@/utils/screenSize';
import { colors, typography } from '@/design-system';
import { Store } from '@/redux/Store/store';
import { useEffect, useState, useCallback } from 'react';
import { FixerService } from '@/types/fixer';
import { setBookingData } from '@/redux/Reducers/bookingSlice';
import Select from '../Dropdown';
import { styles } from './styles';
import { getUrgencyColor } from '@/utils/urgent';
import numberFormat from '@/utils/numbeformat';
import { useBookingData } from '@/utils/reduxVar';
import { ServiceProvidersProps } from '@/types/fixer';
import { useDeclinedFixers } from '@/utils/reduxVar';
import { useServiceRequest } from '@/hooks/useServiceRequest';

const ServiceProviders = ({
  services = [],
  onNext,
  onBack,
  item = [],
  value,
  onChangeText,
}: ServiceProvidersProps) => {
  const [loading, setLoading] = useState(true);
  const [sortedServices, setSortedServices] = useState<FixerService[]>([]);
  const booking_data = useBookingData();
  const declinedFixers = useDeclinedFixers();
  const { onGetServiceProviders } = useServiceRequest();

  // ------------------ Helper functions ------------------

  function convertToMinutes(time: string) {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
  }

  function isTimeOverlap(range1: string, range2: string) {
    const [start1, end1] = range1.split('-').map(t => t.trim());
    const [start2, end2] = range2.split('-').map(t => t.trim());

    const start1Min = convertToMinutes(start1);
    const end1Min = convertToMinutes(end1);
    const start2Min = convertToMinutes(start2);
    const end2Min = convertToMinutes(end2);

    return start1Min < end2Min && start2Min < end1Min;
  }

  function filterAvailableFixers(
    fixers: FixerService[],
    requestedDate: string,
    requestedTimeRange: string,
  ) {
    if (!requestedDate || !requestedTimeRange) return fixers;

    return fixers.filter(fixer => {
      const hasConflict = fixer.fixerBookings?.some(
        (booking: { status: string; date: string; time_range: string }) => {
          if (
            booking.status === 'completed' ||
            booking.status === 'cancelled'
          ) {
            return false;
          }
          if (booking.date !== requestedDate) return false;
          return isTimeOverlap(booking.time_range, requestedTimeRange);
        },
      );
      return !hasConflict;
    });
  }
  // ------------------ Load + Filter ------------------
  useEffect(() => {
    console.log('Booking Flow in ServiceProvider:', booking_data);
    console.log('Sorted Services', sortedServices);
    console.log('Service providers', services);
    setLoading(true);
    const timer = setTimeout(() => {
      const requestedDate = booking_data?.date as string;
      const requestedTimeRange = `${booking_data?.fromTime}-${booking_data?.toTime}`;

      const availableFixers = filterAvailableFixers(
        services,
        requestedDate,
        requestedTimeRange,
      );

      const filteredList = booking_data?.booking_id
        ? availableFixers.filter(
            fixer =>
              !declinedFixers.some(
                f =>
                  f.fixer_id === fixer.fixer_id &&
                  f.booking_id === booking_data.booking_id,
              ),
          )
        : availableFixers;

      setSortedServices(filteredList);
      setLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, [
    services,
    booking_data?.date,
    booking_data?.fromTime,
    booking_data?.toTime,
  ]);

  // ------------------ Render ------------------

  const renderProviderItem = useCallback(
    ({ item }: { item: FixerService }) => (
      <View style={styles.providerCard}>
        <View style={styles.providerHeader}>
          <View style={styles.avatarContainer}>
            <Image source={{ uri: item.profile_image }} style={styles.avatar} />
          </View>
          <View
            style={{ flex: 1, flexDirection: 'row', alignItems: 'flex-end' }}
          >
            <View style={styles.providerInfo}>
              <View style={styles.providerNameRow}>
                <Text style={styles.providerName}>{item.fixer_name}</Text>
                <Text style={styles.priceText}>
                  ${numberFormat(item.price as string)}/
                  {item.charge_type === 'hourly'
                    ? 'hr'
                    : item.charge_type === 'fixed'
                    ? 'Fixed'
                    : item.charge_type}
                </Text>
              </View>

              <View style={styles.ratingRow}>
                <Star size={16} color="#f59e0b" fill="#f59e0b" />
                <Text style={styles.ratingText}>{item.average_rating}</Text>
                <Text style={styles.reviewCount}>({item.rating_count})</Text>
                <Text style={styles.separator}>•</Text>
                <Text style={styles.jobsCount}>
                  {item.total_jobs_completed} Job Done
                </Text>
              </View>
              {booking_data?.equipment === 'yes' && (
                <>
                  <View style={{ bottom: verticalScale(2) }}>
                    <Text
                      style={{
                        ...typography.bodySmall,
                        color: colors.black[300],
                      }}
                    >
                      Equipment Charges: {''}
                      <Text
                        style={{ ...typography.h6, color: colors.black[900] }}
                      >
                        ${numberFormat(item.equipment_charges as string)}
                      </Text>
                    </Text>
                  </View>
                </>
              )}

              {item.distance && item.duration && (
                <View style={styles.detailsRow}>
                  <View style={styles.detailItem}>
                    <MapPin size={16} color="#6b7280" />
                    <Text style={styles.detailText}>{item.distance}</Text>
                  </View>
                  <View style={styles.detailItem}>
                    <Clock size={16} color="#6b7280" />
                    <Text style={styles.detailText}>{item.duration}</Text>
                  </View>
                </View>
              )}
            </View>
            <View style={styles.providerFooter}>
              <View style={styles.priceContainer}>
                <TouchableOpacity
                  style={styles.selectButton}
                  onPress={() => {
                    Store.dispatch(
                      setBookingData({
                        ...booking_data,
                        fixer_id: item.fixer_id,
                        provider_name: item.fixer_name,
                        profile_image: item.profile_image,
                        distance: item.distance,
                        fixer_duration: item.duration,
                        sort_by: value,
                        fixer_service_id: item.fixer_service_id,
                        price: item.price,
                        equipment_charges: item.equipment_charges,
                        charged_type: item.charge_type,
                      }),
                    );
                    if (item.fixer_id !== undefined) {
                      onNext(item.fixer_id);
                    }
                  }}
                >
                  <Text style={styles.selectButtonText}>Select</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </View>
    ),
    [onNext, booking_data],
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      {/* Header Info */}
      <View style={styles.infoCard}>
        <View style={styles.infoHeader}>
          <View>
            <Text style={styles.serviceNameText}>{booking_data?.name}</Text>
            <View style={styles.locationRow}>
              <MapPin
                size={16}
                color={colors.secondary[400]}
                style={{ top: verticalScale(3) }}
              />
              <Text style={styles.locationText}>{booking_data?.address}</Text>
            </View>
          </View>
        </View>

        <View style={styles.timeInfoRow}>
          <View style={styles.timeSlotRow}>
            <Clock size={16} color={colors.secondary[400]} />
            <Text style={styles.timeSlotText}>
              {booking_data?.fromTime} - {booking_data?.toTime}
            </Text>
          </View>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: horizontalScale(5),
            }}
          >
            <Calendar size={16} color={colors.secondary[400]} />
            <Text style={{ ...typography.link, color: colors.secondary[500] }}>
              {booking_data?.date}
            </Text>
          </View>
          <View
            style={[
              styles.urgencyBadge,
              {
                backgroundColor: getUrgencyColor(
                  booking_data?.urgency_level as string,
                ),
              },
            ]}
          >
            <Text style={styles.urgencyText}>
              {booking_data?.urgency_level}
            </Text>
          </View>
        </View>
      </View>

      {/* Filters */}
      <View style={styles.filterCard}>
        <View style={styles.filterRow}>
          <View style={styles.filterLabel}>
            <Filter size={16} color="#6b7280" />
            <Text style={styles.filterText}>Sort by:</Text>
          </View>
          <Select
            items={item}
            selectedValue={value || 'distance'}
            onValueChange={(text: string) => {
              onChangeText(text);
              console.log('The by default distance', text);
            }}
            placeholder={value}
            dropdownStyle={styles.dropdownStyle}
          />
        </View>
      </View>

      {loading ? (
        <View style={{ flex: 1, alignItems: 'center', marginTop: 40 }}>
          <ActivityIndicator size="large" color={colors.primary[500]} />
          <Text style={{ marginTop: 10 }}>Loading providers...</Text>
        </View>
      ) : (
        <>
          <View style={styles.providersSection}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Available Now</Text>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>
                  {sortedServices.length} providers
                </Text>
              </View>
            </View>
            <FlatList
              data={sortedServices}
              renderItem={renderProviderItem}
              keyExtractor={item =>
                item.fixer_id !== undefined
                  ? item.fixer_id.toString()
                  : `provider-${item.fixer_name}`
              }
              scrollEnabled={false}
            />
          </View>

          {sortedServices.length === 0 && (
            <View style={styles.emptyStateCard}>
              <Clock size={48} color="#9ca3af" />
              <Text style={styles.emptyStateTitle}>No providers available</Text>
              <TouchableOpacity
                style={styles.emptyStateButton}
                onPress={onBack}
              >
                <Text style={styles.emptyStateButtonText}>
                  Choose Different Time
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </>
      )}
    </ScrollView>
  );
};

export default ServiceProviders;
