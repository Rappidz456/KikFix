
import { View, Text, StyleSheet } from 'react-native';
import { Clock, CheckCircle } from 'lucide-react-native';
import { verticalScale } from '../../utils/screenSize';
import { colors, typography } from '../../design-system';

const renderEmptyState = (icon: string, title: string, description: string) => {
  let IconComponent;
  switch (icon) {
    case 'clock':
      IconComponent = <Clock size={48} color="#9ca3af" />;
      break;
    case 'check':
      IconComponent = <CheckCircle size={48} color="#9ca3af" />;
      break;
    default:
      IconComponent = <Clock size={48} color="#9ca3af" />;
  }

  return (
    <View style={styles.emptyState}>
      {IconComponent}
      <Text style={styles.emptyStateTitle}>{title}</Text>
      <Text style={styles.emptyStateDescription}>{description}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    top: verticalScale(8)
  },
  emptyStateTitle: {
    ...typography.h5,
    color: colors.black[900],
    top: verticalScale(15),
  },
  emptyStateDescription: {
    ...typography.bodySmall,
    color: colors.black[900],
    textAlign: 'center',
    top: verticalScale(20),
  },
});

export default renderEmptyState;
