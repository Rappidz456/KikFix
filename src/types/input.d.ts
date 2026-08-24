import { ViewStyle } from 'react-native';

export type InputProps = {
  label: string;
  value: string;
  placeholder: string;
  keyboardType?:
    | 'default'
    | 'email-address'
    | 'phone-pad'
    | 'numeric'
    | 'number-pad'
    | 'decimal-pad'
    | 'url';
  secureTextEntry?: boolean;
  error?: string;
  touched?: boolean;
  onChangeText: (text: string) => void;
  onBlur: () => any;
  onSubmitEditing?: () => void;
  returnKeyType?: 'done' | 'next';
  style?: ViewStyle;
  customStyle?: ViewStyle;
  editable?: boolean;
  maxLength?: number;
};
