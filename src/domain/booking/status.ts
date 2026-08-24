/**
 * Canonical booking / job status tokens returned by the API.
 * Use formatStatus() for customer-facing labels.
 */

export const BOOKING_STATUSES = [
  'pending',
  'pending_approval',
  'accepted',
  'in_progress',
  'fixer_arrived',
  'completed',
  'cancelled',
  'counter_offer',
] as const;

export type BookingStatus = (typeof BOOKING_STATUSES)[number];

export const isTerminalBookingStatus = (status: string): boolean =>
  status === 'completed' || status === 'cancelled';

export const isActiveBookingStatus = (status: string): boolean =>
  !isTerminalBookingStatus(status);
