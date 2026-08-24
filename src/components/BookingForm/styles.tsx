import { StyleSheet, Platform } from 'react-native';
import { verticalScale, horizontalScale } from '../../utils/screenSize';
import { colors, typography } from '../../design-system';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    paddingBottom: verticalScale(42),
  },
  btn: {
    backgroundColor: colors.secondary[500],
  },
  btnDisabled: {
    backgroundColor: colors.secondary[100],
  },
  urgencyBadge: {
    paddingHorizontal: 12, // px-3
    paddingVertical: 4, // py-1
    borderRadius: 9999, // rounded-full
  },
  secondary5With500Border: {
    backgroundColor: colors.secondary[5],
    borderColor: colors.secondary[500],
  },
  h4Secondary500: {
    ...typography.h4,
    color: colors.secondary[500],
    width: horizontalScale(270)
  },
  bodySmallSecondary500: {
    ...typography.bodySmall,
    color: colors.secondary[500],
  },
  addressStyle: {
    ...typography.link,
    color: colors.secondary[500],
    marginLeft: horizontalScale(4),
    width: horizontalScale(340),
  },
  bodyXsSecondary500Left: {
    ...typography.bodyXs,
    color: colors.secondary[500],
    marginLeft: horizontalScale(5),
  },
  linkWhite100: {
    ...typography.link,
    color: colors.white[100],
  },
  linkBlack900: {
    ...typography.link,
    color: colors.black[900],
  },
  creditBtn: {
    backgroundColor: colors.secondary[500],
    width: horizontalScale(150),
    height: verticalScale(35),
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: horizontalScale(10),
  },
  bodySmallBlack900: {
    ...typography.bodySmall,
    color: colors.black[900],
  },
  bodyXsBlack600Top: {
    ...typography.bodyXs,
    color: colors.black[600],
    marginTop: 2,
  },
  bodyXsGray500: {
    ...typography.bodyXs,
    color: colors.gray[500],
  },
  bodyXsGray600: {
    ...typography.bodyXs,
    color: colors.gray[600],
  },
  h6White100: {
    ...typography.h6,
    color: colors.white[100],
  },
  contactMethodBtn: {
    width:
      Platform.OS === 'android' ? horizontalScale(97) : horizontalScale(113), // w-24 / w-28
    alignItems: 'center',
    padding: 8, // p-2
    borderRadius: 8, // rounded-lg
    borderWidth: 1,
  },
  termsCheckBox: {
    width: horizontalScale(24),
    height: verticalScale(24),
    borderRadius: 6,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: horizontalScale(9),
    marginTop: verticalScale(3),
  },
  cardContainer: {
    alignItems: 'center',
  },
  cardItem: {
    backgroundColor: colors.white[100],
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.white[600],
    justifyContent: 'center',
    width: horizontalScale(330),
    height: verticalScale(80),
    padding: verticalScale(16),
    marginBottom: verticalScale(13),
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardImage: {
    width: 40,
    height: 24,
    resizeMode: 'contain',
  },
  cardTextWrapper: {
    marginTop: verticalScale(25),
    marginLeft: 12,
  },
  cardName: {
    ...typography.bodySmall,
    color: colors.black[900],
  },
  cardNumber: {
    ...typography.bodyXs,
    color: colors.black[600],
  },
  cardActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: horizontalScale(20),
  },
  h5White100: {
    ...typography.h5,
    color: colors.white[100],
  },
});
