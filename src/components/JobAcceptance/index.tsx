import React from 'react';
import { View, Text, ViewStyle, TextStyle } from 'react-native';
import CustomButton from '../Button';

interface JobAcceptanceSheetProps {
  onNotSatisfied: () => void;
  onSatisfied: () => void;
  NotSatisfied: string;
  Satisfied: string;
  titleStyle: TextStyle;
  bottomSheetInnerView: ViewStyle;
  styleBtnCancel: ViewStyle;
  btnCancelText: TextStyle;
  styleBtnCancelYes: ViewStyle;
  btnYesText: TextStyle;
}

const JobAcceptanceSheet: React.FC<JobAcceptanceSheetProps> = ({
  onNotSatisfied,
  onSatisfied,
  NotSatisfied,
  Satisfied,
  titleStyle,
  bottomSheetInnerView,
  styleBtnCancel,
  btnCancelText,
  styleBtnCancelYes,
  btnYesText,
}) => {
  return (
    <View style={{ alignItems: 'center' }}>
      <View style={{ alignItems: 'center' }}>
        <Text style={titleStyle}>Are You Satisfied?</Text>
      </View>
      <View style={bottomSheetInnerView}>
        <CustomButton
          title={NotSatisfied}
          onPress={onNotSatisfied}
          style={styleBtnCancel}
          textStyle={btnCancelText}
        />
        <CustomButton
          onPress={onSatisfied}
          title={Satisfied}
          style={styleBtnCancelYes}
          textStyle={btnYesText}
        />
      </View>
    </View>
  );
};

export default JobAcceptanceSheet;
