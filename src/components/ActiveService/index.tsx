import { memo, useState } from 'react';
import { View, Text, Image } from 'react-native';
import {
  Star,
  MapPin,
  Clock,
  Send,
  MessageCircle,
  Navigation,
  X,
  LucideTimer,
  Calendar,
  ToolCase,
} from 'lucide-react-native';
import { typography, colors } from '@/design-system';
import { horizontalScale, verticalScale } from '@/utils/screenSize';
import { formatTime, generateTimeOptions } from '@/utils/format_time';
import { navigateToScreen } from '@/utils/navigation';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { setFixerData } from '@/redux/Reducers/fixerSlice';
import { Store } from '@/redux/Store/store';
import { setCustomerData } from '@/redux/Reducers/customSlice';
import numberFormat from '@/utils/numbeformat';
import { clearUnreadCount } from '@/redux/Reducers/chatSlice';
import CustomButton from '../Button';
import StackParamList from '@/types/stack';
import formatStatus from '@/utils/format_status';
import { ServiceItemProps, ServiceCardProps } from '@/types/activeService';
import { styles } from './styles';
import { time_duration } from '@/utils/timeUtil';

const ActiveService = ({
  item,
  serviceStatuses = {},
  unread_Messages,
  handleBuyMoreTime,
}: ServiceCardProps) => {
  const navigation = useNavigation<NavigationProp<StackParamList>>();
  const category = item?.category;
  const fixer = item?.fixer;
  const fixer_service = item?.fixer_service;
  const itemStatus = serviceStatuses[item?.id] || item?.status || 'Accepted';

  return (
    <View className="w-96 bg-gray-50 rounded-xl p-4 mb-4">
      {/* Top Section */}
      <View className="flex-row justify-between items-start mb-3">
        <View className="flex-row">
          {fixer?.profile_image ? (
            <Image
              source={{ uri: fixer.profile_image }}
              className="w-12 h-12 rounded-full mr-3"
            />
          ) : (
            <View className="w-12 h-12 rounded-full bg-gray-300 mr-3" />
          )}

          <View className="right-1">
            <View className="flex-row gap-6">
              <Text style={styles.linkBlack900}>
                {category?.name ?? item?.service?.name ?? 'No Category'}
              </Text>
              <View
                className="rounded-md w-28 items-center justify-center"
                style={styles.secondary20}
              >
                <Text style={styles.linkSecondary500}>
                  {formatStatus(itemStatus)}
                </Text>
              </View>
            </View>

            <View className="flex-row items-center mt-2 gap-2">
              <Text style={styles.bodyXsBlack900}>
                Fixer:{' '}
                {fixer ? `${fixer.first_name} ${fixer.last_name}` : 'Unknown'}
              </Text>
              <Star size={14} color="#facc15" className="" />
              <Text className="text-xs text-black-900 ml-1">
                {fixer.fixer_average_rating || 0.0}
              </Text>
            </View>
            <View className="flex-row mt-1 gap-2">
              <MapPin
                size={14}
                color="#6b7280"
                style={{
                  top: verticalScale(5),
                }}
              />
              <Text className="text-xs text-gray-600 w-64">
                {item?.address ?? 'No address'}
              </Text>
            </View>
            <View className="flex-row items-center mt-1 gap-2">
              <Clock size={14} color="#6b7280" />
              <Text className="text-xs text-gray-600 ml-1">
                {`${formatTime(item?.min_time)} ${formatTime(item?.max_time)}`}
              </Text>
            </View>
            <View className="flex-row items-center mt-1 gap-2">
              <Calendar size={14} color="#6b7280" />
              <Text className="text-xs text-gray-600 ml-1">{item.date}</Text>
            </View>
          </View>
        </View>

        {/* Status Badge */}
      </View>

      {/* Price */}
      <Text className="text-xl font-bold text-green-600">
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
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: horizontalScale(5),
        }}
      >
        <Text className="text-xs text-gray-600 ml-1">Equipment Charges:</Text>
        <Text className="text-xs text-gray-950" style={{ fontWeight: '600' }}>
          ${fixer_service.equipment_charges}
        </Text>
      </View>
      {itemStatus === 'in_progress' ? (
        item?.max_time === '23:00' ? null : (
          <CustomButton
            onPress={() => handleBuyMoreTime(item)}
            title="Buy More Time"
            textStyle={styles.h6Secondary500}
            style={styles.buyMoreTimeBtn}
            element={<LucideTimer size={20} color={colors.secondary[500]} />}
          />
        )
      ) : null}

      {/* Track Button */}
      <CustomButton
        className="py-3 rounded-lg flex-row items-center justify-center mb-3 gap-2"
        textStyle={
          itemStatus === 'fixer_accepted' || itemStatus === 'pending'
            ? styles.gray100Text
            : styles.h6White100
        }
        style={[
          itemStatus === 'fixer_accepted' || itemStatus === 'pending'
            ? styles.gray100Background
            : styles.secondary500,
        ]}
        onPress={() => {
          navigateToScreen(navigation, 'track');
          Store.dispatch(
            setCustomerData({
              fixer_name: `${item.fixer.first_name} ${item.fixer.last_name}`,
              customer_latitude: item.latitude,
              customer_longitude: item.longitude,
              profile_image: item.fixer.profile_image,
              fixer_service_id: item.service_id,
              fixer_latitude: item.fixer.contact_latitude,
              fixer_longitude: item.fixer.contact_longitude,
              fixer_id: item.fixer.id,
              booking_id: item.id,
              distance: item.fixer.distance,
              duration: item.fixer.duration,
            }),
          );
          console.log(item);
        }}
        element={<Send size={16} color="#fff" />}
        title="Track"
        disabled={itemStatus === 'pending' || itemStatus === 'fixer_accepted'}
      />

      {/* Bottom Buttons */}
      <View className="flex-row justify-between">
        <View style={{ position: 'relative' }}>
          <CustomButton
            onPress={() => {
              Store.dispatch(
                setFixerData({
                  fixer_id: fixer?.id,
                  fixer_name: `${fixer.first_name} ${fixer.last_name}`,
                  profile_image: fixer?.profile_image,
                  id: item.id,
                  booking_id: item.id,
                  average_rating: fixer.fixer_average_rating,
                }),
              );
              Store.dispatch(clearUnreadCount(item.id));
              navigateToScreen(navigation, 'chat');
            }}
            className="border border-gray-300 rounded-lg py-3 px-36 mr-2 flex-row items-center justify-center"
            element={<MessageCircle size={16} color="#000" />}
            title="Chat"
            classNameText="ml-2 text-black-900 text-sm font-medium"
          />
          {unread_Messages[item.id] > 0 && (
            <View
              className="absolute -top-2 -right-2 rounded-full w-5 h-5 flex items-center justify-center"
              style={styles.secondary500}
            >
              <Text style={styles.linkWhite100}>
                {unread_Messages[item.id]}
              </Text>
            </View>
          )}
        </View>
      </View>
    </View>
  );
};

