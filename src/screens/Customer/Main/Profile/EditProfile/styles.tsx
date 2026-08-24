import { StyleSheet } from 'react-native';
import { colors, typography } from '@/design-system';
import { horizontalScale, verticalScale, fontScale } from '@/utils/screenSize';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white[50],
    alignItems: 'center',
  },
  header: {
    padding: 20,
    marginTop: 40,
    flexDirection: 'row',
    alignItems: 'center',
  },
  scrollContainer: {
    flexGrow: 1,
    alignItems: 'center',
    paddingBottom: verticalScale(10),
  },
  imageView: {
    width: horizontalScale(200),
    height: verticalScale(70),
    backgroundColor: colors.secondary[50],
  },
  tabsStyle: {
    flexDirection: 'row',
    width: horizontalScale(350),
    height: verticalScale(50),
    backgroundColor: colors.gray[100],
    alignItems: 'center',
    marginTop: verticalScale(30),
    borderRadius: 30,
    padding: 3,
  },
  textContainer: {
    backgroundColor: '#F3F3F5',
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
    paddingVertical: verticalScale(0),
    paddingHorizontal: horizontalScale(0),
    color: colors.black[900],
    height: 0,
  },
  textInput: {
    fontSize: fontScale(15),
    color: colors.black[900],
    height: verticalScale(90),
    width: horizontalScale(200),
  },
  phoneinputText: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: horizontalScale(18),
    fontSize: fontScale(14),
    backgroundColor: '#F3F3F5',
    borderRadius: 10,
    borderWidth: 0,
    color: colors.black[900],
    height: verticalScale(58),
    width: horizontalScale(355),
  },
  h6Black900: { ...typography.h6, color: colors.black[900] },
});
