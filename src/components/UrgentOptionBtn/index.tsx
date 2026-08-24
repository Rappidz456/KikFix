import React from 'react';
import { TouchableOpacity, Text, Platform } from 'react-native';
import { colors } from '@/design-system';
import { styles } from './styles';

interface UrgencyOption {
  id: string;
  name: string;
  timeframe: string;
  color?: string;
  border?: string;
}

interface Props {
  option: UrgencyOption;
  isSelected: boolean;
  onPress: (id: string) => void;
}

const UrgencyOptionButton: React.FC<Props> = ({
  option,
  isSelected,
  onPress,
}) => {
  return (
    <TouchableOpacity
      key={option.id}
      className={`
                            ${Platform.OS === 'android' ? 'w-28' : 'w-32'}
                            flex-col justify-center items-center gap-1 rounded-xl border
                            ${Platform.OS === 'android' ? 'p-2' : 'p-4'}
                            ${
                              isSelected
                                ? 'bg-green-50 border-green-600'
                                : `${option.color} ${option.border}`
                            }
                          `}
      onPress={() => onPress(option.id)}
    >
      <Text
        style={[
          styles.bodySmallTextCenter,
          {
            color: isSelected ? colors.secondary[500] : colors.white[900],
          },
        ]}
      >
        {option.name}
      </Text>

      <Text
        style={[
          styles.bodyXsTextCenter,
          {
            color: isSelected ? colors.primary[800] : colors.gray[500],
          },
        ]}
      >
        {option.timeframe}
      </Text>
    </TouchableOpacity>
  );
};

export default UrgencyOptionButton;
