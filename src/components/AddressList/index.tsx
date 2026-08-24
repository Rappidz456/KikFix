import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { colors, typography } from '@/design-system';
import { horizontalScale, fontScale, verticalScale } from '@/utils/screenSize';
import { MapPin } from 'lucide-react-native';
import Address from '@/types/addresses';
import CustomButton from '../Button';

interface UpdatedAddressProps {
  selectedAddress: Address;
  onPress: () => void;
  handleSheet: () => void;
  title: string;
}

const UpdatedAddress = ({
  selectedAddress,
  onPress,
  handleSheet,
  title,
}: UpdatedAddressProps) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      className={`p-4 rounded-2xl border bg-green-50 border-green-500`}
      onPress={onPress}
    >
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <View>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View className="w-10 h-10 rounded-full bg-green-600 items-center justify-center mr-3">
              <MapPin size={fontScale(20)} color={colors.white[100]} />
            </View>
            <Text style={styles.h6Black900}>
              {selectedAddress.address_type}
            </Text>
          </View>
          <View className="top-2">
            <Text
              style={[
                styles.bodyXsBlack900,
                {
                  width: horizontalScale(260),
                },
              ]}
            >
              {selectedAddress.address},{selectedAddress.postal_code}
            </Text>
          </View>
        </View>
        <CustomButton
          textStyle={{
            color: colors.white[100],
            ...typography.link,
          }}
          onPress={handleSheet}
          style={styles.changebtn}
          title={title}
        />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  addressContainer: {
    width: horizontalScale(370),
  },
  textStyle: {
    ...typography.link,
    color: colors.black[900],
  },
  changebtn: {
    width: horizontalScale(90),
    height: verticalScale(32),
    borderRadius: 8,
    backgroundColor: colors.secondary[500],
    alignItems: 'center',
    justifyContent: 'center',
  },
  textSmall: {
    ...typography.bodySmall,
    color: colors.black[600],
  },
  addNewBtn: {
    backgroundColor: colors.secondary[500],
    width: horizontalScale(370),
    height: verticalScale(45),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
  },
  savedAddressContainer: {
    width: horizontalScale(355),
    height: verticalScale(50),
    borderRadius: 10,
    backgroundColor: colors.gray[100],
    marginBottom: verticalScale(10),
  },
  inputText: {
    height: verticalScale(50),
    paddingLeft: horizontalScale(18),
    fontSize: fontScale(15),
    color: 'black',
    borderColor: '#D9D9D9',
    backgroundColor: '#F3F3F5',
    borderRadius: 10,
    width: horizontalScale(355),
  },
  dropdownStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    height: verticalScale(40),
    paddingLeft: horizontalScale(18),
    borderColor: '#D9D9D9',
    backgroundColor: '#F3F3F5',
    borderRadius: 10,
    width: horizontalScale(170),
  },
  dropdownTimeStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    height: verticalScale(40),
    paddingLeft: horizontalScale(18),
    borderColor: '#D9D9D9',
    backgroundColor: '#F3F3F5',
    borderRadius: 10,
    width: horizontalScale(370),
  },
  clearIcon: {
    position: 'absolute',
    width: horizontalScale(20),
    height: verticalScale(20),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.black[100],
    borderRadius: 20,
    right: horizontalScale(25),
    top: verticalScale(16),
    zIndex: 10,
  },
  btn: {
    width: '100%', // w-full
    height: 48, // h-12 → 12 * 4px = 48px
    paddingHorizontal: 16, // px-4 → 4 * 4px
    paddingVertical: 8, // py-2 → 2 * 4px
    borderRadius: 8, // rounded-md
    backgroundColor: colors.secondary[500],
    flexDirection: 'row', // flex-row
    alignItems: 'center', // items-center
    justifyContent: 'center', // justify-center
  },
  btnChoose: {
    width: '90%', // w-full
    height: verticalScale(50), // h-12 → 12 * 4px = 48px
    borderRadius: 8, // rounded-md
    backgroundColor: colors.secondary[500],
    flexDirection: 'row', // flex-row
    alignItems: 'center', // items-center
    justifyContent: 'center', // justify-center
  },
  btnEnabled: {
    backgroundColor: colors.secondary[500],
  },
  btnDisabled: {
    backgroundColor: colors.gray[100],
  },
  calendarBtn: {
    marginTop: verticalScale(8),
    width: horizontalScale(370),
    height: verticalScale(45),
    backgroundColor: colors.gray[100],
    borderRadius: 15,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: horizontalScale(19),
  },
  secondary5005: {
    backgroundColor: colors.secondary[5],
    borderColor: colors.secondary[500],
  },
  h5Secondary500: {
    ...typography.h5,
    color: colors.secondary[500],
    width: horizontalScale(250),
  },
  bodySmall500: {
    ...typography.bodySmall,
    color: colors.secondary[500],
  },
  bodySmallTextCenter: {
    ...typography.h6,
    textAlign: 'center',
    color: colors.black[900],
  },
  linkBlack600: {
    ...typography.link,
    color: colors.black[900],
  },
  h6Black900: {
    ...typography.h6,
    color: colors.black[900],
  },
  bodyXsTextCenter: {
    ...typography.bodyXs,
    textAlign: 'center',
    color: colors.black[900],
  },
  loaderPos: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    left: horizontalScale(25),
    top: verticalScale(16),
    zIndex: 10,
  },
  addressView: {
    marginTop: verticalScale(5),
    zIndex: 1,
    flex: 1,
  },
  bodySmallBlack600: {
    ...typography.bodySmall,
    color: colors.black[600],
  },
  bodyXsBlack900: {
    ...typography.bodyXs,
    color: colors.black[900],
  },
});

export default UpdatedAddress;