const ActiveServiceItem = ({
  item,
  serviceStatuses = {},
}: ServiceItemProps) => {
  const category = item?.category;
  const fixer = item?.fixer;
  const itemStatus = serviceStatuses[item?.id] || item?.status || 'Accepted';
  const navigation = useNavigation<NavigationProp<StackParamList>>();

  return (
    <View style={styles.activeCard}>
      <View style={styles.activeInsideView}>
        <View style={styles.activeFixer}>
          {fixer?.profile_image ? (
            <Image
              source={{ uri: fixer.profile_image }}
              className="w-11 h-11 rounded-full mr-2"
            />
          ) : (
            <View className="w-11 h-11 rounded-full bg-gray-200 mr-2" />
          )}
          <View>
            <View className="flex-row gap-4 mt-1 items-center">
              <Text style={styles.linkBlack900}>
                {category?.name ?? item?.service?.name ?? 'No Category'}
              </Text>
              <View
                className="px-3 rounded-lg items-center justify-center"
                style={styles.secondary20}
              >
                <Text style={styles.linkSecondary500}>
                  {formatStatus(itemStatus)}
                </Text>
              </View>
            </View>
            <View className="flex-row items-center gap-2 mt-2">
              <Text style={styles.bodyXsBlack600}>
                {fixer
                  ? `${fixer.first_name} ${fixer.last_name}`
                  : 'Unknown Fixer'}{' '}
              </Text>

              {/* Clock Icon + Time */}
              <View className="flex-row items-center ml-1">
                <Clock size={14} color={colors.black[600]} strokeWidth={1.5} />
                <Text
                  style={{
                    ...typography.bodyXs,
                    color: colors.black[600],
                    marginLeft: horizontalScale(5),
                  }}
                >
                  {`${formatTime(item?.min_time)} - ${formatTime(
                    item?.max_time,
                  )}`}
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Right: Status + Track */}
        <View>
          <CustomButton
            className="rounded-lg px-4 py-1 items-center justify-center flex-row gap-3"
            onPress={() => {
              Store.dispatch(
                setCustomerData({
                  fixer_name: `${item.fixer.first_name} ${item.fixer.last_name}`,
                  customer_latitude: item.latitude,
                  customer_longitude: item.longitude,
                  profile_image: item.fixer.profile_image,
                  fixer_service_id: item.service_id,
                  fixer_latitude: item.fixer.contact_latitude,
                  fixer_longitude: item.fixer.contact_longitude,
                  fixer_id: item.fixer.id,
                  booking_id: item.id,
                  distance: item.fixer.distance,
                  duration: item.fixer.duration,
                }),
              );
              navigation.navigate('track');
            }}
            disabled={
              itemStatus === 'pending' || itemStatus === 'fixer_accepted'
            }
            textStyle={
              itemStatus === 'fixer_accepted' || itemStatus === 'pending'
                ? styles.linkGray500
                : styles.linkWhite100
            }
            style={[
              itemStatus === 'fixer_accepted' || itemStatus === 'pending'
                ? styles.gray100Background
                : styles.secondary500,
            ]}
            element={
              <Navigation
                size={15}
                color={
                  itemStatus === 'fixer_accepted' || itemStatus === 'pending'
                    ? colors.gray[500]
                    : colors.white[100]
                }
              />
            }
            title="Track"
          />
        </View>
      </View>
    </View>
  );
};

export const ActiveServices = memo(ActiveService);
export const ActiveOverview = memo(ActiveServiceItem);
