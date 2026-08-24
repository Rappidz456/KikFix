import React, { useState } from 'react';
import { View, Text, SafeAreaView, StyleSheet } from 'react-native';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { colors, typography } from '@/design-system';
import InputField from '@/components/TextInput';
import CustomButton from '@/components/Button';
import { create_password } from '@/services/authServices';
import { navigateToScreen } from '@/utils/navigation';
import StackParamList from '@/types/stack';
import { useUserEmail } from '@/utils/reduxVar';
import { useToast } from '@/context/ToastContext';

const ResetPassword = () => {
  const [loading, setLoading] = useState(false);

  const navigation = useNavigation<NavigationProp<StackParamList>>();
  const user_email = useUserEmail();
  const { showToast } = useToast();

  const validationSchema = Yup.object().shape({
    new_password: Yup.string()
      .min(6, 'Password must be at least 6 characters')
      .required('New password is required'),
    confirm_password: Yup.string()
      .oneOf([Yup.ref('new_password')], 'Passwords must match')
      .required('Please confirm your password'),
  });

  const handle_Password = async (values: any) => {
    const data = {
      email: user_email,
      password: values.new_password,
      password_confirmation: values.confirm_password,
    };

    try {
      setLoading(true);
      const response = await create_password(data);

      if (response) {
        showToast(response.message, 'success');
        setTimeout(() => {
          navigateToScreen(navigation, 'SignIn');
        }, 1000);
      }
    } catch (error: any) {
      const apiErrors = error?.response?.data?.errors?.password;
      if (apiErrors) {
        const allErrors = apiErrors.join('\n');
        showToast(allErrors, 'error');
      } else {
        showToast('Something went wrong', 'error');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Formik
        initialValues={{ new_password: '', confirm_password: '' }}
        validationSchema={validationSchema}
        onSubmit={handle_Password}
      >
        {({
          handleChange,
          handleBlur,
          handleSubmit,
          values,
          errors,
          touched,
        }) => (
          <View style={{ alignItems: 'center' }}>
            <Text
              style={{
                ...typography.h4,
                marginBottom: 20,
                color: colors.black[900],
              }}
            >
              Create New Password
            </Text>

            {/* New Password */}
            <InputField
              label="New Password"
              value={values.new_password}
              onChangeText={handleChange('new_password')}
              onBlur={() => handleBlur('new_password')}
              placeholder="Create a password"
              secureTextEntry
              error={
                touched.new_password && errors.new_password
                  ? errors.new_password
                  : ''
              }
            />

            {/* Confirm Password */}
            <InputField
              label="Confirm Password"
              value={values.confirm_password}
              onChangeText={handleChange('confirm_password')}
              onBlur={() => handleBlur('confirm_password')}
              placeholder="Confirm your password"
              secureTextEntry
              error={
                touched.confirm_password && errors.confirm_password
                  ? errors.confirm_password
                  : ''
              }
            />
            <CustomButton
              className="rounded-md w-80 h-12 items-center justify-center"
              style={{ backgroundColor: colors.secondary[500], marginTop: 20 }}
              title={loading ? 'Creating...' : 'Create'}
              textStyle={{ ...typography.h5, color: colors.white[50] }}
              onPress={handleSubmit as any}
            />
          </View>
        )}
      </Formik>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white[50],
    paddingHorizontal: 16,
  },
});

export default ResetPassword;
