import React from "react";
import { ImageSourcePropType } from "react-native";

type CustomButtonProps = {
  title: string;
  element?: React.ReactElement | any
  icon?: ImageSourcePropType;
  onPress: () => void;
  style?: object;
  textStyle?: object;
  iconStyle?: object;
  disabled?: boolean;
  id?: string | number;
  className?: string;
  classNameText?: string;
  key?: string | number | null
};

export default CustomButtonProps;