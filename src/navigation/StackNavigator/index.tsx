import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Splash from '@/screens/Splash';
import StackParamList from '@/types/stack';
import AuthScreen from '@/screens/Auth/SignIn';
import CustomerDashboard from '../../screens/Customer/Booking';
import OTP from '../../screens/Auth/OTP';
import Confirmed from '../../screens/Customer/Booking/SuccessBooking';
import ForgotPassword from '../../screens/Auth/ForgotPassword';
import ResetPassword from '../../screens/Auth/ForgotPassword/resetPassword';
import Notification from '../../screens/Customer/Main/Notification/notification';
import TrackService from '../../screens/Customer/Main/Track/track';
import Chat from '../../screens/Customer/Main/Chat/chat';
import BookingsCalendar from '../../screens/Customer/Calendar';
import PendingRequestsScreen from '../../screens/Customer/Main/Pending';
import CreditCardManager from '../../screens/Customer/Main/Profile/AddCard';
import EditProfile from '../../screens/Customer/Main/Profile/EditProfile';
import TabNavigator from '../TabNavigator';
import ManageAddress from '@/screens/Customer/Main/Profile/ManageAddress';
import ChangeLanguage from '@/screens/Customer/Main/Profile/ManageLanguage';
import AddEditAddress from '@/screens/Customer/Main/Profile/ManageAddress/AddAddress';

const Stack = createNativeStackNavigator<StackParamList>();

const StackNav = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Splash"
        component={Splash}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="Tab"
        component={TabNavigator}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="SignIn"
        component={AuthScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="Otp"
        component={OTP}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="forgotPassword"
        component={ForgotPassword}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="resetVerify"
        component={ResetPassword}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="Cust"
        component={CustomerDashboard}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="confirm"
        component={Confirmed}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="pending"
        component={PendingRequestsScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="notification"
        component={Notification}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="track"
        component={TrackService}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="chat"
        component={Chat}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="booking_calendar"
        component={BookingsCalendar}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="add_card"
        component={CreditCardManager}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="edit_profile"
        component={EditProfile}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="manage_address"
        component={ManageAddress}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="manage_languages"
        component={ChangeLanguage}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="addAddress"
        component={AddEditAddress}
        options={{
          headerShown: false,
        }}
      />
    </Stack.Navigator>
  );
};

export default StackNav;
