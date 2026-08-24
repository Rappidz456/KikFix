import { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StatusBar,
  ActivityIndicator,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  PermissionsAndroid,
  Linking,
  Alert,
} from 'react-native';
import { ArrowLeft, X, Navigation } from 'lucide-react-native';
import {
  NavigationProp,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import CustomButton from '@/components/Button';
import { colors } from '@/design-system';
import { styles } from '../styles';
import { verticalScale } from '@/utils/screenSize';
import InputField from '@/components/TextInput';
import StackParamList from '@/types/stack';
import { useManageAddresses } from '@/hooks/useManageAddress';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { useUserSteps } from '@/utils/reduxVar';
import { navigateToScreen } from '@/utils/navigation';
import AddressInput from '@/components/GooglePlacesAutoComplete';
import ENV from '@/config/env';
import Geocoder from 'react-native-geocoding';
import 'react-native-get-random-values';
import { PERMISSIONS, request, RESULTS } from 'react-native-permissions';
import Geolocation from '@react-native-community/geolocation';
import { useToast } from '@/context/ToastContext';
import postalCodes from 'postal-codes-js';
import DeviceInfo from 'react-native-device-info';

Geocoder.init(ENV.KEY.API_KEY as string);

const AddressSchema = Yup.object().shape({
  address1: Yup.string().required('Address Line 1 is required'),
  postalCode: Yup.string()
    .required('Postal code is required')
    .test(
      'is-valid-postal-code',
      'Enter a valid postal code',
      function (value) {
        const { country } = this.parent;
        if (!value) return false;
        if (!country) return false; // no country => cannot validate
        const result = postalCodes.validate(country, value);
        return result === true;
      },
    ),
});

const ManageAddress = () => {
  const [address, setAddress] = useState('');
  const [currentLocationDisabled, setCurrentLocationDisabled] = useState(false);
  const [isLoading, setLoading] = useState(false);
  const [isPostalLocked, setPostalLocked] = useState(false);

  const navigation = useNavigation<NavigationProp<StackParamList>>();
  const booking_steps = useUserSteps();
  const placesRef = useRef<any>(null);
  const route = useRoute();
  const { step, editingAddress } = (route.params as any) ?? {};

  const {
    fetchAddressList,
    isAdding,
    addresses,
    handleCreateAddress,
    isLoadingSave,
    handleUpdateAddress,
  } = useManageAddresses();
  const { showToast } = useToast();

  useEffect(() => {
    fetchAddressList();
    console.log('Update Address Data', editingAddress);
  }, []);

  const onLocationTurnOn = async (setFieldValue: any) => {
    setAddress('');
    placesRef.current?.setAddressText('');
    setLoading(true);

    const isLocationEnabled = await DeviceInfo.isLocationEnabled();

    if (!isLocationEnabled) {
      setLoading(false);
      Alert.alert(
        'Enable Location',
        'Your device location is turned off. Please enable GPS/location services.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Open Settings', onPress: () => Linking.openSettings() },
        ],
      );
      return;
    }

    try {
      let permissionGranted = false;
      if (Platform.OS === 'android') {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          {
            title: 'KikFix',
            message: 'KikFix wants to know your location',
            buttonNeutral: 'Ask Me Later',
            buttonPositive: 'Ok',
            buttonNegative: 'Cancel',
          },
        );
        permissionGranted = granted === PermissionsAndroid.RESULTS.GRANTED;
      } else if (Platform.OS === 'ios') {
        const result = await request(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);
        permissionGranted = result === RESULTS.GRANTED;
      }

      if (!permissionGranted) {
        console.log('Location permission denied');
        setLoading(false);
        return;
      }

      Geolocation.getCurrentPosition(
        async position => {
          try {
            const { latitude, longitude } = position.coords;

            const json = await Geocoder.from(latitude, longitude);
            const result = json.results[0];
            const formattedAddress =
              result?.formatted_address || 'Unknown location';
            const components = result?.address_components || [];

            const getMainTitle = (components: any) => {
              const locality =
                components.find((c: { types: string[] }) =>
                  c.types.includes('locality'),
                )?.long_name || '';
              const sublocality =
                components.find((c: { types: string[] }) =>
                  c.types.includes('sublocality'),
                )?.long_name || '';
              const adminArea =
                components.find((c: { types: string[] }) =>
                  c.types.includes('administrative_area_level_1'),
                )?.long_name || '';
              return locality || sublocality || adminArea || '';
            };

            const mainTitle = getMainTitle(components);
            const postalCode =
              components.find(c => c.types.includes('postal_code'))
                ?.long_name || '';

            const countryCode =
              components.find(c => c.types.includes('country'))?.short_name ||
              '';

            placesRef.current?.setAddressText(formattedAddress);
            setFieldValue('address1', formattedAddress);
            setFieldValue('postalCode', postalCode);
            setPostalLocked(true);
            setFieldValue('type', mainTitle);
            setFieldValue('lat', latitude);
            setFieldValue('long', longitude);
            setFieldValue('country', countryCode);
            setAddress(formattedAddress);
            setCurrentLocationDisabled(true);
          } catch (err) {
            console.log('Geocoding error:', err);
          } finally {
            setLoading(false);
          }
        },
        error => {
          console.log('Error getting location:', error.message);
          setLoading(false);
        },
        { enableHighAccuracy: false, timeout: 10000 },
      );
    } catch (err) {
      console.log('Permission error:', err);
      setLoading(false);
    }
  };

  const handleNavigation = () => {
    if ((booking_steps ?? 0) > 4) {
      navigateToScreen(navigation, 'Cust', {
        step: 5,
        step_data: 5,
      });
      return;
    }
    navigation.navigate('manage_address');
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}
    >
      <StatusBar barStyle="dark-content" />
      <ScrollView
        className="flex-1 bg-white-50 mt-10"
        keyboardShouldPersistTaps="handled"
      >
        {/* HEADER */}
        <View style={styles.headerWrapper}>
          <View style={styles.headerRow}>
            <CustomButton
              element={<ArrowLeft size={15} />}
              style={styles.backBtn}
              onPress={handleNavigation}
              title=""
            />
            <Text style={styles.headerTitle}>
              {editingAddress
                ? 'Edit Address'
                : isAdding
                ? 'Add Address'
                : null}
            </Text>
          </View>
        </View>

        {/* FORM */}
        {(isAdding || editingAddress) && step === 5 ? (
          <Formik
            initialValues={{
              id: editingAddress?.id || undefined,
              type: editingAddress?.address_type || '',
              address1: editingAddress?.address || '',
              address2: editingAddress?.address2 || '',
              postalCode: editingAddress?.postal_code || '',
              lat: editingAddress?.lat,
              long: editingAddress?.long,
              country: editingAddress?.country, // added country field
            }}
            validationSchema={AddressSchema}
            onSubmit={values => {
              // Normalize the inputs
              const newAddressStr = values.address1.trim().toLowerCase();
              const newPostal = values.postalCode.trim();
              const newType = values.type.trim().toLowerCase();

              // Check duplicate in existing list
              const isDuplicate = addresses.some(addr => {
                if (editingAddress && addr.id === editingAddress.id)
                  return false; // exclude current editing address
                return (
                  (addr.address || '').trim().toLowerCase() === newAddressStr &&
                  (addr.postal_code || '').trim() === newPostal &&
                  (addr.address_type || '').trim().toLowerCase() === newType
                );
              });

              if (isDuplicate) {
                showToast('This address already exists', 'warning');
                return; // stop form submission
              }

              // Proceed normally
              if (editingAddress) {
                handleUpdateAddress(values, editingAddress?.id);
              } else {
                handleCreateAddress(values, step);
              }
            }}
          >
            {({
              handleChange,
              handleBlur,
              handleSubmit,
              values,
              errors,
              touched,
              setFieldValue,
            }) => {
              useEffect(() => {
                if (editingAddress) {
                  setAddress(editingAddress.address || '');
                  placesRef.current?.setAddressText(
                    editingAddress.address || '',
                  );
                  const country = editingAddress.country || 'PK'; // fallback
                  setFieldValue('country', country);
                  setFieldValue('type', editingAddress.address_type || '');
                  setFieldValue('postalCode', editingAddress.postal_code || '');
                  setFieldValue('address1', editingAddress.address || '');
                  if (
                    editingAddress.lat !== undefined &&
                    editingAddress.long !== undefined
                  ) {
                    setFieldValue('lat', editingAddress.lat.toString());
                    setFieldValue('long', editingAddress.long);
                  }
                } else {
                  setAddress('');
                  placesRef.current?.setAddressText('');
                  setFieldValue('lat', null);
                  setFieldValue('long', null);
                  setFieldValue('country', '');
                }
              }, [editingAddress]);

              return (
                <View style={styles.formCard}>
                  <TouchableOpacity
                    onPress={() => onLocationTurnOn(setFieldValue)}
                    disabled={currentLocationDisabled}
                    className={`w-full mb-3 flex-row items-center gap-2 h-12 px-4 py-2 border rounded-md ${
                      currentLocationDisabled
                        ? 'bg-gray-200 border-gray-200'
                        : 'bg-white border-gray-300'
                    }`}
                  >
                    <Navigation className="w-4 h-4" />
                    <Text style={styles.textStyle}>
                      {isLoading
                        ? 'Getting Location...'
                        : 'Use Current Location'}
                    </Text>
                  </TouchableOpacity>

                  <View
                    style={{
                      marginTop: verticalScale(10),
                      flex: 1,
                      zIndex: 1,
                    }}
                  >
                    <Text style={styles.h6Black900}>Address</Text>
                    <AddressInput
                      loading={isLoading}
                      ref={placesRef}
                      onAddressSelect={(data, details) => {
                        const formatted =
                          details?.formatted_address || data.description;
                        const lat = details?.geometry?.location?.lat || null;
                        const lng = details?.geometry?.location?.lng || null;

                        const postalCode =
                          details?.address_components?.find(
                            (component: { types: string[] }) =>
                              component.types.includes('postal_code'),
                          )?.long_name || '';

                        const mainTitle =
                          details?.address_components?.find(
                            (component: { types: string[] }) =>
                              component.types.includes('locality') ||
                              component.types.includes('sublocality') ||
                              component.types.includes(
                                'administrative_area_level_1',
                              ),
                          )?.long_name || '';

                        const countryCode =
                          details?.address_components?.find(
                            (c: { types: string }) =>
                              c.types.includes('country'),
                          )?.short_name || '';

                        setAddress(formatted);
                        setFieldValue('lat', lat);
                        setFieldValue('long', lng);
                        setFieldValue('address1', formatted);
                        setFieldValue('postalCode', postalCode);
                        setPostalLocked(true);
                        setFieldValue('type', mainTitle);
                        setFieldValue('country', countryCode);
                        placesRef.current?.setAddressText(formatted);
                      }}
                      setCustomAddress={value => {
                        setFieldValue('address1', value);
                        setAddress(value);
                        placesRef.current?.setAddressText(value);
                      }}
                    />

                    {address.length > 0 && (
                      <TouchableOpacity
                        style={styles.clearIcon}
                        onPress={() => {
                          setFieldValue('address1', '');
                          setFieldValue('lat', null);
                          setFieldValue('long', null);
                          setFieldValue('country', '');
                          setFieldValue('postalCode', '');
                          setPostalLocked(false);
                          placesRef.current?.setAddressText('');
                          setAddress('');
                          setCurrentLocationDisabled(false);
                          setFieldValue('postalCode', '');
                        }}
                      >
                        <X size={12} color={colors.white[100]} />
                      </TouchableOpacity>
                    )}

                    {isLoading && (
                      <View style={styles.loaderPos}>
                        <ActivityIndicator
                          size="small"
                          color={colors.primary[500]}
                        />
                      </View>
                    )}

                    {errors.address1 && touched.address1 && (
                      <Text style={styles.errorText}>
                        {errors.address1 as string}
                      </Text>
                    )}

                    <InputField
                      label="Postal / ZIP Code"
                      placeholder="Postal / ZIP code"
                      keyboardType="default"
                      editable={!isPostalLocked}
                      value={values.postalCode}
                      onChangeText={handleChange('postalCode')}
                      onBlur={() => handleBlur('postalCode')}
                      error={
                        typeof errors.postalCode === 'string'
                          ? errors.postalCode
                          : Array.isArray(errors.postalCode)
                          ? errors.postalCode.join(', ')
                          : undefined
                      }
                      touched={!!touched.postalCode}
                    />
                  </View>

                  <CustomButton
                    title={
                      isLoadingSave
                        ? 'Saving....'
                        : editingAddress
                        ? 'Update Address'
                        : 'Save Address'
                    }
                    onPress={() => {
                      handleSubmit();
                      setCurrentLocationDisabled(false);
                    }}
                    style={[styles.saveBtn]}
                    textStyle={styles.saveBtnText}
                  />

                  <CustomButton
                    title="Cancel"
                    onPress={() => {
                      navigation.navigate('manage_address');
                      setCurrentLocationDisabled(false);
                    }}
                    style={styles.cancelBtn}
                    textStyle={styles.cancelText}
                  />
                </View>
              );
            }}
          </Formik>
        ) : (
          (isAdding || editingAddress) && (
            <Formik
              initialValues={{
                id: editingAddress?.id || undefined,
                type: editingAddress?.address_type || '',
                address1: editingAddress?.address || '',
                address2: editingAddress?.address2 || '',
                postalCode: editingAddress?.postal_code || '',
                lat: editingAddress?.lat,
                long: editingAddress?.long,
                country: editingAddress?.country, // added country field
              }}
              validationSchema={AddressSchema}
              onSubmit={values => {
                const normalizeAddressWithoutPostal = (address: string) =>
                  address
                    .replace(/\b\d{5}\b/g, '') // remove any postal code
                    .replace(/\s+/g, ' ')
                    .replace(/,/g, '')
                    .trim()
                    .toLowerCase();

                const newAddrNorm = normalizeAddressWithoutPostal(
                  values.address1,
                );

                // ❗ Find a matching address that is NOT the one being edited
                const matchedAddress = addresses.find(addr => {
                  if (editingAddress && addr.id === editingAddress.id)
                    return false;
                  const existingNorm = normalizeAddressWithoutPostal(
                    addr.address || '',
                  );
                  return existingNorm === newAddrNorm;
                });

                // CASE-1: Creating new address → block if duplicate
                if (!editingAddress && matchedAddress) {
                  showToast('This address already exists', 'warning');
                  return;
                }

                // CASE-2: Editing existing address → always allow saving
                if (editingAddress) {
                  handleUpdateAddress(values, editingAddress.id);
                  return;
                }

                // CASE-3: Creating new unique address
                handleCreateAddress(values, step);
              }}
            >
              {({
                handleChange,
                handleBlur,
                handleSubmit,
                values,
                errors,
                touched,
                setFieldValue,
              }) => {
                useEffect(() => {
                  if (editingAddress) {
                    setAddress(editingAddress.address || '');
                    placesRef.current?.setAddressText(
                      editingAddress.address || '',
                    );
                    const country = editingAddress.country || 'PK'; // fallback
                    setFieldValue('country', country);
                    setFieldValue('type', editingAddress.address_type || '');
                    setFieldValue(
                      'postalCode',
                      editingAddress.postal_code || '',
                    );
                    setFieldValue('address1', editingAddress.address || '');
                    if (
                      editingAddress.lat !== undefined &&
                      editingAddress.long !== undefined
                    ) {
                      setFieldValue('lat', editingAddress.lat.toString());
                      setFieldValue('long', editingAddress.long);
                    }
                  } else {
                    setAddress('');
                    placesRef.current?.setAddressText('');
                    setFieldValue('lat', null);
                    setFieldValue('long', null);
                    setFieldValue('country', '');
                  }
                }, [editingAddress]);

                return (
                  <View style={styles.formCard}>
                    <TouchableOpacity
                      onPress={() => onLocationTurnOn(setFieldValue)}
                      disabled={currentLocationDisabled}
                      className={`w-full mb-3 flex-row items-center gap-2 h-12 px-4 py-2 border rounded-md ${
                        currentLocationDisabled
                          ? 'bg-gray-200 border-gray-200'
                          : 'bg-white border-gray-300'
                      }`}
                    >
                      <Navigation className="w-4 h-4" />
                      <Text style={styles.textStyle}>
                        {isLoading
                          ? 'Getting Location...'
                          : 'Use Current Location'}
                      </Text>
                    </TouchableOpacity>

                    <View
                      style={{
                        marginTop: verticalScale(10),
                        flex: 1,
                        zIndex: 1,
                      }}
                    >
                      <Text style={styles.h6Black900}>Address</Text>
                      <AddressInput
                        loading={isLoading}
                        ref={placesRef}
                        onAddressSelect={(data, details) => {
                          const formatted =
                            details?.formatted_address || data.description;
                          const lat = details?.geometry?.location?.lat || null;
                          const lng = details?.geometry?.location?.lng || null;

                          const postalCode =
                            details?.address_components?.find(
                              (component: { types: string[] }) =>
                                component.types.includes('postal_code'),
                            )?.long_name || '';

                          const mainTitle =
                            details?.address_components?.find(
                              (component: { types: string[] }) =>
                                component.types.includes('locality') ||
                                component.types.includes('sublocality') ||
                                component.types.includes(
                                  'administrative_area_level_1',
                                ),
                            )?.long_name || '';

                          const countryCode =
                            details?.address_components?.find(
                              (c: { types: string }) =>
                                c.types.includes('country'),
                            )?.short_name || '';

                          setAddress(formatted);
                          setFieldValue('lat', lat);
                          setFieldValue('long', lng);
                          setFieldValue('address1', formatted);
                          setFieldValue('postalCode', postalCode);
                          setFieldValue('type', mainTitle);
                          setFieldValue('country', countryCode);
                          placesRef.current?.setAddressText(formatted);
                        }}
                        setCustomAddress={value => {
                          setFieldValue('address1', value);
                          setAddress(value);
                          placesRef.current?.setAddressText(value);
                        }}
                      />

                      {address.length > 0 && (
                        <TouchableOpacity
                          style={styles.clearIcon}
                          onPress={() => {
                            setFieldValue('address1', '');
                            setFieldValue('lat', null);
                            setFieldValue('long', null);
                            setFieldValue('country', '');
                            setFieldValue('postalCode', '');
                            placesRef.current?.setAddressText('');
                            setAddress('');
                            setCurrentLocationDisabled(false);
                            setFieldValue('postalCode', '');
                          }}
                        >
                          <X size={12} color={colors.white[100]} />
                        </TouchableOpacity>
                      )}

                      {isLoading && (
                        <View style={styles.loaderPos}>
                          <ActivityIndicator
                            size="small"
                            color={colors.primary[500]}
                          />
                        </View>
                      )}

                      {errors.address1 && touched.address1 && (
                        <Text style={styles.errorText}>
                          {errors.address1 as string}
                        </Text>
                      )}

                      <InputField
                        label="Postal / ZIP Code"
                        placeholder="Postal / ZIP code"
                        keyboardType="numeric"
                        value={values.postalCode}
                        editable={!isPostalLocked}
                        onChangeText={handleChange('postalCode')}
                        onBlur={() => handleBlur('postalCode')}
                        error={
                          typeof errors.postalCode === 'string'
                            ? errors.postalCode
                            : Array.isArray(errors.postalCode)
                            ? errors.postalCode.join(', ')
                            : undefined
                        }
                        touched={!!touched.postalCode}
                      />
                    </View>

                    <CustomButton
                      title={
                        isLoadingSave
                          ? 'Saving....'
                          : editingAddress
                          ? 'Update Address'
                          : 'Save Address'
                      }
                      onPress={() => {
                        handleSubmit();
                        setCurrentLocationDisabled(false);
                      }}
                      style={[styles.saveBtn]}
                      textStyle={styles.saveBtnText}
                    />

                    <CustomButton
                      title="Cancel"
                      onPress={() => {
                        navigation.navigate('manage_address');
                        setCurrentLocationDisabled(false);
                      }}
                      style={styles.cancelBtn}
                      textStyle={styles.cancelText}
                    />
                  </View>
                );
              }}
            </Formik>
          )
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default ManageAddress;
