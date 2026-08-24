import { verticalScale, horizontalScale } from '@/utils/screenSize';
import { Platform, StyleSheet } from 'react-native';
import { colors, typography } from '@/design-system';

export const styles = StyleSheet.create({
  overlay: {
    flex: 1,
  },
  header: {
    backgroundColor: colors.secondary[500],
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    width: '100%',
    paddingHorizontal: horizontalScale(20),
    paddingBottom: verticalScale(6),
    paddingTop: Platform.OS === 'ios' ? 0 : verticalScale(30),
    height: Platform.OS === 'ios' ? verticalScale(190) : verticalScale(240),
  },
  headerBooking: {
    backgroundColor: colors.secondary[500],
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    width: '100%',
    paddingHorizontal: horizontalScale(20),
    paddingBottom: verticalScale(6),
    paddingTop: Platform.OS === 'ios' ? 0 : verticalScale(30),
    height: Platform.OS === 'ios' ? verticalScale(130) : verticalScale(170),
  },
  headerProfile: {
    backgroundColor: colors.secondary[500],
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    width: '100%',
    alignItems: 'center',
    paddingTop: Platform.OS === 'ios' ? 0 : verticalScale(30),
    height: Platform.OS === 'ios' ? verticalScale(340) : verticalScale(365),
  },
  headerProfileInnerView: {
    padding: 2,
    marginTop: Platform.OS === 'ios' ? 0 : verticalScale(15),
    flexDirection: 'row',
    alignItems: 'center',
    width: horizontalScale(385),
    justifyContent: 'space-between',
  },
  headerInnerView: {
    marginTop: Platform.OS === 'ios' ? 0 : verticalScale(20),
    flexDirection: 'row',
    alignItems: 'center',
    width: horizontalScale(385),
    justifyContent: 'space-between',
  },
  h3White100: {
    ...typography.h3,
    color: colors.white[100],
  },
  notificationBellBtn: {
    backgroundColor: colors.secondary[20],
    width: horizontalScale(48),
    height: verticalScale(49),
    alignItems: 'center',
    borderRadius: 50,
    justifyContent: 'center',
  },
  countUnreadView: {
    position: 'absolute',
    top: 1, // top-1 → 4px
    right: 7, // right-2 → 8px
    width: horizontalScale(20), // w-5 → 20px
    height: verticalScale(21), // h-5 → 20px
    borderRadius: 30, // rounded-full
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.secondary[500],
  },
  profileInfoView: {
    marginTop: verticalScale(14),
  },
  profileInfoContainer: {
    width: horizontalScale(360),
    backgroundColor: colors.secondary[15],
    height: verticalScale(227),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
  },
  profileInfoFlex: {
    width: horizontalScale(300),
    flexDirection: 'row',
  },
  profileDetailView: {
    marginLeft: horizontalScale(15),
    gap: verticalScale(5),
  },
  profileContact: {
    marginTop: verticalScale(20),
    gap: verticalScale(10),
  },
  iconTextFlex: {
    flexDirection: 'row',
    gap: horizontalScale(10),
    alignItems: 'center',
  },
  inputView: {
    height: verticalScale(45),
    flexDirection: 'row', // flex-row
    alignItems: 'center', // items-center
    marginTop: Platform.OS === 'ios' ? verticalScale(10) : verticalScale(14), // mt-3 → 12px
    borderRadius: 12, // rounded-xl → 12px
  },
  h6White100: {
    ...typography.h6,
    color: colors.white[100],
  },
  linkWhite100: {
    ...typography.link,
    color: colors.white[100],
  },
  menu: {
    borderRadius: 8,
    paddingVertical: 8,
    marginLeft: horizontalScale(-235),
  },
  stepCircle: {
    width: horizontalScale(33), // w-8
    height: verticalScale(33), // h-8
    borderRadius: 16, // rounded-full
    alignItems: 'center', // items-center
    justifyContent: 'center', // justify-center
  },
  stepActive: {
    backgroundColor: colors.secondary[500], // bg-green-500
  },
  stepInactive: {
    backgroundColor: '#e5e7eb', // bg-gray-200
  },
  linkWhite: {
    ...typography.link,
    color: colors.white[100],
  },
  stepText: {
    ...typography.link,
    color: colors.white[100],
  },
  stepTextActive: {
    color: '#ffffff', // text-white
  },
  stepTextInactive: {
    color: '#6b7280', // text-gray-500
  },
  historyCard: {
    backgroundColor: colors.secondary[500],
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    width: '100%',
    paddingLeft: horizontalScale(20),
    paddingTop: Platform.OS === 'ios' ? 0 : verticalScale(30),
    padding: verticalScale(6),
    height: Platform.OS === 'ios' ? verticalScale(160) : verticalScale(200),
  },
  historyInnerView: {
    padding: 2,
    marginTop: Platform.OS === 'ios' ? 0 : verticalScale(15),
    flexDirection: 'row',
    alignItems: 'center',
    width: horizontalScale(385),
    justifyContent: 'space-between',
  },
  h5White100: {
    ...typography.h5,
    color: colors.white[100],
  },
  h4Red500: {
    ...typography.h3,
    color: colors.black[900],
    bottom: verticalScale(10),
  },
  bodyXs: {
    ...typography.body,
    color: colors.black[900],
    width: horizontalScale(300),
    textAlign: 'center',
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
    backgroundColor: colors.red[500],
  },
  bottomSheetInnerView: {
    flexDirection: 'row',
    gap: horizontalScale(30),
    marginTop: verticalScale(30),
  },
  headerBookingStarted: {
    backgroundColor: colors.secondary[500],
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    width: '100%',
    paddingHorizontal: horizontalScale(20),
    paddingBottom: verticalScale(6),
    paddingTop: Platform.OS === 'ios' ? 0 : verticalScale(30),
    height: Platform.OS === 'ios' ? verticalScale(155) : verticalScale(175),
  },
  headerBlank: {
    backgroundColor: colors.secondary[500],
    height: Platform.OS === 'ios' ? verticalScale(110) : verticalScale(135),
  },
  h4White100: {
    ...typography.h4,
    color: colors.white[100],
  },
  h4Black900: {
    ...typography.h4,
    color: colors.white[100],
  },
});
