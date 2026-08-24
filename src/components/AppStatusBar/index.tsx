import { colors } from '@/design-system';
import { StatusBar, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const AppStatusBar = () => {
  const insets = useSafeAreaInsets();
  const GREEN = colors.secondary[500];
  return (
    <View style={{ height: insets.top, backgroundColor: GREEN }}>
      <StatusBar barStyle='light-content' />
    </View>
  );
};

export default AppStatusBar;
