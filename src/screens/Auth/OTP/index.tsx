import { colors, typography } from '../../../design-system';
import {
  horizontalScale,
  verticalScale,
} from '../../../utils/screenSize';
import { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { OtpInput } from 'react-native-otp-entry';
import { useSelector } from 'react-redux';
import { RootSate } from '../../../redux/Store/store';
import { navigateToScreen } from '../../../utils/navigation';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import StackParamList from '../../../types/stack';
import {
  OTPSend,
  OTPVerify,
  password_reset,
  verify_otp_password,
} from '../../../services/authServices';
import CustomButton from '../../../components/Button';
import { useToast } from '@/context/ToastContext';
import { useRegisteredEmail } from '@/utils/reduxVar';

const OTP = () => {
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(120);
  const [isResendDisabled, setIsResendDisabled] = useState(true);
  const [otpCount, setOtpCount] = useState<number | null>(null);

  const navigation = useNavigation<NavigationProp<StackParamList>>();
  const reg_email = useRegisteredEmail();
  const user_email = useSelector((state: RootSate) => state.email.email?.email);
  const {showToast} = useToast();

  useEffect(() => {
    console.log('Registration', reg_email);
    console.log('Forgot', user_email);
    let interval: any;
    if (isResendDisabled) {
      interval = setInterval(() => {
        setTimer(prev => {
          if (prev === 1) {
            clearInterval(interval);
            setIsResendDisabled(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isResendDisabled]);

  const handleOtpChange = (value: string) => {
    setOtp(value);
    if (error) setError('');
  };

  const passwordreset = async () => {
    const data = {
      email: user_email,
      otp: Number(otp),
    };

    try {
      setLoading(true);
      const response = await verify_otp_password(data);
      showToast('OTP Verified', 'success');
      setTimeout(() => {
        navigateToScreen(navigation, 'resetVerify');
      }, 2000);
      return response.data;
    } catch (error: any) {
      const errMsg = error?.response?.data?.message;
      console.error('OTP Error:', errMsg);
      showToast(errMsg, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyPress = async () => {
    if (otp.length !== 6) {
      setError('Please enter a valid 6-digit code');
      return;
    }

    if (!reg_email) {
      passwordreset();
      return;
    }

    const data = {
      email: reg_email,
      otp: Number(otp),
    };

    console.log('Payload:', data);

    try {
      setLoading(true);
      const response = await OTPVerify(data);
      showToast('OTP Verified', 'success');
      setTimeout(() => {
        navigateToScreen(navigation, 'SignIn');
      }, 2000);
      console.log(response.data);
      return response.data;
    } catch (error: any) {
      const errMsg = error?.response?.data?.message;
      console.error('OTP Error:', errMsg);
      showToast(errMsg, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleResendReset = async () => {
    if (isResendDisabled) return;
    const data = { email: user_email };

    try {
      const result = await password_reset(data);
      const count = result?.otp_count;
      if (count !== undefined) {
        setOtpCount(count);
      }
      setOtp('');
      setError('');
      setIsResendDisabled(true);
      setTimer(120);
      showToast(result.message, 'success');
      console.log('OTP resent!');
      return result;
    } catch (error: any) {
      console.log(error);
      const errMsg = error?.response?.data?.message;
      showToast(errMsg, 'error');
    }
  };

  const handleResend = async () => {
    if (isResendDisabled) return;

    const data = {
      email: reg_email,
    };
    if (data.email === undefined) {
      handleResendReset();
      return;
    }

    try {
      const OTPReSend = await OTPSend(data);
      const count = OTPReSend?.otp_count;
      if (count !== undefined) {
        setOtpCount(count);
      }
      setOtp('');
      setError('');
      setIsResendDisabled(true);
      setTimer(120);
      showToast(OTPReSend.message, 'success');
      console.log('OTP resent!');
      return OTPReSend;
    } catch (error: any) {
      console.log(error);
      const errMsg = error?.response?.data?.message;
      showToast(errMsg, 'error');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.select({ ios: 'padding', android: undefined })}
    >
      <View style={styles.content}>
        <Text style={styles.title}>Enter Verification Code</Text>
        <Text style={[typography.bodySmall, styles.subtitle]}>
          We've sent a 6-digit code to your Email Address
        </Text>

        <OtpInput
          numberOfDigits={6}
          focusColor={colors.primary[40]}
          autoFocus
          placeholder=""
          blurOnFilled
          type="numeric"
          secureTextEntry={false}
          onTextChange={(text: any) => handleOtpChange(text)}
          theme={{
            inputsContainerStyle: {
              flexDirection: 'row',
              gap: 0,
            },
            pinCodeContainerStyle: styles.otpBox,
            pinCodeTextStyle: styles.otpText,
            focusStickStyle: { height: 0 },
          }}
        />

        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        {loading && (
          <ActivityIndicator
            style={{ marginTop: 16 }}
            size="small"
            color={colors.primary[40]}
          />
        )}
        <CustomButton
          style={styles.resendButton}
          onPress={handleResend}
          textStyle={[
            typography.bodySmall,
            isResendDisabled && { color: '#9CA3AF' },
          ]}
          title={
            isResendDisabled
              ? `Resend code in ${Math.floor(timer / 60)}:${(timer % 60)
                  .toString()
                  .padStart(2, '0')}`
              : 'Didn’t receive the code? Resend'
          }
        />
      </View>
      {otpCount !== null && (
        <Text style={{ marginTop: 16, color: '#6B7280', fontSize: 14 }}>
          OTP attempts: {otpCount}
        </Text>
      )}
      <CustomButton
        onPress={handleVerifyPress}
        title="Verify OTP"
        textStyle={styles.verifyText}
        style={styles.verifyBtn}
      />
      <CustomButton
        onPress={() => navigateToScreen(navigation, 'SignIn')}
        style={styles.verifyBtn}
        title="Go To Login"
        textStyle={styles.verifyText}
      />
    </KeyboardAvoidingView>
  );
};

export default OTP;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    paddingHorizontal: 30,
    alignItems: 'center',
  },
  title: {
    marginBottom: 8,
    ...typography.h5,
    color: colors.black[900],
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: 32,
    color: colors.black[900],
  },
  verifyBtn: {
    backgroundColor: colors.secondary[500],
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginTop: 24,
  },
  verifyText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  otpBox: {
    width: horizontalScale(45),
    height: verticalScale(45),
    borderWidth: 1.5,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
  },
  otpText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
  },
  errorText: {
    color: '#EF4444', // red-500
    marginTop: 12,
    fontSize: 14,
  },
  resendButton: {
    marginTop: 24,
  },
  resendText: {
    fontSize: 14,
    color: '#6B7280',
  },
});
