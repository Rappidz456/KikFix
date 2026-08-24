// utils/formatStatus.ts

/**
 * Converts a snake_case or lowercase status string into a human-readable format.
 * Replaces underscores with spaces and capitalizes each word.
 *
 * Examples:
 *   - "in_progress" → "In Progress"
 *   - "completed"   → "Completed"
 *   - "pending_approval" → "Pending Approval"
 *
 * @param {string} str - The status string to format.
 * @returns {string} A human-readable version of the status.
 */
const formatStatus = (str: string): string => {
  return str
    .replace(/_/g, ' ') // replace underscores with spaces
    .replace(/\b\w/g, (char) => char.toUpperCase()); // capitalize each word
};

export default formatStatus;
