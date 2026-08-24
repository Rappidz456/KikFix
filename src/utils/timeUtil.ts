// utils/calculateEndTime.ts
import moment from 'moment';

/**
 * Calculates ending time by adding the last number of duration to fromTime
 * @param fromTime - string in "HH:mm" format
 * @param duration - string like "1-2"
 * @returns string - calculated end time in "HH:mm" format
 */
export const getCalculatedToTime = (
  fromTime: string,
  duration: string,
): string => {
  if (!fromTime || !duration) return fromTime;

  const parts = duration.split('-');
  const endHours = parseInt(parts[parts.length - 1], 10);

  if (isNaN(endHours)) return fromTime;

  return moment(fromTime, 'HH:mm').add(endHours, 'hours').format('HH:mm');
};

export const time_duration = (fromTime: string, toTime: string) => {
  const [fromHour, fromMinute] = fromTime.split(':').map(Number);
  const [toHour, toMinute] = toTime.split(':').map(Number);
  const start = fromHour + fromMinute / 60;
  const end = toHour + toMinute / 60;
  const durationInHours = end - start; // 2
  return durationInHours;
};
