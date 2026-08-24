import { verticalScale, horizontalScale } from '../../utils/screenSize';
import { StyleSheet } from 'react-native';
import { colors, typography } from '../../design-system';

export const styles = StyleSheet.create({
  cardContainer: {
    alignSelf: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 10,
    marginBottom: 20,
    minHeight: 100,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    width: horizontalScale(360),
    padding: 10,
    borderWidth: 0.2,
    borderColor: colors.gray[500],
    borderLeftWidth: 4,
    borderLeftColor: colors.secondary[500],
  },
  contentContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flex: 1,
  },
  locationIcon: {
    top: verticalScale(6),
  },
  iconContainer: {
    marginTop: verticalScale(0.5),
    marginRight: 8,
  },
  leftSection: {
    flexDirection: 'row',
    flex: 1,
    marginRight: 8,
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  firstRow: {
    flexDirection: 'row',
    gap: horizontalScale(15),
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  statusBadge: {
    width: horizontalScale(125),
    flexDirection: 'row',
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.secondary[10],
  },
  timerBadge: {
    flexDirection: 'row',
    width: 60,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: '#edeff2',
  },
  categoryText: {
    color: '#333',
    flexShrink: 1,
  },
  statusText: {
    color: colors.primary[500],
  },
  expiredText: {
    color: colors.black[900],
  },
  secondRow: {
    marginTop: verticalScale(10),
    gap: verticalScale(2),
  },
  addressRow: {
    flexDirection: 'row',
    gap: verticalScale(5),
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: verticalScale(5),
  },
  addressText: {
    color: '#666',
    flex: 1,
  },
  timeText: {
    color: colors.gray[500],
  },
  equipment_chargesBlack: {
    color: colors.black[900],
  },
  rightSection: {
    marginTop: verticalScale(0),
  },
  priceRow: {
    marginTop: verticalScale(10),
  },
  priceText: {
    color: colors.secondary[500],
    flexShrink: 1,
  },
  counterOfferText: {
    ...typography.link,
    textDecorationLine: 'underline',
    textDecorationColor: colors.secondary[500],
    color: colors.secondary[500],
  },
  buttonContainer: {
    flexDirection: 'column',
    gap: verticalScale(10),
    marginTop: verticalScale(10),
  },
  button: {
    alignItems: 'center',
    height: 38,
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'center',
    borderRadius: 4,
    backgroundColor: colors.white[100],
    borderWidth: 1,
    borderColor: '#22c55f',
  },
  cancelButton: {
    backgroundColor: colors.white[100],
    borderColor: '#ffa2a3',
    alignItems: 'center',
    height: 38,
    justifyContent: 'center',
    borderRadius: 4,
  },
  cancelButtonText: {
    color: '#ee4d55',
  },
  buttonText: {
    color: colors.secondary[500],
  },
  timerContainer: {
    alignItems: 'center',
  },
  timerText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#16a34a', // green by default
  },

  timerWarning: {
    color: '#dc2626',
    ...typography.h4, // red when close to expiring
  },

  timerNormal: {
    color: colors.yellow[600], // green
    ...typography.h6,
  },

  expiredTimerText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#9ca3af', // gray for expired
  },
});
