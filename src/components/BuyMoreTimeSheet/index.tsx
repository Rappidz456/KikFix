// components/BuyMoreTimeSheet.tsx

import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { verticalScale, horizontalScale } from '@/utils/screenSize';
import { typography, colors } from '@/design-system';
import CustomButton from '../Button';
import Select from '../Dropdown';
import { X } from 'lucide-react-native';

interface Props {
  userData: any;
  availableSlots: { label: string; value: string }[];
  onConfirm: (selectedTo: string) => void;
  onClose: () => void;
}

const BuyMoreTimeSheet: React.FC<Props> = ({
  userData,
  availableSlots,
  onConfirm,
  onClose,
}) => {
  const [selectedTo, setSelectedTo] = useState('');

  // Reset the state every time sheet mounts
  useEffect(() => {
    setSelectedTo('');
  }, []);

  return (
    <View key={userData?.id}>
      {/* Header */}
      <View style={{ alignItems: 'center', marginBottom: verticalScale(25) }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            width: horizontalScale(360),
          }}
        >
          <Text style={{ ...typography.h5, color: colors.black[900] }}>
            Buy More Time
          </Text>

          <CustomButton
            element={<X size={22} color={colors.gray[600]} />}
            onPress={onClose}
            title=""
          />
        </View>
      </View>

      {/* Time Selector */}
      <View
        style={{
          flexDirection: 'row',
          gap: horizontalScale(20),
          justifyContent: 'center',
        }}
      >
        <Select
          items={[{ label: userData.max_time, value: userData.max_time }]}
          selectedValue={userData?.max_time}
          onValueChange={() => {}}
          placeholder="From"
          dropdownStyle={styles.dropdownStyle}
          disabled={true}
        />

        <Select
          items={availableSlots}
          dropdownStyle={styles.dropdownStyle}
          selectedValue={selectedTo || undefined}
          onValueChange={(value: string) => setSelectedTo(value)}
          placeholder="To"
        />
      </View>

      {/* Confirm Button */}
      <CustomButton
        title="Confirm"
        style={{
          marginTop: verticalScale(30),
          backgroundColor: colors.secondary[500],
          paddingVertical: 12,
          borderRadius: 10,
        }}
        textStyle={{ color: 'white', ...typography.h6, textAlign: 'center' }}
        onPress={() => selectedTo && onConfirm(selectedTo)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  dropdownStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    height: verticalScale(40),
    paddingLeft: horizontalScale(18),
    borderColor: '#D9D9D9',
    color: 'black',
    backgroundColor: '#F3F3F5',
    borderRadius: 10,
    width: horizontalScale(170),
  },
});

export default BuyMoreTimeSheet;
