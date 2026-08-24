import {
  BOOKING_STEP_COUNT,
  BOOKING_STEPS,
  getBookingStepMeta,
  getNextBookingStep,
  getPreviousBookingStep,
  isValidBookingStep,
  isTerminalBookingStatus,
  isActiveBookingStatus,
} from '@/domain/booking';

describe('booking domain', () => {
  it('defines seven wizard steps', () => {
    expect(BOOKING_STEP_COUNT).toBe(7);
    expect(BOOKING_STEPS).toHaveLength(7);
    expect(BOOKING_STEPS.map(s => s.step)).toEqual([1, 2, 3, 4, 5, 6, 7]);
  });

  it('validates step bounds', () => {
    expect(isValidBookingStep(1)).toBe(true);
    expect(isValidBookingStep(7)).toBe(true);
    expect(isValidBookingStep(0)).toBe(false);
    expect(isValidBookingStep(8)).toBe(false);
    expect(isValidBookingStep(1.5)).toBe(false);
  });

  it('resolves step metadata', () => {
    expect(getBookingStepMeta(6)?.id).toBe('fixer_selection');
    expect(getBookingStepMeta(99)).toBeUndefined();
  });

  it('navigates next/previous safely', () => {
    expect(getNextBookingStep(3)).toBe(4);
    expect(getNextBookingStep(7)).toBeNull();
    expect(getPreviousBookingStep(3)).toBe(2);
    expect(getPreviousBookingStep(1)).toBeNull();
  });

  it('classifies terminal vs active statuses', () => {
    expect(isTerminalBookingStatus('completed')).toBe(true);
    expect(isTerminalBookingStatus('cancelled')).toBe(true);
    expect(isActiveBookingStatus('in_progress')).toBe(true);
    expect(isActiveBookingStatus('completed')).toBe(false);
  });
});
