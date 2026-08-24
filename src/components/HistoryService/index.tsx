import React, { memo } from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { CircleCheckBig, MapPin, Star } from 'lucide-react-native';
import { colors } from '../../design-system';
import {
  verticalScale,
  horizontalScale,
  fontScale,
} from '../../utils/screenSize';
import CustomButton from '../Button';
import {
  HistoryServiceCardProps,
  RecentServiceCardProps,
} from '../../types/history';
import { styles } from './styles';

const HistoryService = memo(
  ({ item, onViewDetails, loading }: HistoryServiceCardProps) => {
    if (loading) {
      return (
        <View className="h-32 justify-center items-center">
          <ActivityIndicator size="small" color={colors.blue[50]} />
        </View>
      );
    }

    const service_name = item.category?.name ?? 'Service';
    const fixer = item.fixer;
    const fixer_service = item.fixer_service;

    return (
      <View className="bg-white-50 border w-96 border-gray-200 rounded-xl p-4 mb-3 shadow-sm">
        {/* Title row */}
        <View className="flex-row mb-2">
          <CircleCheckBig
            size={20}
            color={colors.secondary[500]}
            style={{ top: verticalScale(3) }}
          />
          <View className="ml-2">
            <Text style={styles.textStyle}>{service_name}</Text>
            <Text style={styles.textStyle}>
              Completed by{' '}
              {fixer
                ? `${fixer.first_name} ${fixer.last_name}`
                : 'Unknown Fixer'}{' '}
              on{' '}
              {new Date(item.created_at).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </Text>

            {/* Address */}
            <View className="flex-row mt-1">
              <MapPin
                size={14}
                color={colors.gray[500]}
                style={{ top: verticalScale(5) }}
              />
              <Text
                style={[styles.textStyle, { marginLeft: horizontalScale(3) }]}
              >
                {item.address ?? 'No address'}
              </Text>
            </View>

            {/* Rating */}
            <View className="flex-row items-center mt-2 gap-2">
              <Text style={styles.textStyle}>Your rating:</Text>
              <Star size={14} color="#f59e0b" fill="#f59e0b" />
              <Text style={styles.textStyle}>{item.booking_rating ?? '0'}</Text>
            </View>
          </View>
        </View>

        {/* Price */}
        <Text
          style={[
            styles.textStyle,
            { marginTop: verticalScale(8), fontSize: fontScale(15) },
          ]}
        >
          ${fixer_service?.price ?? '0'}
        </Text>

        {/* View details button */}
        <CustomButton
          className="mt-4 border border-gray-200 rounded-lg py-3 items-center"
          onPress={() => onViewDetails?.(item)}
          title="View Details"
          textStyle={styles.textStyle}
        />
      </View>
    );
  },
);

const RecentServiceCard: React.FC<RecentServiceCardProps> = ({
  serviceName,
  createdAt,
  rating,
  onPressDetails,
}) => {
  return (
    <View style={styles.recentHistoryCard} className="bg-gray-50">
      <View style={styles.recentHistoryInnerView}>
        {/* Left Section */}
        <View className="flex-row items-center space-x-3 flex-1">
          <CircleCheckBig size={20} color="#10b981" />
          <View className="left-3">
            <Text style={styles.bodySmallBlack900}>{serviceName}</Text>
            <Text style={styles.bodyXsBlack900}>{createdAt}</Text>
          </View>
        </View>

        {/* Right Section */}
        <View className="flex-row items-center space-x-2 gap-5">
          {/* Rating */}
          <View className="flex-row items-center">
            <Star size={16} color="#f59e0b" fill="#f59e0b" />
            <Text className="text-sm text-black-900 ml-1">{rating}</Text>
          </View>

          {/* Details Button */}
          <CustomButton
            className="border border-gray-200 rounded-md px-3 py-1"
            onPress={onPressDetails}
            title="Details"
            textStyle={styles.bodyXsGray600}
          />
        </View>
      </View>
    </View>
  );
};

export const History_Service = React.memo(HistoryService);
export const RecentHistoryService = React.memo(RecentServiceCard);
