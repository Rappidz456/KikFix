import React from 'react';
import { ViewStyle, ImageStyle, TextStyle } from 'react-native';

export type LogoWithTextProps = {
  logoSource: React.ReactElement;
  title?: string;
  subtitle?: string;
  containerStyle?: ViewStyle;
  imageStyle?: ImageStyle;
  textStyle?: TextStyle;
  imageBack?: ViewStyle;
  customLogo?: ViewStyle;
};
