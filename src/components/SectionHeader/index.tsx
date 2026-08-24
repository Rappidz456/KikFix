import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleProp,
  TextStyle,
  ViewStyle,
} from 'react-native';
import { styles } from './styles';

interface SectionHeaderProps {
  title: string;
  onPressAction?: () => void;
  actionLabel?: string;
  containerStyle?: StyleProp<ViewStyle>;
  titleStyle?: StyleProp<TextStyle>;
  actionStyle?: StyleProp<TextStyle>;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  onPressAction,
  actionLabel = 'View All',
  containerStyle,
  titleStyle,
  actionStyle,
}) => {
  return (
    <View style={styles.section}>
      <View style={[styles.sectionStyle, containerStyle]}>
        <Text style={[styles.h5Black900, titleStyle]}>{title}</Text>
        {onPressAction && (
          <TouchableOpacity onPress={onPressAction}>
            <Text style={[styles.bodySmallSecondary500, actionStyle]}>
              {actionLabel}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default SectionHeader;
