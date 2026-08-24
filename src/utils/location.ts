// utils/locationHelper.ts
import { Platform, PermissionsAndroid } from 'react-native';
import Geolocation from '@react-native-community/geolocation';
import Geocoder from 'react-native-geocoding';
import { request, PERMISSIONS, RESULTS } from 'react-native-permissions';
import ENV from '@/config/env';
import { setUserData } from '@/redux/Reducers/userSlice';
import { Store } from '@/redux/Store/store';

// ---------------------------------------------------
//  Types
// ---------------------------------------------------
export interface LocationResult {
  latitude: number;
  longitude: number;
  formattedAddress: string;
}

// ---------------------------------------------------
//  Initialization
// ---------------------------------------------------
Geocoder.init(ENV.KEY.API_KEY);

/**
 * Requests location permissions (iOS + Android compatible)
 */
const requestLocationPermission = async (): Promise<boolean> => {
  try {
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        {
          title: 'KikFix Location Access',
          message: 'KikFix needs your location to find nearby services.',
          buttonNeutral: 'Ask Me Later',
          buttonPositive: 'OK',
          buttonNegative: 'Cancel',
        },
      );

      return granted === PermissionsAndroid.RESULTS.GRANTED;
    } else {
      const result = await request(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);
      return result === RESULTS.GRANTED;
    }
  } catch (err) {
    return false;
  }
};

// ---------------------------------------------------
// 📍 Main Functions
// ---------------------------------------------------

/**
 * Fetches the current location (with address) and returns a Promise.
 * Handles both permission and reverse geocoding internally.
 *
 * @returns {Promise<LocationResult | null>} Location result or null on failure.
 */
export const getCurrentLocation = async (): Promise<LocationResult | null> => {
  const hasPermission = await requestLocationPermission();
  if (!hasPermission) {
    return null;
  }

  return new Promise((resolve, reject) => {
    Geolocation.getCurrentPosition(
      async position => {
        try {
          const { latitude, longitude } = position.coords;

          const json = await Geocoder.from(latitude, longitude);
          const formattedAddress =
            json.results?.[0]?.formatted_address || 'Unknown location';

          resolve({ latitude, longitude, formattedAddress });
        } catch (err) {
          reject(err);
        }
      },
      error => {
        reject(error);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
      },
    );
  });
};

/**
 * Fetches and updates the user's address in Redux store.
 * Useful for onboarding, profile setup, or auto-location updates.
 */
export const get_Current_Location = (): void => {
  // Prefer reading user snapshot from the store — hooks are not valid here.
  const user_data = Store.getState()?.user?.user;

  Geolocation.getCurrentPosition(
    async position => {
      try {
        const { latitude, longitude } = position.coords;

        const json = await Geocoder.from(latitude, longitude);
        const formattedAddress =
          json.results?.[0]?.formatted_address || 'Unknown location';

        Store.dispatch(
          setUserData({
            ...(user_data as any),
            address: formattedAddress,
          } as any),
        );
      } catch (_err) {}
    },
    _error => {},
    {
      enableHighAccuracy: true,
      timeout: 15000,
      maximumAge: 10000,
    },
  );
};
