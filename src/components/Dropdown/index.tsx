import React from 'react';
import { View, StyleSheet, Text, ViewStyle, TextStyle } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import { Calendar, Check, ChevronDown } from 'lucide-react-native';
import {
  fontScale,
  horizontalScale,
  verticalScale,
} from '../../utils/screenSize';
import { SelectItemProps } from '../../types/drop';

const Select: React.FC<SelectItemProps> = ({
  items,
  selectedValue,
  onValueChange,
  placeholder = 'Select an option',
  leftIcon,
  disabled,
  containerStyle,
  dropdownStyle,
  placeholderTextStyle,
  selectedTextStyle,
  itemTextStyle,
  rightIconStyle,
  itemContainerStyle,
}) => {
  return (
    <View style={[styles.container, containerStyle]}>
      <Dropdown
        style={[styles.dropdown, dropdownStyle]}
        containerStyle={{ borderRadius: 10 }}
        placeholderStyle={[styles.placeholderStyle, placeholderTextStyle]}
        selectedTextStyle={[styles.selectedTextStyle, selectedTextStyle]}
        itemTextStyle={[styles.itemTextStyle, itemTextStyle]}
        data={items}
        labelField="label"
        valueField="value"
        placeholder={placeholder}
        value={selectedValue}
        onChange={item => onValueChange(item.value)}
        renderLeftIcon={() =>
          React.isValidElement(leftIcon) ? React.cloneElement(leftIcon) : null
        }
        renderRightIcon={() => (
          <View style={[styles.rightIcon, rightIconStyle]}>
            <ChevronDown size={18} color="#6B7280" />
          </View>
        )}
        renderItem={item => {
          const isSelected = item.value === selectedValue;
          return (
            <View style={[styles.item, itemContainerStyle]}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: horizontalScale(15),
                }}
              >
                {/* <Calendar color={'grey'} /> */}
                <Text
                  style={[
                    styles.itemTextStyle,
                    itemTextStyle,
                    isSelected && styles.selectedItemText,
                  ]}
                >
                  {item.label}
                </Text>
              </View>
              {isSelected && <Check size={16} color="#10B981" />}
            </View>
          );
        }}
        disable={disabled}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {},
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    height: verticalScale(50),
    paddingLeft: horizontalScale(18),
    fontSize: fontScale(14),
    borderColor: '#D9D9D9',
    backgroundColor: '#F3F3F5',
    borderRadius: 10,
    width: horizontalScale(370),
  },
  placeholderStyle: {
    fontSize: fontScale(15),
    color: '#9CA3AF',
  },
  selectedTextStyle: {
    fontSize: 14,
    color: '#111827',
  },
  itemTextStyle: {
    fontSize: 14,
    color: '#374151',
  },
  item: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  selectedItemText: {
    color: '#10B981',
    fontWeight: '600',
  },
  rightIcon: {
    marginRight: horizontalScale(12),
  },
});

export default Select;
