/**
 * Sorts an array of items by their `created_at` timestamp in descending order.
 * (Newest items appear first)
 *
 * @param jobs - Array of job objects containing a `created_at` field.
 * @returns A new sorted array (original array is not mutated).
 *
 * @example
 * const jobs = [
 *   { id: 1, created_at: '2025-10-20T10:00:00Z' },
 *   { id: 2, created_at: '2025-10-21T08:00:00Z' },
 * ];
 *
 * const sorted = sortByCreatedAt(jobs);
 * // → [{ id: 2, ... }, { id: 1, ... }]
 */

const sortByCreatedAt = (jobs: any) => {
  return [...jobs].sort(
    (a, b) =>
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
  );
};

export default sortByCreatedAt