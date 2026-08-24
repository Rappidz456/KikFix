import moment from 'moment';
import { colors } from '..//design-system';

export const getUrgencyColor = (level: string | null) => {
  switch (level) {
    case 'urgent':
      return colors.orange[500];
    case 'standard':
      return colors.secondary[500];
    default:
      return colors.red[500];
  }
};

export const getUrgencyDate = (urgencyId: string) => {
  const today = new Date();
  let newDate = today;

  // Example mapping: adjust as per your urgency logic
  switch (urgencyId) {
    case 'urgent':
      newDate.setDate(today.getDate()); // next day
      break;
    case 'standard':
      null;
      break;
  }

  return moment(newDate).format('DD-MM-YYYY');
};
