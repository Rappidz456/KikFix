// src/components/RatingSheet.tsx
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Star } from 'lucide-react-native';
import { colors } from '@/design-system';
import CustomButton from '../Button';
import { verticalScale } from '@/utils/screenSize';

interface RatingSheetProps {
  onSubmit: (rating: number) => void;
  onCancel?: () => void;
  loading?: boolean;
}

const RatingSheet: React.FC<RatingSheetProps> = ({
  onSubmit,
  onCancel,
  loading = false,
}) => {
  const [rating, setRating] = useState<number>(0);

  return (
    <View className="bottom-8">
      <Text className="text-lg font-semibold mb-3 text-center">
        Rate Your Fixer
      </Text>

      {/* ⭐ Star Rating Row */}
      <View className="flex-row justify-center ">
        {[1, 2, 3, 4, 5].map(num => (
          <CustomButton
            key={num}
            onPress={() => setRating(num)}
            element={
              <Star
                size={40}
                color={num <= rating ? colors.secondary[500] : colors.gray[500]}
                fill={num <= rating ? colors.secondary[500] : 'transparent'}
                style={{ marginHorizontal: 6 }}
              />
            }
            title=""
          />
        ))}
      </View>

      {/* Submit Button */}
      <CustomButton
        title={loading ? 'Submitting' : `Submit Rating`}
        disabled={rating === 0}
        style={[
          styles.btnSubmit,
          {
            backgroundColor:
              rating === 0 ? colors.gray[500] : colors.secondary[500],
          },
        ]}
        textStyle={{ color: 'white', fontWeight: '600' }}
        onPress={() => onSubmit(rating)}
      />

      {onCancel && (
        <TouchableOpacity onPress={onCancel} className="mt-3">
          <Text className="text-center text-gray-500">Cancel</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  btnSubmit: {
    alignItems: 'center',
    marginTop: verticalScale(40),
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 8,
  },
});

export default RatingSheet;
