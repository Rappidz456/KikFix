import { StyleSheet } from 'react-native';
import { colors, typography } from '../../../../design-system';
import { verticalScale, horizontalScale } from '../../../../utils/screenSize';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white[100],
  },
  textEstimated: {
    ...typography.h4,
    bottom: verticalScale(65),
    color: colors.black[900],
  },
  textTimeRange: {
    ...typography.h2,
    color: colors.black[500],
    bottom: verticalScale(55),
  },
  textStatus: {
    ...typography.h3,
    color: colors.black[900],
    textAlign: 'center',
    width: horizontalScale(300),
  },
  textMessageState: {
    ...typography.bodySmall,
    color: colors.gray[600],
    textAlign: 'center',
    width: horizontalScale(300),
    bottom: verticalScale(30),
  },
  contentSection: {
    backgroundColor: colors.white[100],
    borderRadius: 8,
    width: horizontalScale(350),
    height: verticalScale(80),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    borderWidth: 1,
    borderColor: colors.gray[100],
    paddingHorizontal: horizontalScale(10),
  },
  footer: {
    width: horizontalScale(45),
    height: verticalScale(45),
    backgroundColor: colors.secondary[500],
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: horizontalScale(8),
  },
});
