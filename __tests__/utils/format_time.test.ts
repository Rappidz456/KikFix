import {
  formatTime,
  generateDates,
  generateTimeOptions,
} from '@/utils/format_time';

describe('format_time utils', () => {
  it('formats HH:mm:ss down to HH:mm', () => {
    expect(formatTime('12:34:56')).toBe('12:34');
    expect(formatTime(undefined)).toBe('');
  });

  it('generateTimeOptions returns 24 hourly slots', () => {
    const options = generateTimeOptions();
    expect(options).toHaveLength(24);
    expect(options[0]).toEqual({ label: '00:00', value: '00:00' });
    expect(options[23]).toEqual({ label: '23:00', value: '23:00' });
  });

  it('generateDates returns 120 upcoming day options', () => {
    const dates = generateDates();
    expect(dates).toHaveLength(120);
    expect(dates[0].value).toMatch(/^\d{2}-\d{2}-\d{4}$/);
    expect(dates[0].label.length).toBeGreaterThan(0);
  });
});
