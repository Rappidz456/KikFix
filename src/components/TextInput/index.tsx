import { useState, forwardRef } from 'react';
import {
  View,
  TextInput,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput as RNTextInput,
} from 'react-native';
import { colors, typography } from '../../design-system';
import { Eye, EyeOff } from 'lucide-react-native';
import {
  horizontalScale,
  verticalScale,
  fontScale,
} from '../../utils/screenSize';
import type { InputProps } from '../../types/input';

const InputField = forwardRef<RNTextInput, InputProps>(
  (
    {
      label,
      value,
      placeholder,
      editable,
      keyboardType = 'default',
      secureTextEntry,
      error,
      touched,
      maxLength,
      onChangeText,
      onBlur,
      onSubmitEditing,
      returnKeyType = 'done',
      customStyle,
    },
    ref,
  ) => {
    const [showPassword, setShowPassword] = useState(false);
    const [focused, setFocused] = useState(false);

    const isPassword = secureTextEntry;

    return (
      <View style={{ marginBottom: verticalScale(12) }}>
        <Text
          style={[
            typography.h6,
            { marginBottom: verticalScale(5), color: colors.black[900] },
          ]}
        >
          {label}
        </Text>

        <View style={{ position: 'relative' }}>
          <TextInput
            ref={ref}
            value={value}
            maxLength={maxLength}
            editable={editable}
            placeholder={placeholder}
            keyboardType={keyboardType}
            secureTextEntry={isPassword && !showPassword}
            onChangeText={onChangeText}
            onFocus={() => setFocused(true)}
            onBlur={() => {
              setFocused(false);
              onBlur();
            }}
            onSubmitEditing={onSubmitEditing}
            returnKeyType={returnKeyType}
            style={[
              styles.inputText,
              {
                borderColor: focused ? colors.secondary[500] : colors.gray[100],
                borderWidth: 1,
              },
              customStyle,
            ]}
            placeholderTextColor={'grey'}
          />
          {isPassword && (
            <TouchableOpacity
              onPress={() => setShowPassword(prev => !prev)}
              style={{
                position: 'absolute',
                right: horizontalScale(20),
                top: verticalScale(15),
              }}
            >
              {showPassword ? (
                <Eye size={fontScale(20)} color="grey" />
              ) : (
                <EyeOff size={fontScale(20)} color="grey" />
              )}
            </TouchableOpacity>
          )}
        </View>

        {touched && error ? (
          <Text style={styles.errorText}>{error}</Text>
        ) : null}
      </View>
    );
  },
);

export default InputField;

const styles = StyleSheet.create({
  inputText: {
    flexDirection: 'row',
    alignItems: 'center',
    height: verticalScale(50),
    paddingLeft: horizontalScale(18),
    fontSize: fontScale(14),
    backgroundColor: '#F3F3F5',
    borderRadius: 10,
    color: colors.black[900],
    width: horizontalScale(355),
  },
  errorText: {
    fontSize: fontScale(12),
    color: 'red',
    marginLeft: horizontalScale(5),
    marginTop: verticalScale(4),
  },
});
