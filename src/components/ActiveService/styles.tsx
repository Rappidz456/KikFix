import { horizontalScale, verticalScale } from '@/utils/screenSize';
import { colors, typography } from '@/design-system';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  linkBlack900: {
    ...typography.link,
    color: colors.black[900],
  },
  secondary20: {
    backgroundColor: colors.secondary[20],
  },
  gray100Background: {
    backgroundColor: colors.gray[100],
  },
  gray100Text: {
    ...typography.h6,
    color: colors.gray[500],
  },
  linkGray500: {
    ...typography.link,
    color: colors.gray[500],
  },
  linkSecondary500: {
    ...typography.link,
    color: colors.secondary[500],
  },
  bodyXsBlack900: {
    ...typography.bodyXs,
    color: colors.black[900],
  },
  secondary500: {
    backgroundColor: colors.secondary[500],
  },
  buyMoreTimeBtn: {
    alignItems: 'center',
    height: verticalScale(40),
    flexDirection: 'row',
    gap: verticalScale(12),
    justifyContent: 'center',
    borderRadius: 8,
    backgroundColor: colors.white[100],
    borderWidth: 1,
    borderColor: colors.secondary[500],
    marginTop: verticalScale(10),
    marginBottom: verticalScale(12),
  },
  h6White100: {
    ...typography.h6,
    color: colors.white[100],
  },
  timeText: {
    color: colors.gray[500],
  },
  equipment_chargesBlack: {
    color: colors.black[900],
  },
  h6Secondary500: {
    ...typography.h6,
    color: colors.secondary[500],
  },
  h6Black900: {
    ...typography.h6,
    color: colors.black[900],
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
  linkWhite100: {
    ...typography.link,
    color: colors.white[100],
  },
  activeCard: {
    marginTop: verticalScale(10),
    width: horizontalScale(395),
    height: verticalScale(100),
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.gray[50],
  },
  activeInsideView: {
    width: horizontalScale(370),
    height: verticalScale(45),
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  activeFixer: {
    width: horizontalScale(120),
    height: verticalScale(45),
    flexDirection: 'row',
    alignItems: 'center',
  },
  bodyXsBlack600: {
    ...typography.bodyXs,
    color: colors.black[600],
  },
});
