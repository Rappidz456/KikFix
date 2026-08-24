import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import * as LucideIcons from 'lucide-react-native';
import InputField from '@/components/TextInput';
import { useSelector, useDispatch } from 'react-redux';
import { RootSate } from '@/redux/Store/store';
import CustomButton from '@/components/Button';
import { colors, typography } from '@/design-system';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import StackParamList from '@/types/stack';
import { updateProfile } from '@/services/appServices/serviceCategory';
import { useToast } from '@/context/ToastContext';
import { setUserData } from '@/redux/Reducers/userSlice';
import { launchImageLibrary } from 'react-native-image-picker';
import { PhoneInput, PhoneInputRef } from 'rn-phone-input-field';
import { styles } from './styles';

const EditProfile = () => {
  const user_info = useSelector((state: RootSate) => state.user.user);
  const dispatch = useDispatch();
  const navigation = useNavigation<NavigationProp<StackParamList>>();
  const { showToast } = useToast();
  const phoneInputRef = React.useRef<PhoneInputRef>(null);

  const [isValidPhone, setIsValidPhone] = useState(true);
  const [profileImage, setProfileImage] = useState(
    user_info?.social_image ?? 'https://randomuser.me/api/po...jpg',
  );
  const [image, setImage] = useState<{
    uri: string;
    type: string;
    name: string;
  } | null>(null);
  const [first_name, setFirstName] = useState(user_info?.first_name ?? '');
  const [last_name, setLastName] = useState(user_info?.last_name ?? '');
  const [contact_number, setContactNumber] = useState(
    user_info?.contact_number ?? '',
  );
  const [updatedBackendData, setUpdatedBackendData] = useState(null);

  const [isChanged, setIsChanged] = useState(false);
  const [loading, setLoading] = useState(false);

  const handlePhoneChange = (phone: string) => {
    setContactNumber(phone);
    if (phoneInputRef.current) {
      setIsValidPhone(phoneInputRef.current.isValidNumber(phone));
    }
  };

  useEffect(() => {
    const formatted = user_info?.contact_number?.startsWith('')
      ? user_info.contact_number
      : `${user_info?.contact_number}`;
    setContactNumber(formatted);
  }, []);

  useEffect(() => {
    setIsChanged(
      first_name !== user_info?.first_name ||
        last_name !== user_info?.last_name ||
        contact_number !== user_info?.contact_number ||
        profileImage !== user_info?.social_image,
    );
  }, [first_name, last_name, contact_number, profileImage]);

  const pickImage = () => {
    launchImageLibrary({ mediaType: 'photo' }, res => {
      if (res.didCancel) return;
      const asset = res?.assets?.[0];
      if (!asset) return;

      setImage({
        uri: asset.uri || '',
        type: asset.type || 'image/jpeg',
        name: asset.fileName || `profile_${Date.now()}.jpg`,
      });
      setProfileImage(asset.uri as string);
    });
  };

  const handleSave = async () => {
    if (!isChanged) return;
    setLoading(true);
    try {
      const response = await updateProfile({
        first_name,
        last_name,
        contact_number,
        profile_image: image || undefined,
      });

      dispatch(
        setUserData({
          ...user_info,
          ...response.data,
          social_image: response.data.profile_image,
        }),
      );

      setUpdatedBackendData(response.data);
      showToast('Profile Updated Successfully', 'success');
      setLoading(false);
      return response;
    } catch (error: any) {
      setLoading(false);
      showToast(
        error?.response?.data?.message || 'Failed to update profile',
        'error',
      );
      console.log(error);
    }
  };

  const disableButton =
    !isChanged ||
    loading ||
    !first_name.trim() ||
    !last_name.trim() ||
    !contact_number.trim() ||
    !isValidPhone;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <CustomButton
          onPress={() => navigation.goBack()}
          className="p-2 bg-gray-100 rounded-full"
          element={<LucideIcons.ArrowLeft size={20} color="black" />}
          title=""
        />
        <Text
          style={{ ...typography.h3, marginLeft: 20, color: colors.black[900] }}
        >
          Edit Profile
        </Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="items-center mt-2">
          <View className="relative">
            <Image
              source={{ uri: profileImage }}
              className="w-28 h-28 rounded-full"
            />
            <CustomButton
              className="absolute -bottom-2 right-2 p-2 rounded-full"
              style={{ backgroundColor: colors.secondary[500] }}
              onPress={pickImage}
              element={<LucideIcons.Camera size={18} color="white" />}
              title=""
            />
          </View>
        </View>

        <View className="mt-8 px-6 space-y-4 items-center">
          <InputField
            label="First Name"
            value={first_name}
            onBlur={() => {}}
            onChangeText={setFirstName}
            placeholder={''}
          />
          <InputField
            label="Last Name"
            value={last_name}
            onBlur={() => {}}
            onChangeText={setLastName}
            placeholder={''}
          />

          <View>
            <Text style={styles.h6Black900}>Phone Number</Text>
            <PhoneInput
              ref={phoneInputRef}
              value={contact_number}
              defaultCountry="PK"
              onChangeText={handlePhoneChange}
              placeholderColor={'black'}
              placeholder={user_info?.contact_number}
              containerStyle={styles.phoneinputText}
              textInputStyle={styles.textInput}
            />
            {!isValidPhone && (
              <Text style={{ color: 'red', marginTop: 5 }}>
                Invalid phone number
              </Text>
            )}
          </View>
        </View>

        <View className="px-6 mt-12 mb-8 items-center">
          <TouchableOpacity
            disabled={disableButton}
            onPress={handleSave}
            style={{
              opacity: disableButton ? 0.5 : 1,
              height: 50,
              borderRadius: 8,
              width: 350,
              backgroundColor: colors.secondary[500],
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {loading ? (
              <ActivityIndicator size="small" color="white" />
            ) : (
              <Text style={{ ...typography.h6, color: 'white' }}>
                Save Changes
              </Text>
            )}
          </TouchableOpacity>
        </View>

        {/* ✅ Show Updated Data From Backend */}
      </ScrollView>
    </SafeAreaView>
  );
};

export default EditProfile;
