/**
 * Formats a number by rounding it to the nearest whole value.
 * Safely handles strings and null inputs.
 *
 * @param number - The input value to format (number, string, or null).
 * @returns The rounded number (0 if invalid or null).
 *
 * @example
 * numberFormat(123.7) // → 124
 * numberFormat('45.2') // → 45
 * numberFormat(null) // → 0
 */
const numberFormat = (number: number | string | null): number => {
  if (number === null || number === undefined) return 0;

  const parsed = Number(number);
  if (isNaN(parsed)) return 0;

  return Math.round(parsed);
};

export default numberFormat;
