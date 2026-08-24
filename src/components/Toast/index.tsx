import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  Animated,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Platform,
} from 'react-native';
import {
  X,
  CheckCircle,
  AlertTriangle,
  Info,
  XCircle,
} from 'lucide-react-native';
import { colors } from '../../design-system';
import { verticalScale } from '../../utils/screenSize';
import CustomButton from '../Button';

interface ToastProps {
  visible: boolean;
  message: string;
  type?: 'success' | 'error' | 'warning';
  onClose: () => void;
  autoHide?: boolean;
  duration?: number;
}

const SCREEN_HEIGHT = Dimensions.get('window').height;

const Toast: React.FC<ToastProps> = ({
  visible,
  message,
  type = 'error',
  onClose,
  autoHide = true,
  duration = 3000,
}) => {
  const slideAnim = useRef(new Animated.Value(SCREEN_HEIGHT)).current;

  useEffect(() => {
    if (visible) {
      Animated.timing(slideAnim, {
        toValue: SCREEN_HEIGHT - 140,
        duration: 300,
        useNativeDriver: false,
      }).start();

      if (autoHide) {
        const timer = setTimeout(onClose, duration);
        return () => clearTimeout(timer);
      }
    } else {
      Animated.timing(slideAnim, {
        toValue: SCREEN_HEIGHT,
        duration: 300,
        useNativeDriver: false,
      }).start();
    }
  }, [visible]);

  const getToastColor = () => {
    switch (type) {
      case 'success':
        return colors.secondary[500];
      case 'warning':
        return '#F59E0B';
      case 'error':
      default:
        return '#EF4444';
    }
  };

  const getIcon = () => {
    switch (type) {
      case 'success':
        return <CheckCircle color="white" size={18} />;
      case 'warning':
        return <AlertTriangle color="white" size={18} />;
      case 'error':
      default:
        return <XCircle color="white" size={18} />;
    }
  };

  return (
    <Animated.View
      style={[
        styles.toastContainer,
        {
          top: slideAnim,
        },
      ]}
    >
      <View style={[styles.toast, { backgroundColor: getToastColor() }]}>
        {getIcon()}
        <Text style={styles.toastText}>{message}</Text>
        <CustomButton
          element={<X color="white" size={18} />}
          onPress={onClose}
          title=""
        />
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  toastContainer: {
    marginTop: Platform.OS === 'android' ? verticalScale(50) : 0,
    position: 'absolute',
    alignSelf: 'center',
    zIndex: 9999,
  },
  toast: {
    borderRadius: 50,
    paddingVertical: 12,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    elevation: 5,
  },
  toastText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
  },
});

export default Toast;
