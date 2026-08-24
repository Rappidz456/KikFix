import { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StatusBar,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { ArrowLeft, Edit, Plus, Trash, MapPin } from 'lucide-react-native';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import CustomButton from '@/components/Button';
import { colors } from '@/design-system';
import { styles } from './styles';
import { fontScale, horizontalScale, verticalScale } from '@/utils/screenSize';
import StackParamList from '@/types/stack';
import { useBottomSheet } from '@/context/BottomSheetContext';
import { useManageAddresses } from '@/hooks/useManageAddress';
import ENV from '@/config/env';
import Geocoder from 'react-native-geocoding';
import 'react-native-get-random-values';
import { navigateToScreen } from '@/utils/navigation';

Geocoder.init(ENV.KEY.API_KEY as string);

const ManageAddress = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const navigation = useNavigation<NavigationProp<StackParamList>>();
  const { openBottomSheet, closeBottomSheet } = useBottomSheet();

  const { fetchAddressList, addresses, loading, deleteUserAddress } =
    useManageAddresses();

  useEffect(() => {
    fetchAddressList();
  }, []);

  // function for not showing the duplicate address coming fron the api and return showToast and display the message Address already exists
  const newAddressList = addresses.filter(
    (address, index, self) =>
      index ===
      self.findIndex(
        t =>
          t.address === address.address &&
          t.postal_code === address.postal_code &&
          t.address_type === address.address_type,
      ),
  );

  const handleSheet = (id: string | number) => {
    openBottomSheet(
      <View style={{ alignItems: 'center', marginTop: verticalScale(10) }}>
        <Text style={styles.h4Red500}>
          Sure you want to delete your address?
        </Text>
        <View style={styles.bottomSheetInnerView}>
          <CustomButton
            title="No, Cancel"
            onPress={closeBottomSheet}
            style={styles.btnCancel}
            textStyle={styles.btnCancelText}
          />
          <CustomButton
            onPress={() => {
              closeBottomSheet();
              deleteUserAddress(id);
            }}
            title="Yes, Delete"
            style={styles.btnCancelYes}
            textStyle={styles.linkWhite100}
          />
        </View>
      </View>,
      ['25%'],
    );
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
              onPress={() =>
                navigation.navigate('Tab', {
                  screen: 'profile', // your tab screen name
                })
              }
              title=""
            />
            <Text style={styles.headerTitle}>Manage Address</Text>
            {addresses.length > 0 && (
              <CustomButton
                style={styles.addBtn}
                onPress={() => navigateToScreen(navigation, 'addAddress')}
                title="Add"
                textStyle={styles.addBtnText}
                element={<Plus size={16} color={colors.white[100]} />}
              />
            )}
          </View>
        </View>
        {loading ? (
          <View style={{ alignItems: 'center', marginTop: 40 }}>
            <ActivityIndicator size="large" color={colors.secondary[500]} />
          </View>
        ) : (
          <>
            {!addresses || addresses.length === 0 ? (
              <View style={styles.noCardsContainer}>
                <Text style={styles.noCardsText}>No Addresses Found</Text>
                <CustomButton
                  onPress={() => navigation.navigate('addAddress')}
                  title="Add new address"
                  style={styles.addNewBtn}
                  textStyle={styles.addBtnText}
                  element={<Plus size={16} color={colors.white[100]} />}
                />
              </View>
            ) : (
              newAddressList.map(addr => (
                <View key={addr.id} style={styles.addressView}>
                  <View style={styles.cardItem}>
                    <View style={styles.cardHeaderRow}>
                      <View style={styles.addressContainers}>
                        <View
                          style={{
                            width: horizontalScale(345),
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                          }}
                        >
                          <View
                            style={{
                              flexDirection: 'row',
                              gap: horizontalScale(10),
                              alignItems: 'center',
                              justifyContent: 'space-between',
                            }}
                          >
                            <View style={styles.iconCircle}>
                              <MapPin
                                size={fontScale(23)}
                                color={colors.secondary[500]}
                              />
                            </View>
                            <View>
                              <Text style={styles.h6Black900}>
                                {addr.address_type}
                              </Text>
                            </View>
                          </View>
                          <View style={styles.cardActions}>
                            <CustomButton
                              onPress={() =>
                                navigation.navigate('addAddress', {
                                  editingAddress: addr,
                                })
                              }
                              element={
                                <Edit size={20} color={colors.gray[600]} />
                              }
                              title=""
                            />
                            <CustomButton
                              onPress={() => handleSheet(addr.id)}
                              element={
                                <Trash size={20} color={colors.red[500]} />
                              }
                              title=""
                            />
                          </View>
                        </View>
                        <View style={styles.cardBody}>
                          <Text
                            style={styles.cardAddressLine}
                            numberOfLines={isExpanded ? 0 : 2}
                            onPress={() => setIsExpanded(prev => !prev)}
                          >
                            {addr.address}
                          </Text>
                          <Text style={styles.cardPostal}>
                            {addr.postal_code}
                          </Text>
                        </View>
                      </View>
                    </View>
                  </View>
                </View>
              ))
            )}
          </>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default ManageAddress;
