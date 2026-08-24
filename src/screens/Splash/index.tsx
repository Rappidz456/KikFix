import React, { useEffect } from 'react';
import { StyleSheet, Image, SafeAreaView } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useNavigation, useRoute } from '@react-navigation/native';
import StackParamList from '../../types/stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import KikFixLogo from '../../assets/images/KikFixLogo.svg';

type SplashScreenProps = NativeStackScreenProps<StackParamList, 'Splash'>;

const Splash: React.FC = () => {
  const route = useRoute();
  const navigation = useNavigation<SplashScreenProps['navigation']>();
  const { type } = (route.params as any) ?? {};

  useEffect(() => {
    console.log('Type', type);
    if (type === 'send_message') {
      navigation.navigate('chat');
      return;
    }
    const timer = setTimeout(async () => {
      const token = await AsyncStorage.getItem('user_token');
      if (token) {
        navigation.navigate('Tab');
      } else {
        navigation.navigate('SignIn');
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <KikFixLogo width={300} height={150} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default Splash;
