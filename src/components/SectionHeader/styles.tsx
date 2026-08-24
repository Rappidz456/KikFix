import { StyleSheet } from "react-native";
import { horizontalScale } from "@/utils/screenSize";
import { typography, colors } from "@/design-system";

export const styles = StyleSheet.create({
  section: {
    alignItems: 'center',
  },
  sectionStyle: {
    width: horizontalScale(385),
    flexDirection: 'row', // make this the row
    justifyContent: 'space-between', // space-between works here
    alignItems: 'center',
  },
  h5Black900: {
    ...typography.h5,
    color: colors.black[900],
  },
  bodySmallSecondary500: {
    ...typography.bodySmall,
    color: colors.secondary[500],
  },
});