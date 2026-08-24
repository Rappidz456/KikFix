/**
 * Converts a range string like "1-2" to the end time in "HH:00" format (2-digit hour).
 * @param {string} rangeStr - The input range string, e.g., "1-2"
 * @returns {string} - The formatted end time, e.g., "02:00"
 */
function getEndTime(rangeStr: string): string {
  if (!rangeStr || typeof rangeStr !== 'string') return '';
  const parts = rangeStr.split('-');
  if (parts.length !== 2) return '';

  const end = parseInt(parts[1], 10);
  if (isNaN(end)) return '';

  // Pad with leading zero if needed
  const paddedEnd = end.toString().padStart(2, '0');
  return `${paddedEnd}:00`;
}

export default getEndTime;
