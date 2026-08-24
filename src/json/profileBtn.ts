// src/json/profileButtonsData.ts
import {
  User,
  MapPin,
  CreditCard,
  HelpCircle,
  LogOut,
  Languages,
  LanguagesIcon,
} from 'lucide-react-native';

const profileButtonsDat = [
  {
    id: 1,
    title: 'Edit Profile',
    description: 'Update your personal information',
    icon: User,
    color: '#16a34a',
    screen: 'edit_profile',
  },
  {
    id: 2,
    title: 'Manage Addresses',
    description: 'Add or edit saved addresses',
    icon: MapPin,
    color: '#16a34a',
    screen: 'manage_address',
  },
  {
    id: 3,
    title: 'Payment Methods',
    description: 'Manage your payment options',
    icon: CreditCard,
    color: '#16a34a',
    screen: 'add_card',
  },
  {
    id: 4,
    title: 'Manage Languages',
    description: 'Select your preferred language',
    icon: LanguagesIcon,
    color: '#16a34a',
    screen: 'manage_languages',
  },
  {
    id: 5,
    title: 'Support',
    description: 'Get help or contact support',
    icon: HelpCircle,
    color: '#16a34a',
    screen: 'support',
  },

  {
    id: 6,
    title: 'Logout',
    description: 'Sign out from your account',
    icon: LogOut,
    color: '#dc2626',
    screen: 'logout',
  },
];

export default profileButtonsDat;
