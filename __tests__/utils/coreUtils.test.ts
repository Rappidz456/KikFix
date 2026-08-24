import formatStatus from '@/utils/format_status';
import average_rating from '@/utils/ratingFormula';
import { formatExpiryInput, luhnCheck } from '@/utils/cardsFormat';

describe('formatStatus', () => {
  it('humanizes snake_case statuses', () => {
    expect(formatStatus('in_progress')).toBe('In Progress');
    expect(formatStatus('pending_approval')).toBe('Pending Approval');
    expect(formatStatus('completed')).toBe('Completed');
  });
});

describe('average_rating', () => {
  it('returns 0 when no ratings', () => {
    expect(average_rating([])).toBe(0);
    expect(average_rating([{ booking_rating: null }])).toBe(0);
  });

  it('averages valid ratings to one decimal', () => {
    const bookings = [
      { booking_rating: { rating: 5 } },
      { booking_rating: { rating: 4 } },
      { booking_rating: { rating: null } },
    ];
    expect(average_rating(bookings)).toBe(4.5);
  });
});

describe('cardsFormat', () => {
  it('formats expiry input as MM/YY', () => {
    expect(formatExpiryInput('1225')).toBe('12/25');
    expect(formatExpiryInput('1')).toBe('1');
    expect(formatExpiryInput('')).toBe('');
  });

  it('validates card numbers with Luhn', () => {
    expect(luhnCheck('4539578763621486')).toBe(true);
    expect(luhnCheck('1234567890123456')).toBe(false);
    expect(luhnCheck(undefined)).toBe(false);
  });
});
