import { Platform, StyleSheet } from 'react-native';
import { verticalScale, horizontalScale } from '@/utils/screenSize';
import { typography, colors } from '@/design-system';

export const styles = StyleSheet.create({
  containerWrap: {
    flex: 1,
    backgroundColor: colors.white[100],
  },
  notificationBtn: {
    borderWidth: 1, // border
    borderColor: '#E5E7EB', // border-gray-200
    borderRadius: 6, // rounded-md ≈ 6px
    paddingHorizontal: 12, // px-3 = 12px
    paddingVertical: 6, // py-2 = 8px
    flexDirection: 'row', // flex-row
    alignItems: 'center', // items-center
    position: 'relative', // relative
    gap: horizontalScale(15), // gap-4 = 16px (RN 0.71+ supports gap)
    backgroundColor: colors.white[100],
  },
  scrollContainerBottom: {
    paddingBottom: Platform.OS === 'android' ? verticalScale(40) : 0,
  },
  bodyXsBlack: {
    ...typography.bodyXs,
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
  bodyXsWhite: {
    ...typography.link,
    color: colors.white[100],
  },
  h6: {
    ...typography.h6,
    color: colors.black[900],
  },
  postionRelative: {
    position: 'relative',
  },
  pendingViewContainer: {
    width: horizontalScale(400),
    height: verticalScale(95),
    borderWidth: 1,
    borderColor: colors.secondary[10],
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    backgroundColor: colors.secondary[20],
  },
  pendingFlex: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: horizontalScale(6),
  },
  pendingLink: {
    ...typography.link,
    color: colors.primary[500],
  },
  pendingBtn: {
    alignItems: 'center',
    height: verticalScale(45),
    width: horizontalScale(350),
    justifyContent: 'center',
    borderRadius: 4,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: colors.secondary[10],
  },
  modalInner: {
    marginTop: verticalScale(10),
  },
  buttonView: {
    marginTop: 8,
    flexDirection: 'row',
    gap: horizontalScale(10),
    justifyContent: 'flex-end',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 32,
  },
  emptyStateTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
    marginTop: 12,
    marginBottom: 4,
  },
  emptyStateDescription: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
    paddingHorizontal: 24,
  },
  leftSection: {
    flexDirection: 'row',
    flex: 1,
    marginRight: 8,
  },
  tabContent: {
    alignItems: 'center',
    minHeight: 200,
    marginTop: verticalScale(12),
  },
  iconContainer: {
    padding: 4,
    marginTop: 2,
    marginRight: 8,
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  firstRow: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
  },
  categoryText: {
    color: '#333',
  },
  statusText: {
    color: '#ba6645',
  },
  expiredText: {
    color: colors.black[900],
  },
  secondRow: {
    marginTop: verticalScale(10),
  },
  addressText: {
    color: '#666',
    width: horizontalScale(300),
  },
  paymentText: {
    color: '#27ae60',
  },
  timeText: {
    color: '#666',
  },
  rightSection: {
    marginTop: 15,
    justifyContent: 'space-between',
  },
  priceText: {
    color: '#2c3e50',
  },
  buttonContainer: {
    flexDirection: 'column',
    gap: 10,
    marginTop: 8,
  },
  cancelButton: {
    backgroundColor: 'white',
    borderColor: '#ffa2a3',
    alignItems: 'center',
    height: 38,
    justifyContent: 'center',
    borderRadius: 4,
  },

  cancelButtonText: {
    color: '#ee4d55',
  },
  container: {
    flex: 1,
  },
  button: {
    alignItems: 'center',
    height: 38,
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'center',
    borderRadius: 4,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#22c55f',
  },
  declineButton: {
    backgroundColor: '#ef4444',
  },
  buttonText: {
    color: colors.secondary[500],
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  gridItem: {
    width: '48%',
    marginBottom: 16,
  },
  leftItem: {
    marginRight: '2%',
  },
  rightItem: {
    marginLeft: '2%',
  },
  viewHistory: {
    alignItems: 'center',
    height: verticalScale(45),
    width: horizontalScale(365),
    justifyContent: 'center',
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#22c55f',
  },
  viewPending: {
    marginBottom: verticalScale(20),
    alignItems: 'center',
    height: verticalScale(45),
    width: horizontalScale(365),
    justifyContent: 'center',
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#22c55f',
  },
  linkSecondary500: {
    ...typography.link,
    color: colors.secondary[500],
  },
  bodySmallBlack: {
    ...typography.bodySmall,
    color: colors.black[900],
    top: verticalScale(8),
  },
  bodyXSWhite: {
    ...typography.bodyXs,
    color: colors.white[100],
  },
  secondary500: {
    backgroundColor: colors.secondary[500],
  },
  h6White100: {
    ...typography.h6,
    color: colors.white[500],
  },
  count_unread_position: {
    position: 'absolute',
    top: -2,
    borderRadius: 30,
    width: horizontalScale(20),
    height: verticalScale(20),
    alignItems: 'center',
    justifyContent: 'center',
    right: -2,
    backgroundColor: colors.secondary[500],
  },
  itemCenter: {
    alignItems: 'center',
  },
  h5Black900: {
    ...typography.h5,
    color: colors.black[900],
  },
  statsGrid: {
    width: '46%',
  },
  listFooter: {
    alignItems: 'center',
    bottom: verticalScale(10),
    marginTop: verticalScale(20),
  },
  h4Secondary500: {
    ...typography.h4,
    color: colors.secondary[500],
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
    backgroundColor: colors.secondary[500],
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
    height: Platform.OS === 'ios' ? verticalScale(170) : verticalScale(200),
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
    color: colors.black[900],
  },
  linkWhite100: {
    ...typography.link,
    color: colors.white[100],
  },
});
