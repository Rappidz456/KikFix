import { useMemo, useCallback, useEffect } from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  Image,
  FlatList,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { colors, typography } from '../../design-system';
import { SpecificService } from '../../types/service';
import { useSelector } from 'react-redux';
import { RootSate, Store } from '../../redux/Store/store';
import { setBookingData } from '../../redux/Reducers/bookingSlice';

const SpecificServiceStep = ({
  onBack,
  onNext,
  category = [],
  loading,
}: {
  category: SpecificService[];
  onBack: () => void;
  onNext: (service: number | string) => void;
  loading: boolean;
}) => {
  const user_booking = useSelector((state: RootSate) => state.booking.booking);
  const sub_selected_id = useSelector(
    (state: RootSate) => state.booking.booking?.selected_subCategory_id,
  );

  // Memoize renderItem for FlatList optimization
  const renderItem = ({ item }: { item: SpecificService }) => {
    const isSelected = item.id === sub_selected_id; // 👈 check if selected
    return (
      <TouchableOpacity
        key={item.id}
        style={[
          styles.card,
          isSelected ? styles.cardSelected : styles.cardUnselected,
        ]}
        onPress={() => {
          onNext(item.id);
          Store.dispatch(
            setBookingData({
              ...user_booking,
              subcategory_id: item.id,
              subCategory_name: item.name,
              selected_subCategory_id: item.id,
            }),
          );
        }}
      >
        <View className="p-3 bg-gray-200 rounded-lg">
          <Image className="w-10 h-10" source={{ uri: item.category_image }} />
        </View>
        <View>
          <Text style={{ ...typography.h5, color: colors.black[900] }}>
            {item.name}
          </Text>
          <Text style={{ ...typography.bodyXs, color: colors.gray[500] }}>
            {item.services} Services
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View className="flex-1 bg-white-50 px-6">
      <Text
        className="text-xl font-bold mb-6 pt-6"
        style={{
          ...typography.h4,
          color: colors.black[900],
        }}
      >
        Choose Sub Category
      </Text>
      {loading ? (
        <View className="items-center py-4">
          <ActivityIndicator size="large" color={colors.primary[500]} />
        </View>
      ) : (
        <FlatList
          data={category}
          renderItem={renderItem}
          keyExtractor={item => item.id.toString()}
          contentContainerStyle={{ paddingBottom: 20 }}
          showsVerticalScrollIndicator={false}
          initialNumToRender={10}
          maxToRenderPerBatch={10}
          windowSize={5}
          removeClippedSubviews
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: '100%', // w-full
    flexDirection: 'row', // flex-row
    alignItems: 'center', // items-center
    gap: 16, // gap-4
    padding: 14, // p-4
    marginBottom: 16, // mb-4
    borderRadius: 12, // rounded-xl
    borderWidth: 1, // border
  },
  // Selected state
  cardSelected: {
    borderColor: colors.secondary[500], // border-green-700
    backgroundColor: colors.secondary[5], // bg-green-50
  },
  // Default unselected
  cardUnselected: {
    borderColor: '#d1d5db', // border-gray-300
    backgroundColor: '#ffffff', // default white
  },
  // Active (pressed)
  cardActive: {
    borderColor: '#047857', // border-green-700
    backgroundColor: '#ecfdf5', // bg-green-50
  },
});

export default SpecificServiceStep;
