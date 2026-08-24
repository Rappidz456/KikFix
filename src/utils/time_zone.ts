// utils/timeUtils.ts

import MessagesProps from '../types/time';

/**
 * Predefined greeting messages based on time of day.
 */
const time_messages: MessagesProps = {
  morning: 'Good Morning',
  afternoon: 'Good Afternoon',
  evening: 'Good Evening',
};

/**
 * Returns a greeting message ("Good Morning", etc.) based on the user's local timezone.
 *
 * Automatically detects the user's timezone and calculates the current local hour.
 * Falls back to "Good Morning" on errors.
 *
 * @returns A localized greeting message.
 */
const getTimezoneMessage = (): string => {
  try {
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const now = new Date();

    const hourStr = new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      hour12: false,
      timeZone,
    }).format(now);

    const hour = Number(hourStr);
    let message: string;

    if (hour >= 5 && hour < 12) message = time_messages.morning;
    else if (hour >= 12 && hour < 18) message = time_messages.afternoon;
    else message = time_messages.evening;
    return message;
  } catch (error) {
    console.error('Error detecting timezone:', error);
    return time_messages.morning;
  }
};

/**
 * Detects the device's current timezone (IANA format, e.g., "Asia/Karachi").
 * Returns "UTC" if detection fails.
 *
 * @returns The timezone string.
 */
const timeZone = (): string => {
  try {
    const time_zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return time_zone;
  } catch (error) {
    console.error('Timezone detection error:', error);
    return 'UTC';
  }
};

/**
 * Parses a backend-provided datetime string (assumed in UTC) into a timestamp.
 *
 * Example input: `"2025-10-20 15:30"`
 * Output: `timestamp (number)` in milliseconds.
 *
 * @param timeStr - UTC datetime string in "YYYY-MM-DD HH:mm" format.
 * @returns A numeric timestamp in milliseconds.
 */
const parseBackendTimeAsUTC = (timeStr: string): number => {
  try {
    const [datePart, timePart] = timeStr.split(' ');
    const [year, month, day] = datePart.split('-').map(Number);
    const [hour, minute] = timePart.split(':').map(Number);

    const isoString = `${year}-${String(month).padStart(2, '0')}-${String(
      day,
    ).padStart(2, '0')}T${String(hour).padStart(2, '0')}:${String(
      minute,
    ).padStart(2, '0')}:00Z`;

    return new Date(isoString).getTime();
  } catch (error) {
    console.error('Invalid time string format:', timeStr, error);
    return Date.now(); // fallback
  }
};

export { timeZone, getTimezoneMessage, parseBackendTimeAsUTC };
