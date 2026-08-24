import { getCalculatedToTime, time_duration } from '@/utils/timeUtil';

describe('timeUtil', () => {
  it('adds the upper duration hours onto fromTime', () => {
    expect(getCalculatedToTime('09:00', '1-2')).toBe('11:00');
    expect(getCalculatedToTime('14:30', '0-3')).toBe('17:30');
  });

  it('returns fromTime when inputs are incomplete', () => {
    expect(getCalculatedToTime('09:00', '')).toBe('09:00');
    expect(getCalculatedToTime('', '1-2')).toBe('');
    expect(getCalculatedToTime('09:00', 'abc')).toBe('09:00');
  });

  it('computes duration between two clock times', () => {
    expect(time_duration('09:00', '11:00')).toBe(2);
    expect(time_duration('09:00', '10:30')).toBe(1.5);
  });
});
