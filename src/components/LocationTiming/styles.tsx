import { StyleSheet } from 'react-native';
import {
  horizontalScale,
  verticalScale,
  fontScale,
} from '../../utils/screenSize';
import { colors, typography } from '@/design-system';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  addressContainer: {
    width: horizontalScale(370),
  },
  textStyle: {
    ...typography.link,
    color: colors.black[900],
  },
  changebtn: {
    width: horizontalScale(90),
    height: verticalScale(32),
    borderRadius: 8,
    backgroundColor: colors.secondary[500],
    alignItems: 'center',
    justifyContent: 'center',
  },
  textSmall: {
    ...typography.bodySmall,
    color: colors.black[600],
  },
  addNewBtn: {
    backgroundColor: colors.secondary[500],
    width: horizontalScale(90),
    flexDirection: 'row',
    gap: horizontalScale(6),
    height: verticalScale(40),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
  },
  savedAddressContainer: {
    width: horizontalScale(355),
    height: verticalScale(50),
    borderRadius: 10,
    backgroundColor: colors.gray[100],
    marginBottom: verticalScale(10),
  },
  inputText: {
    height: verticalScale(50),
    paddingLeft: horizontalScale(18),
    fontSize: fontScale(15),
    color: 'black',
    borderColor: '#D9D9D9',
    backgroundColor: '#F3F3F5',
    borderRadius: 10,
    width: horizontalScale(355),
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
  dropdownTimeStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    height: verticalScale(40),
    paddingLeft: horizontalScale(18),
    borderColor: '#D9D9D9',
    backgroundColor: '#F3F3F5',
    borderRadius: 10,
    width: horizontalScale(370),
  },
  clearIcon: {
    position: 'absolute',
    width: horizontalScale(20),
    height: verticalScale(20),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.black[100],
    borderRadius: 20,
    right: horizontalScale(25),
    top: verticalScale(16),
    zIndex: 10,
  },
  btn: {
    width: '100%', // w-full
    height: 48, // h-12 → 12 * 4px = 48px
    paddingHorizontal: 16, // px-4 → 4 * 4px
    paddingVertical: 8, // py-2 → 2 * 4px
    borderRadius: 8, // rounded-md
    backgroundColor: colors.secondary[500],
    flexDirection: 'row', // flex-row
    alignItems: 'center', // items-center
    justifyContent: 'center', // justify-center
  },
  btnChoose: {
    width: '90%', // w-full
    height: verticalScale(50), // h-12 → 12 * 4px = 48px
    borderRadius: 8, // rounded-md
    backgroundColor: colors.secondary[500],
    flexDirection: 'row', // flex-row
    alignItems: 'center', // items-center
    justifyContent: 'center', // justify-center
  },
  btnEnabled: {
    backgroundColor: colors.secondary[500],
  },
  btnDisabled: {
    backgroundColor: colors.gray[100],
  },
  calendarBtn: {
    marginTop: verticalScale(8),
    width: horizontalScale(370),
    height: verticalScale(45),
    backgroundColor: colors.gray[100],
    borderRadius: 15,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: horizontalScale(19),
  },
  secondary5005: {
    backgroundColor: colors.secondary[5],
    borderColor: colors.secondary[500],
  },
  h5Secondary500: {
    ...typography.h5,
    color: colors.secondary[500],
    width: horizontalScale(250),
  },
  bodySmall500: {
    ...typography.bodySmall,
    color: colors.secondary[500],
  },
  bodySmallTextCenter: {
    ...typography.h6,
    textAlign: 'center',
    color: colors.black[900],
  },
  linkBlack600: {
    ...typography.link,
    color: colors.black[900],
  },
  h6Black900: {
    ...typography.h6,
    color: colors.black[900],
  },
  bodyXsTextCenter: {
    ...typography.bodyXs,
    textAlign: 'center',
    color: colors.black[900],
  },
  loaderPos: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    left: horizontalScale(25),
    top: verticalScale(16),
    zIndex: 10,
  },
  addressView: {
    marginTop: verticalScale(5),
    zIndex: 1,
    flex: 1,
  },
  bodySmallBlack600: {
    ...typography.bodySmall,
    color: colors.black[600],
  },
  bodyXsBlack900: {
    ...typography.bodyXs,
    color: colors.black[900],
  },
});
