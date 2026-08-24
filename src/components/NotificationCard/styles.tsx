import { StyleSheet } from "react-native";
import { colors, typography } from "@/design-system";
import { verticalScale, horizontalScale } from "@/utils/screenSize";

export const styles = StyleSheet.create({
  notificationCard: {
    padding: verticalScale(17), // p-4
    marginBottom: verticalScale(18), // mb-4
    borderRadius: 8, // rounded-lg
  },
  unreadCard: {
    backgroundColor: colors.secondary[5], // bg-green-50
    borderWidth: 1, // border
    borderColor: colors.secondary[500], // border-green-200
  },
  readCard: {
    backgroundColor: '#ffffff', // bg-white-500 (interpreted as white)
  },
  h6Black900: {
    ...typography.h6,
    color: colors.black[900],
  },
  bodyXsGray600WithWidth: {
    ...typography.bodyXs,
    color: colors.gray[600],
    width: horizontalScale(210),
  },
  linkBlack900: {
    ...typography.link,
    color: colors.black[900],
  },
});