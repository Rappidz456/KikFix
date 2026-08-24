import {
  View,
  Text,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Pressable,
  StyleSheet,
} from 'react-native';
import { horizontalScale, verticalScale } from '@/utils/screenSize';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import StackParamList from '@/types/stack';
import { colors, typography } from '@/design-system';
import profileButtonsDat from '@/json/profileBtn';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { persistor } from '@/redux/Store/store';

const ProfileScreen = () => {
  const navigation = useNavigation<NavigationProp<StackParamList>>();

  const handlePress = async (screen: string) => {
    if (screen === 'logout') {
      await AsyncStorage.removeItem('user_token');
      await persistor.purge();
      navigation.reset({
        index: 0,
        routes: [{ name: 'SignIn' }],
      });
      return;
    }
    if (screen === 'manage_address') {
      navigation.navigate('manage_address');
      return;
    }
    navigation.navigate(screen as never);
  };
  return (
    <SafeAreaView style={styles.container} className="flex-1">
      <StatusBar barStyle={'light-content'} />
      <ScrollView
        contentContainerStyle={styles.scrollBottom}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.btnPosition}>
          {profileButtonsDat.map(item => {
            const Item = item.icon;
            return (
              <Pressable
                key={item.id}
                onPress={() => handlePress(item.screen)}
                style={[styles.btnStyle, item.id === 6 && styles.logoutBtn]}
              >
                <View className="flex-row items-center gap-4">
                  <View
                    style={[
                      styles.iconContainer,
                      item.id === 6 && styles.logoutContainer,
                    ]}
                  >
                    <Item
                      size={20}
                      color={
                        item.id === 6 ? colors.red[100] : colors.secondary[500]
                      }
                    />
                  </View>
                  <View>
                    <Text
                      style={[
                        styles.h6Black900,
                        item.id === 6 && styles.h6Red500,
                      ]}
                    >
                      {item.title}
                    </Text>
                    <Text
                      style={[styles.bodyXs, item.id === 6 && styles.bodyXsRed]}
                    >
                      {item.description}
                    </Text>
                  </View>
                </View>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white[100],
  },
  scrollBottom: {
    paddingBottom: verticalScale(50),
    alignItems: 'center',
  },
  btnPosition: {
    marginTop: verticalScale(10),
  },
  btnStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#ffffff',
    padding: 16,
    width: horizontalScale(380),
    height: verticalScale(90),
    borderRadius: 16,
    gap: horizontalScale(10),
    borderWidth: 1,
    borderColor: '#f3f4f6',
    marginBottom: verticalScale(10),
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.red[10],
    padding: 16,
    width: horizontalScale(380),
    height: verticalScale(90),
    borderRadius: 16,
    gap: horizontalScale(10),
    borderWidth: 1,
    borderColor: colors.red[30],
    marginBottom: verticalScale(10),
  },
  iconContainer: {
    width: horizontalScale(50),
    height: verticalScale(50),
    backgroundColor: colors.secondary[20],
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
  },
  logoutContainer: {
    width: horizontalScale(50),
    height: verticalScale(50),
    backgroundColor: colors.red[20],
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
  },
  h6Black900: {
    ...typography.h6,
    color: colors.black[900],
  },
  h6Red500: {
    ...typography.h6,
    color: colors.red[500],
  },
  bodyXs: {
    ...typography.bodyXs,
    color: colors.black[900],
  },
  bodyXsRed: {
    ...typography.bodyXs,
    color: colors.red[100],
  },
});

export default ProfileScreen;
