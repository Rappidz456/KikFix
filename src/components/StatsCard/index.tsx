import React, { memo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Star, Heart } from 'lucide-react-native';
import { typography, colors } from '../../design-system';
import { StatsCardProps, StatsGridProps } from '../../types/stats';

const StatsCard = memo(({ item }: StatsCardProps) => {
  const renderSubtext = () => {
    switch (item.id) {
      case '3':
        return (
          <View style={styles.subtextContainer}>
            <Star size={12} color="#f59e0b" fill="#f59e0b" />
            <Text style={[typography.bodyXs, styles.subtext]}>
              {item.subtext}
            </Text>
          </View>
        );
      case '4':
        return (
          <View style={styles.subtextContainer}>
            <Heart size={12} color="#10b981" />
            <Text style={[typography.bodyXs, styles.subtext]}>
              {item.subtext}
            </Text>
          </View>
        );
      default:
        return (
          <Text
            style={[
              typography.bodyXs,
              styles.subtext,
              item.id === '1' ? styles.greenText : styles.grayText,
            ]}
          >
            {item.subtext}
          </Text>
        );
    }
  };

  const IconComponent = item.icon;

  return (
    <View style={styles.card}>
      <View style={styles.cardContent}>
        <View style={styles.textContainer}>
          <Text style={[typography.bodyXs, styles.title]}>{item.title}</Text>
          <Text style={[typography.h5, styles.value]}>{item.value}</Text>
          {renderSubtext()}
        </View>
        <IconComponent size={24} color="#9ca3af" />
      </View>
    </View>
  );
});

const StatsGrid = React.memo(({ stats }: StatsGridProps) => {
  return (
    <View style={styles.gridContainer}>
      {stats.map((item, index) => (
        <View
          key={item.id}
          style={[
            styles.gridItem,
            index % 2 === 0 ? styles.leftItem : styles.rightItem,
          ]}
        >
          <StatsCard item={item} />
        </View>
      ))}
    </View>
  );
});

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white[100],
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.gray[100],
    padding: 10,
    width: '100%',
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    flex: 1,
  },
  textContainer: {
    flex: 1,
    marginRight: 8,
  },
  title: {
    color: colors.black[900],
  },
  value: {
    color: colors.black[900],
  },
  subtextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  subtext: {
    color: colors.black[900],
    marginLeft: 4,
  },
  greenText: {
    color: '#10b981', // kikfix-green equivalent
  },
  grayText: {
    color: colors.gray[500],
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  gridItem: {
    width: '48%',
    marginBottom: 16,
  },
  leftItem: {
    marginRight: '2%',
  },
  rightItem: {
    marginLeft: '2%',
  },
});

export default StatsGrid;
