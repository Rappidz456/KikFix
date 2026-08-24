import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolateColor,
} from 'react-native-reanimated';
import { colors } from '@/design-system';
import { verticalScale } from '@/utils/screenSize';

interface Props {
  focused: boolean;
  label: string;
  icon: React.ReactNode;
}

const AnimatedTabItem = ({ focused, icon }: Props) => {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withTiming(focused ? 1 : 0, {
      duration: 300,
    });
  }, [focused]);

  const animatedStyle = useAnimatedStyle(() => ({
    width: 25 + progress.value * 60, // 40 → 100
    backgroundColor: interpolateColor(
      progress.value,
      [0, 1],
      ['transparent', colors.secondary[50]],
    ),
  }));

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.background, animatedStyle]} />
      <View style={styles.content}>{icon}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    bottom: verticalScale(8),
    overflow: 'visible',
  },
  background: {
    position: 'absolute',
    height: verticalScale(38),
    borderRadius: 20,
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default AnimatedTabItem;
