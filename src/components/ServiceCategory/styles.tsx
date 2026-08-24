import { colors, typography } from "@/design-system";
import { Platform, StyleSheet } from "react-native";
import { verticalScale, horizontalScale } from "@/utils/screenSize";

export const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    padding: 12,
    marginBottom: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  cardDefault: {
    width: '100%',
  },
  cardHome: {
    width: horizontalScale(175),
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: verticalScale(140),
  },
  h5Black900: {
    ...typography.h5,
    color: colors.black[900],
  },
  h5Black900Home: {
    ...typography.h6,
    bottom: verticalScale(10),
    textAlign: 'center',
    color: colors.black[900],
  },
  h6Black900Home: {
    ...typography.bodyXs,
    color: colors.black[900],
    width: horizontalScale(120)
  },
  bodyXsGray600: {
    ...typography.bodyXs,
    color: colors.gray[600],
  },
  bodyXsGray600Home: {
    ...typography.bodyXs,
    color: colors.gray[600],
    textAlign: 'center',
    bottom: verticalScale(10),
  },
  cardSelected: {
    borderColor: colors.secondary[500],
    backgroundColor: colors.secondary[5],
  },
  cardUnselected: {
    borderColor: '#d1d5db',
  },
  imageContainer: {
    padding: 10,
    borderRadius: 8,
    backgroundColor: colors.blue[50],
    marginRight: 8,
  },
  imageContainerHome: {
    marginRight: 0,
    marginBottom: 8,
  },
  imageDefault: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
  },
  imageHome: {
    width: 48,
    height: 48,
    resizeMode: 'contain',
  },
  cardStyled: {
    width: Platform.OS === 'ios' ? horizontalScale(125) : horizontalScale(120),
    height: Platform.OS === 'ios' ? verticalScale(110) : verticalScale(105),
    backgroundColor: colors.secondary[20],
    borderColor: colors.secondary[15],
    borderWidth: 0.6,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
});