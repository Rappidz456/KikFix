
// data/statsData.js
import { colors } from '../design-system';
import { Calendar, DollarSign, Star, User } from 'lucide-react-native';

const stats_data = (services: any) => [
  {
    id: '1',
    title: 'Total Services',
    value: services.total_services,
    subtext: ``,
    icon: Calendar,
    color: 'text-gray-400',
  },
  {
    id: '2',
    title: 'Total Spent',
    value: services.total_price_spent,
    subtext: 'This year',
    icon: DollarSign,
    color: 'text-gray-400',
  },
  {
    id: '3',
    title: 'Avg Rating',
    value: services.average_rating,
    subtext: 'Great reviews!',
    icon: Star,
    color: 'text-yellow-400',
  },
  {
    id: '4',
    title: 'Member Since',
    value: services.member_since,
    subtext: 'Valued customer',
    icon: User,
    color: 'text-gray-400',
  },
];

const statsData = (services: any) => [
    {
      id: '1',
      value: services.data,
      label: 'Services',
      iconColor: '#16a34a',
      textColor: colors.black[900],
    },
    {
      id: '2',
      value: services.rating,
      label: 'Avg Rating',
      iconColor: '#f59e0b',
      textColor: colors.black[900],
    },
  ];

export {
  statsData, 
  stats_data
}