import React, { forwardRef } from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import { Store } from '../../redux/Store/store';
import { setBookingData } from '../../redux/Reducers/bookingSlice';
import ENV from '../../config/env';
import { colors } from '../../design-system';
import {
  horizontalScale,
  verticalScale,
  fontScale,
} from '../../utils/screenSize';

interface AddressInputProps {
  loading?: boolean;
  booking_data?: any;
  date?: string;
  setCustomAddress?: (value: string) => void;
  onAddressSelect?: (data: any, details: any) => void;
}

const AddressInput = forwardRef<any, AddressInputProps>(
  (
    { loading = false, booking_data, date, setCustomAddress, onAddressSelect },
    ref,
  ) => {
    return (
      <View style={styles.wrapper}>
        <GooglePlacesAutocomplete
          ref={ref}
          placeholder={loading ? '' : 'Enter Street Address, city, state'}
          query={{
            key: ENV.KEY.API_KEY,
            language: 'en',
          }}
          autoFillOnNotFound={false}
          currentLocation={false}
          currentLocationLabel="Current location"
          debounce={0}
          disableScroll={false}
          enableHighAccuracyLocation={true}
          enablePoweredByContainer={false}
          fetchDetails={true}
          GooglePlacesDetailsQuery={{}}
          isRowScrollable={true}
          keyboardShouldPersistTaps="always"
          listUnderlayColor="#c8c7cc"
          listViewDisplayed="auto"
          keepResultsAfterBlur={false}
          minLength={1}
          numberOfLines={1}
          onFail={() => {}}
          onNotFound={() => {}}
          onPress={(data, details) => {
            if (onAddressSelect) onAddressSelect(data, details);

            const location = details;
            const formattedAddress = location?.formatted_address ?? '';

            if (booking_data) {
              Store.dispatch(
                setBookingData({
                  ...booking_data,
                  latitude: location?.geometry.location.lat,
                  longitude: location?.geometry.location.lng,
                  address: formattedAddress,
                  date,
                }),
              );
            }

            console.log('Details and data', details, data);
            setCustomAddress?.(formattedAddress);
          }}
          onTimeout={() =>
            console.warn('Google Places Autocomplete: request timeout')
          }
          predefinedPlaces={[]}
          predefinedPlacesAlwaysVisible={false}
          styles={{
            container1: { flex: 1 },
            container: styles.addressContainer,
            textInput: styles.inputText,
            row: styles.rowStyle, // ✅ each autocomplete row
            description: styles.descriptionStyle, // ✅ the main address text
            poweredContainer: { display: 'none' },
          }}
          suppressDefaultStyles={false}
          textInputHide={false}
          textInputProps={{
            placeholderTextColor: colors.black[100],
            editable: !loading,
            paddingRight: Platform.OS === 'ios' ? 0 : horizontalScale(40), // ✅ prevents text overlap inside input field
            textAlign: 'left',
            scrollEnabled: true,
            multiline: false,
          }}
          timeout={20000}
        />
      </View>
    );
  },
);

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
  },
  addressContainer: {
    width: horizontalScale(356),
  },
  inputText: {
    height: verticalScale(50),
    paddingLeft: horizontalScale(10),
    fontSize: fontScale(15),
    color: colors.black[900],
    borderColor: '#D9D9D9',
    backgroundColor: '#F3F3F5',
    borderRadius: 10,
    width: horizontalScale(356),
  },
  rowStyle: {
    backgroundColor: '#FFF',
    paddingVertical: 10,
    paddingHorizontal: 0,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },

  descriptionStyle: {
    color: '#000', // ✅ force dropdown text to black
    fontSize: fontScale(14),
    width: '100%',
  },
});

export default AddressInput;
