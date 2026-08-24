import { forwardRef } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { PhoneInput, PhoneInputProps } from 'rn-phone-input-field';
import { colors, typography } from '@/design-system';
import { horizontalScale, verticalScale, fontScale } from '@/utils/screenSize';

interface CustomPhoneInputProps extends Partial<PhoneInputProps> {
  value: string;
  onChangeText: (text: string) => void;
  error?: string;
  touched?: boolean;
  label?: string;
  onBlur: () => void;
  placeHolder: string;
}

const CustomPhoneInput = forwardRef<PhoneInputProps, CustomPhoneInputProps>(
  (
    {
      value,
      onChangeText,
      error,
      touched,
      label,
      onBlur,
      placeHolder,
      ...rest
    },
    ref,
  ) => {
    return (
      <>
        <View style={{}}>
          <Text
            style={[
              typography.h6,
              { marginBottom: verticalScale(5), color: colors.black[900] },
            ]}
          >
            {label}
          </Text>
        </View>
        <View style={{ position: 'relative' }}>
          <PhoneInput
            ref={ref}
            value={value}
            placeholder={placeHolder}
            defaultCountry="PK"
            placeholderColor="black"
            onChangeText={onChangeText}
            containerStyle={[
              styles.container,
              touched && error ? styles.errorContainer : null,
            ]}
            textInputStyle={styles.textInput}
            textContainerStyle={styles.textContainer}
            textInputProps={{
              keyboardType: 'phone-pad',
              style: {
                borderWidth: 0,
                backgroundColor: '#F3F3F5',
                color: 'black',
              },
            }}
            {...rest}
            searchInputProps={{
              style: {
                height: 100,
              },
            }}
            onBlur={onBlur}
          />
        </View>
      </>
    );
  },
);

export default CustomPhoneInput;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: horizontalScale(18),
    backgroundColor: '#F3F3F5',
    borderRadius: 10,
    borderWidth: 0,
    height: verticalScale(58),
    width: horizontalScale(355),
  },
  errorContainer: {
    borderWidth: 1,
    borderColor: 'red',
  },
  textContainer: {
    backgroundColor: '#F3F3F5',
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
    paddingVertical: 0,
    paddingHorizontal: 0,
    height: 0,
  },
  textInput: {
    fontSize: fontScale(15),
    color: colors.black[900],
    height: verticalScale(90),
    width: horizontalScale(200),
  },
});
