// src/screens/Customer/styles.ts
import { StatusBar, StyleSheet } from 'react-native';
import { colors, typography } from '@/design-system';
import { verticalScale, horizontalScale } from '@/utils/screenSize';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.gray[50],
  },
  container: {
    flex: 1,
    paddingTop: StatusBar.currentHeight || 0,
  },
  scrollContainer: {
    paddingHorizontal: 16,
    paddingBottom: 30,
  },
  backBtn: {
    width: horizontalScale(40),
    height: verticalScale(40),
    borderRadius: 30,
    backgroundColor: colors.gray[100],
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerWrapper: {
    alignItems: 'center',
  },
  headerRow: {
    gap: horizontalScale(20),
    width: horizontalScale(380),
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: verticalScale(20),
    marginTop: verticalScale(20),
  },
  headerTitle: {
    ...typography.h5,
    color: colors.black[900],
  },
  addBtn: {
    backgroundColor: colors.secondary[500],
    width: horizontalScale(100),
    height: verticalScale(35),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    flexDirection: 'row',
    gap: horizontalScale(9),
  },
  addBtnText: {
    ...typography.link,
    color: colors.white[100],
  },
  formCard: {
    backgroundColor: colors.white[100],
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.gray[100],
    marginBottom: verticalScale(20),
  },
  saveBtn: {
    backgroundColor: colors.secondary[500],
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
    marginTop: verticalScale(20),
  },
  saveBtnText: {
    ...typography.link,
    color: colors.white[100],
  },
  cancelBtn: {
    marginTop: verticalScale(12),
    alignItems: 'center',
  },
  cancelText: {
    ...typography.bodySmall,
    color: colors.gray[600],
  },
  noCardsContainer: {
    alignItems: 'center',
    marginTop: verticalScale(20),
  },
  noCardsText: {
    ...typography.bodySmall,
    color: colors.gray[600],
    marginBottom: 10,
  },
  addNewBtn: {
    backgroundColor: colors.secondary[500],
    width: horizontalScale(300),
    height: verticalScale(45),
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: horizontalScale(9),
    borderRadius: 8,
    marginTop: verticalScale(20),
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
    width: horizontalScale(365),
    height: verticalScale(120),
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
    marginTop: verticalScale(0),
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
  h4Red500: {
    ...typography.h4,
    color: colors.red[500],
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
  }
});
