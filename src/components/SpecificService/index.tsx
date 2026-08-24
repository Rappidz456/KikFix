import React, { useMemo, useCallback } from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import { SpecificService, FixerServices } from '@/types/service';
import { WrenchIcon } from 'lucide-react-native';
import { Store } from '@/redux/Store/store';
import { setBookingData } from '@/redux/Reducers/bookingSlice';
import { colors } from '@/design-system';
import numberFormat from '@/utils/numbeformat';
import { useBookingData, useSelectedSubCategoryId } from '@/utils/reduxVar';
import { styles } from './styles';

const SpecificServices = ({
  services = [],
  selectedSubcategoryId,
  onBack,
  onNext,
  isLoadingMore,
}: {
  services: SpecificService[];
  selectedSubcategoryId: number;
  onBack: () => void;
  onNext: (service: number | string) => void;
  isLoadingMore: boolean;
}) => {
  const booking_data = useBookingData();
  const selected_subCategory_id = useSelectedSubCategoryId();
  function formatDurationRange(min: number, max: number): string {
    const minHours = Math.floor(min / 60);
    const maxHours = Math.ceil(max / 60);

    if (minHours === maxHours) {
      return `${minHours} Hour `;
    }

    return `${minHours} - ${maxHours} Hour `;
  }
  // ✅ Memoize filtered services for performance
  const filteredServices = useMemo(() => {
    return services.filter(
      service => service.subcategory_id === selectedSubcategoryId,
    );
  }, [services, selectedSubcategoryId]);

  React.useEffect(() => {
    console.log(booking_data);
  }, []);

  // ✅ Memoized renderItem for performance
  const renderItem = useCallback(
    ({ item }: { item: SpecificService }) => {
      const isSelected = item.id === selected_subCategory_id;
      return (
        <TouchableOpacity
          style={[
            styles.card,
            isSelected ? styles.cardSelected : styles.cardUnselected,
          ]}
          onPress={() => {
            const selectedFixerServices = item.fixer_services?.filter(
              (fixer: FixerServices) => fixer?.fixer_id,
            );
            const fixerIds = selectedFixerServices?.map((f: any) => f.fixer_id);
            onNext(item.id);
            Store.dispatch(
              setBookingData({
                ...booking_data,
                specificService_name: item.name,
                service_detail_id: '',
                serve: '',
                selected_jobDetail_id: '',
                service_id: item.id,
                price: item.min_price,
                fixer_id: Number(fixerIds.toString()),
                name: item.name,
                selected_specificService_id: item.id,
                duration: '',
                min_duration: null,
                max_duration: null,
              }),
            );
          }}
        >
          <View className="flex-row items-center gap-3">
            <View className="p-2 bg-gray-200 rounded-lg">
              <WrenchIcon className="w-5 h-5" />
            </View>
            <Text style={styles.h5Black900}>{item.name}</Text>
          </View>
          <Text style={styles.bodyXsBlack900Width}>{item.description}</Text>
        </TouchableOpacity>
      );
    },
    [onNext],
  );

  return (
    <View className="flex-1 bg-white-50 px-6">
      <Text className="text-lg font-bold mb-6 pt-6 text-black-900">
        Select Specific Service
      </Text>
      <FlatList
        data={filteredServices}
        renderItem={renderItem}
        keyExtractor={item => item.subcategory_id.toString()}
        contentContainerStyle={{ paddingBottom: 20, gap: 20 }}
        showsVerticalScrollIndicator={false}
        windowSize={5}
        removeClippedSubviews
        ListFooterComponent={
          isLoadingMore ? (
            <View className="items-center py-4">
              <ActivityIndicator size="large" color={colors.primary[500]} />
            </View>
          ) : null
        }
      />
    </View>
  );
};

export default SpecificServices;
