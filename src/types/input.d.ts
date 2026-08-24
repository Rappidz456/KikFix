import React from 'react';
import { TextInput, ViewStyle } from 'react-native';

interface InputProps {
  label: string;
  value: string;
  placeholder: string;
  keyboardType?: 'default' | 'email-address' | 'phone-pad' | 'numeric'| 'number-pad' | 'decimal-pad' | 'url';
  secureTextEntry?: boolean;
  error?: string;
  touched?: boolean;
  onChangeText: (text: string) => void;
  onBlur: () => any;
  onSubmitEditing?: () => void; // 👈 Optional prop for handling "Next"
  returnKeyType?: 'done' | 'next'; // 👈 Optional for customizing keyboard button
  maxLength?: number,
  customStyle?: ViewStyle
  editable?: boolean
}

export default InputProps;
