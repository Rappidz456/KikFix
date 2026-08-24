import { StyleSheet } from 'react-native';
import { colors, typography } from '@/design-system';
import { verticalScale, horizontalScale, fontScale } from '@/utils/screenSize';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: horizontalScale(20),
    backgroundColor: colors.white[100],
  },
  scrollContainer: {
    marginTop: verticalScale(50),
    paddingBottom: verticalScale(30),
  },
  headerWrapper: {
    marginTop: verticalScale(10),
    marginBottom: verticalScale(20),
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  clearIcon: {
    position: 'absolute',
    width: horizontalScale(20),
    height: verticalScale(20),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.black[100],
    borderRadius: 20,
    right: horizontalScale(10),
    top: verticalScale(43),
    zIndex: 10,
  },
  textStyle: {
    ...typography.link,
    color: colors.black[900],
  },
  loaderPos: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    left: horizontalScale(15),
    top: verticalScale(43),
    zIndex: 10,
  },
  cardItem: {
    width: horizontalScale(357),
    height: verticalScale(200),
    backgroundColor: colors.white[100],
    borderColor: colors.gray[100],
    borderWidth: 1,
    borderRadius: 12,
  },

  cardHeaderRow: {
    marginBottom: verticalScale(0),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  iconCircle: {
    width: verticalScale(60),
    height: verticalScale(60),
    borderRadius: 50,
    backgroundColor: colors.secondary[50],
    alignItems: 'center',
    justifyContent: 'center',
  },

  cardTypeText: {
    ...typography.h6,
    color: colors.secondary[600],
  },
  addressContainers: {
    width: '80%',
    height: verticalScale(150),
    top: verticalScale(18),
    alignItems: 'flex-start',
    justifyContent: 'center',
    left: horizontalScale(10),
  },
  cardBody: {
    gap: verticalScale(2),
    marginTop: verticalScale(10),
  },
  addressView: {
    alignItems: 'center',
    marginTop: verticalScale(20),
  },
  cardAddressLine: {
    color: colors.black[900],
    ...typography.bodySmall,
    width: horizontalScale(300),
    textAlign: 'justify',
  },

  cardSubAddress: {
    color: colors.gray[600],
    ...typography.bodySmall,
  },

  cardPostal: {
    color: colors.gray[600],
    ...typography.bodySmall,
  },

  cardLandmark: {
    color: colors.gray[600],
    ...typography.bodySmall,
  },
  backBtn: {
    width: horizontalScale(38),
    height: verticalScale(38),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 30,
    backgroundColor: colors.gray[100],
  },
  dropdownTimeStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    height: verticalScale(48),
    paddingLeft: horizontalScale(18),
    borderColor: '#D9D9D9',
    backgroundColor: '#F3F3F5',
    borderRadius: 10,
    width: horizontalScale(357),
  },
  headerTitle: {
    flex: 1,
    ...typography.h5,
    color: colors.black[900],
    left: horizontalScale(20),
  },
  addBtn: {
    backgroundColor: colors.secondary[500],
    paddingVertical: verticalScale(5),
    gap: horizontalScale(10),
    paddingHorizontal: horizontalScale(25),
    borderRadius: 6,
    flexDirection: 'row',
    alignItems: 'center',
  },
  addBtnText: {
    color: colors.white[100],
    ...typography.link,
  },
  // Form Styles
  formCard: {
    backgroundColor: colors.gray[50],
    padding: verticalScale(20),
    borderRadius: 12,
    marginBottom: verticalScale(20),
  },
  label: {
    color: colors.black[900],
    ...typography.h6,
    marginBottom: verticalScale(5),
    marginTop: verticalScale(5),
  },
  input: {
    borderWidth: 1,
    borderColor: colors.gray[500],
    borderRadius: 8,
    paddingVertical: verticalScale(10),
    paddingHorizontal: horizontalScale(12),
    fontSize: fontScale(14),
    color: colors.black[900],
  },
  saveBtn: {
    backgroundColor: colors.secondary[500],
    width: horizontalScale(357),
    height: verticalScale(48),
    marginTop: verticalScale(20),
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
   disabledSavebTN: {
    backgroundColor: colors.gray[500],
    width: horizontalScale(357),
    height: verticalScale(48),
    marginTop: verticalScale(20),
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  saveBtnText: {
    color: colors.white[100],
    ...typography.h6,
  },
  cancelBtn: {
    width: horizontalScale(357),
    height: verticalScale(25),
    marginTop: verticalScale(20),
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelText: {
    color: colors.gray[500],
    ...typography.h6,
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardInfo: {
    flex: 1,
  },
  cardName: {
    ...typography.h6,
    color: colors.black[900],
  },
  cardNumber: {
    color: colors.black[900],
    ...typography.link,
    marginTop: verticalScale(2),
  },
  cardActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: horizontalScale(30),
    right: horizontalScale(20),
  },

  // Empty State
  noCardsContainer: {
    alignItems: 'center',
    marginTop: verticalScale(20),
    gap: verticalScale(15),
  },
  noCardsText: {
    fontSize: fontScale(16),
    color: colors.gray[600],
    marginBottom: verticalScale(15),
  },
  addNewBtn: {
    flexDirection: 'row',
    gap: horizontalScale(6),
    backgroundColor: colors.secondary[500],
    paddingVertical: verticalScale(12),
    paddingHorizontal: horizontalScale(50),
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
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
  linkWhite100: {
    ...typography.link,
    color: colors.white[100],
  },
  linkBlack900: {
    ...typography.link,
    color: colors.black[900],
  },
  errorText: {
    ...typography.bodyXs,
    color: colors.red[500],
  },
  h6Black900: {
    ...typography.h6,
    color: colors.black[900],
  },
  wrapper: {
    width: '100%',
    zIndex: 1000,
  },
  addressContainer: {
    width: horizontalScale(356),
  },
  inputText: {
    height: verticalScale(50),
    paddingLeft: horizontalScale(10),
    fontSize: fontScale(15),
    color: 'black',
    borderColor: '#D9D9D9',
    backgroundColor: '#F3F3F5',
    borderRadius: 10,
    width: horizontalScale(355),
  },
  rowStyle: {
    backgroundColor: '#FFF',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  descriptionStyle: {
    color: '#000',
    fontSize: fontScale(14),
    width: '100%',
  },
  listView: {
    position: 'absolute',
    top: verticalScale(50),
    width: '100%',
    backgroundColor: 'white',
    zIndex: 1001,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
});
