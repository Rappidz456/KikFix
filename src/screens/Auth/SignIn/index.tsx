import React, { useState, useEffect } from 'react';
import { View, Text, SafeAreaView, StatusBar, Platform } from 'react-native';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { PhoneInput, PhoneInputRef } from 'rn-phone-input-field';
import { colors, typography } from '@/design-system';
import CustomButton from '@/components/Button';
import InputField from '@/components/TextInput';
import { Login, Register } from '@/services/authServices';
import { navigateToScreen } from '@/utils/navigation';
import { requestToken } from '@/utils/fcm_token';
import requestNotificationPermission from '@/utils/notification';
import { setUserData } from '@/redux/Reducers/userSlice';
import { setRegData } from '@/redux/Reducers/regSlice';
import { setEmail } from '@/redux/Reducers/resetSlice';
import { Store } from '@/redux/Store/store';
import StackParamList from '@/types/stack';
import LogoText from '@/components/LogoText';
import { verticalScale } from '@/utils/screenSize';
import { t } from 'i18next';
import KikFixLogo from '../../../assets/images/KikFixLogo.svg';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useToast } from '@/context/ToastContext';
import { styles } from './styles';

export default function AuthScreen() {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  const [loading, setLoading] = useState(false);
  const [fcmToken, setFcmToken] = useState<string | null>(null);

  const navigation = useNavigation<NavigationProp<StackParamList>>();
  const phoneInputRef = React.useRef<PhoneInputRef>(null);
  const { showToast } = useToast();

  const LoginSchema = Yup.object().shape({
    email: Yup.string().email('Invalid email').required('Email is required.'),
    password: Yup.string().required('Password is required.'),
  });

  const RegisterSchema = Yup.object().shape({
    fullName: Yup.string().required('First Name is required.'),
    lastName: Yup.string().required('Last Name is required.'),
    username: Yup.string().required('Username is required.'),
    regEmail: Yup.string()
      .email('Invalid email')
      .required('Email is required.'),
    regPassword: Yup.string()
      .min(6, 'Password too short')
      .required('Password is required.'),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref('regPassword')], 'Passwords do not match')
      .required('Confirm password is required.'),
    phoneNumber: Yup.string().required('Phone number is required'),
  });

  // Notification Permission + FCM Token
  useEffect(() => {
    requestNotificationPermission();
    const getToken = async () => {
      try {
        const token = await requestToken();
        setFcmToken(token as string);
        console.log('FCM Token:', token);
      } catch (error) {
        console.log('Error getting FCM token', error);
      }
    };
    getToken();
  }, []);

  // Login Handler
  const handleLogin = async (values: { email: string; password: string }) => {
    setLoading(true);
    try {
      const data = { ...values, fcm_token: fcmToken };
      const response = await Login(data);

      if (
        response.data.user_type === 'user' ||
        response.data.user_type === 'customer'
      ) {
        await AsyncStorage.setItem('user_token', response.data.api_token);
        Store.dispatch(
          setUserData({
            username: response.data.username,
            id: response.data.id,
            first_name: response.data.first_name,
            last_name: response.data.last_name,
            email: response.data.email,
            status: response.data.status,
            last_notification_seen: null,
            uid: null,
            contact_number: response.data.contact_number,
            social_image: response.data.profile_image,
            user_type: response.data.user_type,
          }),
        );
        Store.dispatch(setEmail({ email: '' }));
        showToast('Logged in successfully', 'success');
        setTimeout(() => navigateToScreen(navigation, 'Tab'), 1500);
      }
    } catch (error: any) {
      console.log(
        'LOGIN ERROR:',
        JSON.stringify(error?.response?.data, null, 2),
      );
      const errMsg = error?.response?.data?.message || 'Something went wrong';
      if (error?.response?.data?.is_verfied === 0) {
        Store.dispatch(setRegData({ email: values.email }));
        setTimeout(() => navigateToScreen(navigation, 'Otp'), 1500);
      }
      showToast(errMsg, 'error');
    } finally {
      setLoading(false);
    }
  };

  // ✅ Register Handler
  const handleRegister = async (values: any) => {
    setLoading(true);
    try {
      // Validate phone before sending
      const isValidPhone = phoneInputRef.current?.isValidNumber(
        values.phoneNumber,
      );

      if (!isValidPhone) {
        showToast('Please enter a valid phone number', 'error');
        setLoading(false);
        return;
      }

      const data = {
        first_name: values.fullName,
        last_name: values.lastName,
        email: values.regEmail,
        password: values.regPassword,
        username: values.username,
        contact_number: values.phoneNumber, // already validated above
        confirmPassword: values.confirmPassword,
      };

      const response = await Register(data);

      if (response.data) {
        Store.dispatch(setRegData({ email: values.regEmail }));
        Store.dispatch(setEmail({ email: undefined }));
        showToast('Account created successfully', 'success');
        setTimeout(() => navigateToScreen(navigation, 'Otp'), 1500);
      }
    } catch (error: any) {
      const errMsg = error?.response?.data?.message || 'Something went wrong';
      showToast(errMsg, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle={'dark-content'} />
      <KeyboardAwareScrollView
        enableOnAndroid
        enableAutomaticScroll
        extraScrollHeight={Platform.OS === 'ios' ? 0 : 20} // reduce bottom gap
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        <View className="bg-white-50 shadow-sm items-center py-8 mt-10">
          <LogoText
            logoSource={<KikFixLogo width={300} height={100} />}
            title={t('onboarding.welcome')}
            subtitle={t('auth.yourTrusted')}
          />
          <View style={styles.tabsStyle}>
            {['login', 'register'].map(tab => {
              const isActive = activeTab === tab;
              return (
                <CustomButton
                  key={tab}
                  onPress={() => setActiveTab(tab as 'login' | 'register')}
                  className={`flex-1 py-2 rounded-2xl ${
                    isActive ? 'bg-white-50' : 'bg-transparent'
                  }`}
                  textStyle={{
                    ...typography.bodySmall,
                    color: isActive ? colors.black[900] : colors.gray[600],
                    textAlign: 'center',
                  }}
                  title={tab === 'login' ? t('auth.signIn') : t('auth.signUp')}
                />
              );
            })}
          </View>

          {activeTab === 'login' ? (
            <View className="space-y-6">
              <View className="mt-6">
                <Formik
                  initialValues={{ email: '', password: '' }}
                  validationSchema={LoginSchema}
                  onSubmit={handleLogin}
                >
                  {({
                    handleChange,
                    handleBlur,
                    handleSubmit,
                    values,
                    errors,
                    touched,
                  }) => (
                    <View>
                      <InputField
                        label={t('auth.email')}
                        value={values.email}
                        placeholder={t('auth.emailPlaceholder')}
                        keyboardType="email-address"
                        onChangeText={handleChange('email')}
                        onBlur={() => handleBlur('email')}
                        error={errors.email}
                        touched={touched.email}
                      />
                      <InputField
                        label={t('auth.password')}
                        value={values.password}
                        placeholder={t('auth.passwordPlaceholder')}
                        secureTextEntry
                        onChangeText={handleChange('password')}
                        onBlur={() => handleBlur('password')}
                        error={errors.password}
                        touched={touched.password}
                      />
                      <Text
                        onPress={() =>
                          navigateToScreen(navigation, 'forgotPassword')
                        }
                        style={{
                          ...typography.bodySmall,
                          color: colors.secondary[500],
                          alignSelf: 'flex-end',
                        }}
                      >
                        {t('auth.forgotPassword')}
                      </Text>
                      <CustomButton
                        className="rounded-md py-2 mt-10 h-12 items-center justify-center"
                        style={{
                          backgroundColor: loading
                            ? colors.secondary[20]
                            : colors.secondary[500],
                        }}
                        title={loading ? 'Logging....' : t('auth.signIn')}
                        textStyle={{
                          ...typography.h5,
                          color: colors.white[50],
                        }}
                        onPress={handleSubmit as any}
                      />
                    </View>
                  )}
                </Formik>
              </View>
            </View>
          ) : (
            <Formik
              initialValues={{
                fullName: '',
                lastName: '',
                username: '',
                regEmail: '',
                regPassword: '',
                confirmPassword: '',
                phoneNumber: '',
              }}
              validationSchema={RegisterSchema}
              onSubmit={handleRegister}
            >
              {({
                handleChange,
                handleBlur,
                handleSubmit,
                values,
                errors,
                touched,
                setFieldValue,
                setFieldTouched,
              }) => (
                <View className="space-y-6">
                  <View className="mt-8 items-center">
                    <InputField
                      label={t('auth.firstName')}
                      value={values.fullName}
                      placeholder={t('auth.firstNamePlaceHolder')}
                      onChangeText={handleChange('fullName')}
                      onBlur={() => handleBlur('fullName')}
                      error={errors.fullName}
                      touched={touched.fullName}
                    />
                    <InputField
                      label={t('auth.lastName')}
                      value={values.lastName}
                      placeholder={t('auth.lastNamePlaceholder')}
                      onChangeText={handleChange('lastName')}
                      onBlur={() => handleBlur('lastName')}
                      error={errors.lastName}
                      touched={touched.lastName}
                    />
                    <InputField
                      label={t('auth.Username')}
                      value={values.username}
                      placeholder={t('auth.usernamePlaceholder')}
                      onChangeText={handleChange('username')}
                      onBlur={() => handleBlur('username')}
                      error={errors.username}
                      touched={touched.username}
                    />
                    <InputField
                      label={t('auth.email')}
                      value={values.regEmail}
                      placeholder={t('auth.emailPlaceholder')}
                      keyboardType="email-address"
                      onChangeText={handleChange('regEmail')}
                      onBlur={() => handleBlur('regEmail')}
                      error={errors.regEmail}
                      touched={touched.regEmail}
                    />
                    <InputField
                      label={t("auth.password")}
                      value={values.regPassword}
                      placeholder={t('auth.passwordPlaceholder')}
                      secureTextEntry
                      onChangeText={handleChange('regPassword')}
                      onBlur={() => handleBlur('regPassword')}
                      error={errors.regPassword}
                      touched={touched.regPassword}
                    />
                    <InputField
                      label={t("auth.confirmPassword")}
                      value={values.confirmPassword}
                      placeholder={t("auth.confirmPasswordPlaceholder")}
                      secureTextEntry
                      onChangeText={handleChange('confirmPassword')}
                      onBlur={() => handleBlur('confirmPassword')}
                      error={errors.confirmPassword}
                      touched={touched.confirmPassword}
                    />
                    <View style={{ marginBottom: verticalScale(0) }}>
                      <Text style={styles.h6Black900}>{t("auth.phoneNumber")}</Text>
                      <PhoneInput
                        placeholderColor={'black'}
                        ref={phoneInputRef}
                        placeholder={t("auth.phoneNumberPlaceholder")}
                        value={values.phoneNumber}
                        defaultCountry="PK"
                        onChangeText={(phone: string) => {
                          setFieldTouched('phoneNumber', true);
                          setFieldValue('phoneNumber', phone);
                        }}
                        searchInputProps={{
                          style: {
                            height: 100,
                          },
                        }}
                        containerStyle={styles.phoneinputText}
                        textContainerStyle={styles.textContainer}
                        textInputStyle={styles.textInput}
                        textInputProps={{
                          keyboardType: 'phone-pad',
                          style: {
                            borderWidth: 0,
                            borderColor:
                              touched.phoneNumber && errors.phoneNumber
                                ? 'red'
                                : '#D9D9D9',
                            borderRadius: 10,
                            backgroundColor: '#F3F3F5',
                            color: 'black',
                          },
                        }}
                      />
                      {touched.phoneNumber && errors.phoneNumber && (
                        <Text
                          style={{ fontSize: 12, color: 'red', marginTop: 4 }}
                        >
                          {errors.phoneNumber}
                        </Text>
                      )}
                    </View>
                    {/* Phone Input */}
                  </View>
                  <CustomButton
                    className="rounded-md py-2 mt-10 h-12 items-center justify-center"
                    style={{
                      backgroundColor: loading
                        ? colors.secondary[20]
                        : colors.secondary[500],
                    }}
                    title={loading ? 'Creating....' : t('auth.signUp')}
                    textStyle={{
                      ...typography.h5,
                      color: colors.white[50],
                    }}
                    onPress={handleSubmit as any}
                  />
                </View>
              )}
            </Formik>
          )}
        </View>
        {/* Toggle Tabs */}
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
}
