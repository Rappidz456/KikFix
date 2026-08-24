type StackParamList = {
  Splash: undefined;
  Boarding: undefined;
  SignIn: undefined;
  Otp: undefined;
  forgotPassword: undefined;
  resetVerify: undefined;
  Cust?: {
    step: number;
    step_data?: number;
  };
  confirm: undefined;
  main: undefined;
  history: undefined;
  notification: undefined;
  track: undefined;
  chat: undefined;
  booking_calendar: undefined;
  pending: undefined;
  add_card: undefined;
  profile?: {
    screen?: string;
  };
  edit_profile: undefined;
  Tab?: {
    screen?: string;
  };
  home: undefined;
  bookings: undefined;
  manage_address?: undefined;
  manage_languages: undefined;
  addAddress?: {
    step?: number;
    editingAddress?: any;
  };
};

export default StackParamList;
