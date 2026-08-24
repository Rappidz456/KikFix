// components/TabBarButton.tsx
import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSequence,
  withTiming,
  withSpring,
} from 'react-native-reanimated';
import { horizontalScale } from '@/utils/screenSize';

type Props = {
  children: React.ReactNode;
  onPress?: () => void;
  accessibilityState?: { selected?: boolean };
};

const TabBarButton: React.FC<Props> = ({ children, onPress }) => {
  const pressed = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 1 - 0.06 * pressed.value }],
  }));

  const handlePressIn = () => {
    pressed.value = withTiming(1, { duration: 80 });
  };
  const handlePressOut = () => {
    pressed.value = withSequence(
      withTiming(0, { duration: 120 }),
      withSpring(0, { stiffness: 200, damping: 8 }),
    );
  };

  const handlePress = () => {
    // allow parent navigation to run
    onPress && onPress();
  };

  return (
    <Pressable
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={handlePress}
      style={styles.pressable}
    >
      <Animated.View style={[animatedStyle]}>{children}</Animated.View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  pressable: {
    paddingHorizontal: horizontalScale(6),
    paddingVertical: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default TabBarButton;
