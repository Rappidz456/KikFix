import React, { useState } from 'react';
import { View, Text, SafeAreaView, StyleSheet } from 'react-native';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { colors, typography } from '@/design-system';
import { horizontalScale } from '@/utils/screenSize';
import InputField from '@/components/TextInput';
import CustomButton from '@/components/Button';
import { navigateToScreen } from '@/utils/navigation';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import StackParamList from '@/types/stack';
import { password_reset } from '@/services/authServices';
import { Store } from '@/redux/Store/store';
import { setEmail } from '@/redux/Reducers/resetSlice';
import { clearUserData } from '@/redux/Reducers/userSlice';
import { useToast } from '@/context/ToastContext';

const ForgotPassword = () => {
  const [loading, setLoading] = useState<boolean>(false);

  const navigation = useNavigation<NavigationProp<StackParamList>>();
  const { showToast } = useToast();

  const validationSchema = Yup.object().shape({
    email: Yup.string()
      .email('Enter a valid email')
      .required('Email is required'),
  });

  const send_email = async (email: string) => {
    if (loading) return;
    setLoading(true);
    try {
      const result = await password_reset({ email });
      const response = result.data;

      showToast('Success', 'success');
      Store.dispatch(setEmail({ email }));
      Store.dispatch(clearUserData());

      setTimeout(() => {
        navigateToScreen(navigation, 'Otp');
      }, 2000);

      return response;
    } catch (error: any) {
      const errorMsg = error?.response?.message || 'Something went wrong';
      console.log(error.message);
      showToast(errorMsg, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View>
        {/* Header */}
        <View style={{ alignItems: 'center' }}>
          <Text style={styles.h4Black900}>Forgot Password</Text>
          <Text style={styles.forgotText}>
            Don't Worry, It happens! Please Enter your Registered Email
          </Text>
        </View>

        {/* Form */}
        <Formik
          initialValues={{ email: '' }}
          validationSchema={validationSchema}
          onSubmit={async values => {
            await send_email(values.email);
          }}
        >
          {({
            handleChange,
            handleBlur,
            handleSubmit,
            values,
            errors,
            touched,
          }) => (
            <View style={{ marginTop: 20 }}>
              <InputField
                label="Email"
                value={values.email}
                placeholder="Enter your email"
                keyboardType="email-address"
                onChangeText={handleChange('email')}
                onBlur={() => handleBlur('email')}
                error={errors.email}
                touched={touched.email}
              />

              <CustomButton
                className="rounded-md h-12 items-center justify-center"
                style={{
                  backgroundColor: colors.secondary[500],
                  marginTop: 12,
                }}
                title={loading ? 'Sending...' : 'Send'}
                textStyle={{ ...typography.h5, color: colors.white[50] }}
                onPress={handleSubmit}
              />
            </View>
          )}
        </Formik>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white[100],
    paddingHorizontal: horizontalScale(20),
  },
  h4Black900: {
    ...typography.h4,
    color: colors.black[900],
  },
  forgotText: {
    ...typography.bodySmall,
    width: horizontalScale(300),
    color: colors.gray[500],
    textAlign: 'center',
    marginTop: 8,
  },
});

export default ForgotPassword;