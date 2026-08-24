/**
 * KikFix booking wizard — domain source of truth.
 * UI maps step numbers via StepRenderer; keep product rules here.
 */

export type BookingStepId =
  | 'category'
  | 'subcategory'
  | 'service'
  | 'job_details'
  | 'location_timing'
  | 'fixer_selection'
  | 'confirmation';

export interface BookingStepMeta {
  step: number;
  id: BookingStepId;
  title: string;
  description: string;
}

export const BOOKING_STEPS: readonly BookingStepMeta[] = [
  {
    step: 1,
    id: 'category',
    title: 'Service category',
    description: 'Choose the home-service category that matches the job.',
  },
  {
    step: 2,
    id: 'subcategory',
    title: 'Subcategory',
    description: 'Narrow the trade or specialty.',
  },
  {
    step: 3,
    id: 'service',
    title: 'Specific service',
    description: 'Select the concrete service offering.',
  },
  {
    step: 4,
    id: 'job_details',
    title: 'Job details',
    description: 'Describe scope, size, and job requirements.',
  },
  {
    step: 5,
    id: 'location_timing',
    title: 'Location & timing',
    description: 'Set address, schedule, and urgency.',
  },
  {
    step: 6,
    id: 'fixer_selection',
    title: 'Choose a Fixer',
    description: 'Browse and sort available service professionals.',
  },
  {
    step: 7,
    id: 'confirmation',
    title: 'Confirm booking',
    description: 'Review details, preferences, and submit the request.',
  },
] as const;

export const BOOKING_STEP_COUNT = BOOKING_STEPS.length;

export const isValidBookingStep = (step: number): boolean =>
  Number.isInteger(step) && step >= 1 && step <= BOOKING_STEP_COUNT;

export const getBookingStepMeta = (
  step: number,
): BookingStepMeta | undefined => BOOKING_STEPS.find(s => s.step === step);

export const getNextBookingStep = (step: number): number | null => {
  if (!isValidBookingStep(step) || step >= BOOKING_STEP_COUNT) {
    return null;
  }
  return step + 1;
};

export const getPreviousBookingStep = (step: number): number | null => {
  if (!isValidBookingStep(step) || step <= 1) {
    return null;
  }
  return step - 1;
};
