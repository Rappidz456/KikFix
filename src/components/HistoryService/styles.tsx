import { StyleSheet } from "react-native";
import { colors, typography } from "../../design-system";
import { verticalScale, horizontalScale } from "../../utils/screenSize";

export const styles = StyleSheet.create({
  textStyle: {
    ...typography.bodyXs,
    color: colors.black[900],
  },
  recentHistoryCard: {
    marginTop: verticalScale(10),
    width: horizontalScale(395),
    height: verticalScale(80),
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: verticalScale(10),
  },
  recentHistoryInnerView: {
    flexDirection: 'row',
    alignItems: 'center',
    width: horizontalScale(360),
    justifyContent: 'space-between',
  },
  bodySmallBlack900: {
    ...typography.bodySmall,
    color: colors.black[900],
  },
  bodyXsBlack900: {
    ...typography.bodyXs,
    color: colors.black[900],
  },
  bodyXsGray600: {
    ...typography.bodyXs,
    color: colors.gray[600],
  },
});