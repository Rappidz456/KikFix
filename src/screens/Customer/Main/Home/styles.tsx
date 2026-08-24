import { Platform, StyleSheet } from 'react-native';
import { verticalScale, horizontalScale } from '@/utils/screenSize';
import { colors, typography } from '@/design-system';

export const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginTop: Platform.OS === 'ios' ? verticalScale(10) : verticalScale(10),
  },
  card: {
    width: horizontalScale(390),
    height: verticalScale(200),
    borderRadius: 12,
    backgroundColor: colors.secondary[20],
    borderColor: colors.secondary[10],
    borderWidth: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: horizontalScale(20),
    gap: verticalScale(10),
  },
  smallText: {
    ...typography.bodyXs,
    color: colors.secondary[500],
  },
  mainText: {
    ...typography.body,
    color: colors.secondary[500],
  },
  h4Black900: {
    ...typography.h4,
    color: colors.black[900],
  },
  h4Secondary500: {
    ...typography.h4,
    color: colors.secondary[500],
    bottom: verticalScale(10),
  },
  bottomSheetInnerView: {
    flexDirection: 'row',
    gap: horizontalScale(30),
    marginTop: verticalScale(30),
  },
  linkWhite100: {
    ...typography.link,
    color: colors.white[100],
  },
  btnCancel: {
    width: horizontalScale(170),
    height: verticalScale(45),
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '',
    borderColor: colors.secondary[500],
    borderWidth: 1,
  },
  btnCancelText: {
    ...typography.link,
    color: colors.secondary[500],
  },
  btnCancelYes: {
    width: horizontalScale(170),
    height: verticalScale(45),
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.secondary[500],
  },
  button: {
    width: horizontalScale(120),
    height: verticalScale(40),
    backgroundColor: colors.secondary[500],
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    marginTop: verticalScale(10),
  },
  buttonText: {
    ...typography.link,
    color: colors.white[100],
  },
  popularServicesPos: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: horizontalScale(8),
    marginTop: verticalScale(20),
    paddingHorizontal: horizontalScale(20),
  },
  h5Black900: {
    ...typography.h5,
    color: colors.black[900],
  },
  h5Black900Top: {
    ...typography.h5,
    color: colors.black[900],
    top: verticalScale(15),
  },
  popularServicesList: {
    marginLeft:
      Platform.OS === 'ios' ? horizontalScale(15) : horizontalScale(20),
    marginTop: verticalScale(10),
  },
  allServicesView: {
    paddingLeft: horizontalScale(23),
    marginTop: verticalScale(10),
    marginBottom: verticalScale(8),
  },
});
