import { StyleSheet, Platform } from 'react-native';
import { verticalScale, horizontalScale } from '@/utils/screenSize';
import { typography, colors } from '@/design-system';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white[100],
  },
  h4Black: {
    ...typography.h4,
    color: colors.black[900],
  },
  reviewsContainer: {
    backgroundColor: colors.secondary[20],
    borderColor: colors.secondary[10],
    height: verticalScale(80),
  },
  loaderview: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 999,
  },
  secondary10: {
    backgroundColor: colors.secondary[10],
  },
  secondary50: {
    backgroundColor: colors.secondary[50],
  },
  secondary500: {
    backgroundColor: colors.secondary[500],
  },
  h6Secondary: {
    ...typography.h6,
    color: colors.primary[500],
  },
  h6Black: {
    ...typography.h6,
    color: colors.black[900],
  },
  xsBlack: {
    ...typography.bodyXs,
    color: colors.black[900],
  },
  xsWhite: {
    ...typography.bodyXs,
    color: colors.white[200],
  },
  xsSecondary: {
    ...typography.bodyXs,
    color: colors.primary[500],
    width: horizontalScale(200),
  },
  reviewBtn: {
    backgroundColor: colors.secondary[500],
    height: verticalScale(38),
    width: horizontalScale(110),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
  },
  h6White: {
    ...typography.h6,
    color: colors.white[100],
  },
  reviewsPendingView: {
    top: Platform.OS === 'android' ? verticalScale(0) : verticalScale(1),
  },
  reviewPending: {
    backgroundColor: colors.secondary[10],
    borderColor: colors.secondary[100],
    width: horizontalScale(120),
    height: verticalScale(30),
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  grayBack: {
    backgroundColor: colors.gray[50],
  },
  linkCustom: {
    paddingHorizontal: horizontalScale(12), // px-3 → 12px (or use plain number)
    borderRadius: 8, // rounded-lg ≈ 8px
    ...typography.link,
    color: colors.primary[500],
  },
  red500: {
    backgroundColor: colors.red[500],
  },
  linkSecondary: {
    ...typography.bodyXs,
    color: colors.primary[500],
  },
  h6Secondary500: {
    ...typography.h6,
    color: colors.secondary[500],
  },
  h6SecondaryBackground500: {
    backgroundColor: colors.secondary[20],
  },
  tabBtn: {
    flex: 1,
    height: '100%',
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnAccept: {
    width: horizontalScale(200),
    height: verticalScale(40),
    backgroundColor: colors.secondary[500],
    alignItems: 'center',
    justifyContent: 'center',
  }
});
