// utils/dateUtils.ts

import {
  addDays,
  format,
  isToday,
  isTomorrow,
  formatDistanceToNowStrict,
  parse,
  isDate,
} from 'date-fns';

/**
 * Formats a time string or number into "HH:mm" format.
 *
 * Examples:
 *   - "12:34:56" → "12:34"
 *   - 930 → "930"
 *
 * @param {string | number | undefined} time - The time input.
 * @returns {string} The formatted time in "HH:mm" format.
 */
export const formatTime = (time: string | number | undefined): string => {
  return time ? String(time).split(':').slice(0, 2).join(':') : '';
};

/**
 * Generates a list of 24-hour time options (e.g., 00:00, 01:00, ... 23:00).
 *
 * @returns {{ label: string; value: string }[]} Array of time objects for dropdowns or pickers.
 */
export const generateTimeOptions = (): { label: string; value: string }[] => {
  const times = [];
  for (let i = 0; i < 24; i++) {
    const hour = i.toString().padStart(2, '0');
    const timeLabel = `${hour}:00`;
    times.push({ label: timeLabel, value: timeLabel });
  }
  return times;
};

/**
 * Generates a list of 30 consecutive dates starting from today.
 * Includes friendly labels like "Today" and "Tomorrow".
 *
 * @returns {{ label: string; value: string }[]} Array of date objects for dropdowns or date selectors.
 */
export const generateDates = (): { label: string; value: string }[] => {
  const dates = [];

  for (let i = 0; i < 120; i++) {
    const date = addDays(new Date(), i);

    dates.push({
      label: format(date, 'EEE, MMM d'), // Always formatted date
      value: format(date, 'dd-MM-yyyy'),
    });
  }

  return dates;
};
/**
 * Formats a given date into a human-readable "time ago" format.
 * Example: "5 minutes ago", "2 days ago".
 *
 * @param {Date | string | number} date - The date to format.
 * @returns {string} A relative time description.
 */
export const formatTimeAgo = (date: Date | string | number): string => {
  return formatDistanceToNowStrict(date, { addSuffix: true });
};

/**
 * Parses and formats a date string or Date object into "EEE, MMM d".
 * Example: "03-10-2025" → "Fri, Oct 3".
 *
 * @param {string | Date} [input] - The date input to format.
 * @returns {string} Formatted date string, or empty string if invalid.
 */
export const formatDate = (input?: string | Date): string => {
  if (!input) return '';

  let date: Date;

  if (isDate(input)) {
    date = input as Date;
  } else if (typeof input === 'string') {
    date = parse(input, 'dd-MM-yyyy', new Date());
  } else {
    return '';
  }

  return format(date, 'EEE, MMM d');
};
