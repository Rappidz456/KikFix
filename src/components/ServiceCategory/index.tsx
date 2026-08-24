import { horizontalScale, verticalScale } from '../../utils/screenSize';
import { colors, typography } from '../../design-system';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  ActivityIndicator,
} from 'react-native';
import { Store } from '@/redux/Store/store';
import { setBookingData } from '@/redux/Reducers/bookingSlice';
import { useBookingData, useSelectedCategoryId } from '@/utils/reduxVar';
import { Props } from '@/types/serviceCat';
import { styles } from './styles';

const ServiceCategoryStep = ({
  categories = [],
  onNext,
  isLoadingMore,
  isHomeScreen = false,
  isStyle = false,
  customStyle,
}: Props) => {
  const booking_data = useBookingData();
  const selectedCategoryId = useSelectedCategoryId();

  const filteredCategories = categories.filter(
    item => (item.subcategory_count as any) > 0,
  );

  return (
    <View className="flex-1 bg-white-50">
      <FlatList
        data={filteredCategories}
        keyExtractor={item => item.id.toString()}
        numColumns={isHomeScreen ? 2 : 1}
        columnWrapperStyle={
          isHomeScreen ? { justifyContent: 'space-between' } : undefined
        }
        contentContainerStyle={[
          {
            padding: verticalScale(isHomeScreen ? 23 : 24),
            gap: verticalScale(8),
          },
        ]}
        ListHeaderComponent={
          !isHomeScreen ? (
            <Text
              className="text-xl font-bold mb-6"
              style={{ ...typography.h4, color: colors.black[900] }}
            >
              Choose Service Category
            </Text>
          ) : null
        }
        renderItem={({ item }) => {
          const isSelected = item.id === selectedCategoryId;
          return (
            <View style={{ alignItems: 'center' }}>
              <TouchableOpacity
                style={[
                  styles.card,
                  isHomeScreen ? styles.cardHome : styles.cardDefault,
                  isSelected ? styles.cardSelected : styles.cardUnselected,
                  isStyle && styles.cardStyled, // 👈 move this to the end
                ]}
                onPress={() => {
                  onNext(item.id);
                  Store.dispatch(
                    setBookingData({
                      ...booking_data,
                      category_id: item.id,
                      category_name: item.name,
                      selected_category_id: item.id,
                    }),
                  );
                }}
              >
                <View
                  style={{
                    width:
                      isHomeScreen === true
                        ? horizontalScale(55)
                        : isStyle === true
                        ? horizontalScale(50)
                        : horizontalScale(80),
                    height:
                      isHomeScreen === true
                        ? verticalScale(55)
                        : isStyle === true
                        ? verticalScale(45)
                        : verticalScale(80),
                    backgroundColor: colors.secondary[20],
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: 10,
                    marginTop: isHomeScreen === true ? verticalScale(16) : 0,
                  }}
                >
                  <Image
                    style={{
                      width:
                        isHomeScreen === true
                          ? horizontalScale(30)
                          : horizontalScale(50),
                      height:
                        isHomeScreen === true
                          ? verticalScale(30)
                          : verticalScale(50),
                      top: isStyle === true ? verticalScale(5) : 0,
                    }}
                    source={{ uri: item.category_image }}
                  />
                </View>
                <View>
                  <Text
                    style={[
                      styles.h5Black900,
                      isHomeScreen && styles.h5Black900Home,
                      isStyle && styles.h6Black900Home,
                    ]}
                  >
                    {item.name}
                  </Text>
                  <Text
                    style={[
                      styles.bodyXsGray600,
                      isHomeScreen && styles.bodyXsGray600Home,
                    ]}
                  >
                    {isStyle === false &&
                      `${item.subcategory_count} SubCategories`}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          );
        }}
        ListFooterComponent={
          isLoadingMore ? ( // ✅ Only show if more data exists
            <View className="items-center py-4">
              <ActivityIndicator size="large" color={colors.primary[500]} />
            </View>
          ) : null
        }
      />
    </View>
  );
};

export default ServiceCategoryStep;
