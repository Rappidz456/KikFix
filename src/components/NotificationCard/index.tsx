import React from 'react';
import { View, Text, Image, Pressable } from 'react-native';
import { NotificationCardProps } from '@/types/notification';
import { styles } from './styles';

const NotificationCard: React.FC<NotificationCardProps> = ({
  item,
  onMarkAsRead,
  formatTime,
}) => {
  return (
    <Pressable
      onPress={() => !item.read && item.id != null && onMarkAsRead?.(item.id)}
      style={[
        styles.notificationCard,
        !item.read ? styles.unreadCard : styles.readCard,
      ]}
      android_ripple={{ color: '#eee' }}
    >
      <View className="flex-row gap-4">
        {item.providerImage ? (
          <Image
            source={{ uri: item.providerImage.trim() }}
            className="w-12 h-12 rounded-full"
            resizeMode="cover"
          />
        ) : (
          <View className="w-12 h-12 rounded-full bg-gray-100 items-center justify-center" />
        )}

        <View className="flex-1">
          {/* Header: Title + Time */}
          <View className="flex-row justify-between items-start">
            <View className="flex-1 pr-2">
              <Text style={styles.h6Black900}>{item.title}</Text>
              <Text className="mt-1" style={styles.bodyXsGray600WithWidth}>
                {item.message}
              </Text>
            </View>

            <View className="flex-row items-center gap-2">
              <Text style={styles.linkBlack900}>
                {formatTime(item.timestamp)}
              </Text>
              {!item.read && (
                <View className="w-2 h-2 bg-green-500 rounded-full" />
              )}
            </View>
          </View>

          {/* Action Buttons */}
        </View>
      </View>
    </Pressable>
  );
};

export default NotificationCard;
