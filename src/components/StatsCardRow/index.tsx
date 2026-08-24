import { memo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, typography } from '../../design-system';
import { horizontalScale, verticalScale } from '@/utils/screenSize';
import { StatsCardRowProps } from '@/types/stats';

const StatsCardRow = memo(
  ({
    data,
    containerStyle,
    cardStyle,
    labelStyle,
    valueStyle,
  }: StatsCardRowProps) => {
    return (
      <View style={[styles.row, containerStyle]}>
        {data.map((item) => {
          const Icon = item.icon;
          return (
            <View
              key={item.id}
              style={[
                styles.card,
                {
                  backgroundColor: item.backgroundColor || colors.white[50],
                  borderColor: item.borderColor || colors.gray[100],
                },
                cardStyle,
              ]}
            >
              {Icon && (
                <Icon
                  size={16}
                  color={item.iconColor || colors.secondary[500]}
                  style={{ marginBottom: 4 }}
                />
              )}
              <Text
                style={[
                  styles.value,
                  { color: item.textColor || colors.secondary[600] },
                  valueStyle,
                ]}
              >
                {item.value}
              </Text>
              <Text
                style={[styles.label, { color: colors.gray[500] }, labelStyle]}
              >
                {item.label}
              </Text>
            </View>
          );
        })}
      </View>
    );
  }
);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: verticalScale(22),
  },
  card: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 10,
    padding: verticalScale(12),
    marginHorizontal: horizontalScale(13),
    alignItems: 'center',
  },
  value: {
    ...typography.h4,
    color: colors.black[900],
  },
  label: {
    ...typography.bodyXs,
    color: colors.black[900],
    marginTop: 2,
  },
});

StatsCardRow.displayName = 'StatsCardRow';
export default StatsCardRow;