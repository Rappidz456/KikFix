import { StyleSheet } from 'react-native';
import { colors, typography } from '../../design-system';
import { horizontalScale, verticalScale } from '@/utils/screenSize';

const progressColors = {
  dark: colors.secondary[20],
  light: colors.secondary[500],
  border: colors.secondary[500],
};

export const styles = StyleSheet.create({
  card: {
    marginBottom: verticalScale(17), // mb-4
    borderRadius: 12, // rounded-xl
    borderWidth: 0.5, // border
  },
  cardSelected: {
    borderColor: colors.secondary[500], // border-green-700
    backgroundColor: colors.secondary[5], // bg-green-50
  },
  cardDefault: {
    borderColor: colors.white[800], // border-gray-300
  },
  cardActive: {
    borderColor: '#047857', // active:border-green-700
    backgroundColor: '#ecfdf5', // active:bg-green-50
  },
  jobSizeFlex: {
    marginTop: verticalScale(10),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  durationHour: {
    right: horizontalScale(15),
    flexDirection: 'row',
    alignItems: 'center',
    gap: horizontalScale(4),
  },
  timeBlocksContainer: {
    flexDirection: 'row',
    height: verticalScale(55),
    borderRadius: 8,
    backgroundColor: progressColors.light,
    borderWidth: 1,
    borderColor: progressColors.border,
    overflow: 'hidden',
  },
  h5Black600: {
    ...typography.h5,
    color: colors.black[600],
  },
  bodyXsGray600: {
    ...typography.bodyXs,
    color: colors.gray[600],
  },
  h3Black900: {
    ...typography.h3,
    color: colors.black[900],
  },
  linkSecondary500: {
    ...typography.link,
    color: colors.secondary[500],
  },
});
