import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { User, Clock, LogOutIcon } from 'lucide-react-native';
import { fontScale, horizontalScale, verticalScale } from '../../utils/screenSize';
import { colors, typography } from '../../design-system';

interface Props {
  name: string | any;
  email: string | any;
  role: string | any;
  avatar: string | any;
  onProfilePress?: () => void;
  onHistoryPress?: () => void;
  onEarningsPress?: () => void;
}

const UserCard = ({
  name,
  email,
  role,
  avatar,
  onProfilePress,
  onHistoryPress,
  onEarningsPress,
}: Props) => {
  return (
    <View style={styles.container}>
      {/* Top section */}
      <View style={styles.topSection}>
        <Image source={{ uri: avatar }} style={styles.avatar} />
        <View style={styles.userInfo}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.email}>{email}</Text>
          <Text style={styles.role}>{role}</Text>
        </View>
      </View>

      {/* Divider */}
      <View style={styles.divider} />

      {/* Actions */}
      <TouchableOpacity style={styles.row} onPress={onProfilePress}>
        <User size={20} color="#000" style={styles.icon} />
        <Text style={styles.label}>Profile</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.row} onPress={onHistoryPress}>
        <Clock size={20} color="#000" style={styles.icon} />
        <Text style={styles.label}>History</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.row} onPress={onEarningsPress}>
        <LogOutIcon size={20} color="#000" style={styles.icon} />
        <Text style={styles.label}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: horizontalScale(260),
    borderRadius: 16,
    backgroundColor: '#fff',
    padding: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 8,
    elevation: 5,
  },
  topSection: {
    flexDirection: 'row',
    marginBottom: 0,
  },
  avatar: {
    width: horizontalScale(60),
    height: verticalScale(60),
    borderRadius: 32,
  },
  userInfo: {
    marginLeft: horizontalScale(10),
  },
  name: {
    ...typography.h5,
    color: colors.black[900]
  },
  email: {
    ...typography.bodyXs,
    width: horizontalScale(120),
    color: colors.black[900]
  },
  role: {
    ...typography.link,
    color: colors.black[900],
  },
  divider: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: verticalScale(10),
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: verticalScale(13),
  },
  icon: {
    marginRight: 10,
  },
  label: {
    fontSize: fontScale(16),
    color: colors.black[900],
  },
});

export default UserCard;
