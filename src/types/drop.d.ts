export interface SelectItem {
  label: string;
  value: string;
}

export interface SelectItemProps {
  items: SelectItem[];
  selectedValue?: string;
  onValueChange: (val: string) => void;
  placeholder?: string;
  leftIcon?: React.ReactNode;
  disabled?: boolean

  // Style overrides
  containerStyle?: ViewStyle;
  dropdownStyle?: ViewStyle;
  placeholderTextStyle?: TextStyle;
  selectedTextStyle?: TextStyle;
  itemTextStyle?: TextStyle;
  rightIconStyle?: ViewStyle;
  itemContainerStyle?: ViewStyle;
}