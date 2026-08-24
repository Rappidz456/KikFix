import * as Yup from 'yup';

/**
 * Formats a credit card expiry date input as the user types.
 * Automatically inserts a "/" after the month (MM) and ensures valid formatting.
 *
 * Examples:
 *   - "1"    → "1"
 *   - "12"   → "12"
 *   - "1225" → "12/25"
 *   - "12/5" → "12/5"
 *
 * @param {string} raw - The raw input string from the user.
 * @returns {string} The formatted expiry date (MM/YY).
 */
export const formatExpiryInput = (raw: string): string => {
  if (!raw) return '';

  // Remove any non-digit and non-slash characters
  const cleaned = raw.replace(/[^\d/]/g, '');
  const onlyDigits = cleaned.replace(/\//g, '');

  // Handle complete MMYY or MM/YY inputs
  if (onlyDigits.length >= 4) {
    const mm = onlyDigits.slice(0, 2);
    const yy = onlyDigits.slice(2, 4);
    return `${mm}/${yy}`;
  }

  // If user already typed a slash, keep it flexible while typing
  if (cleaned.includes('/')) {
    const [mmRaw, yyRaw] = cleaned.split('/');
    const mm = mmRaw.padStart(2, '0').slice(0, 2);
    const yy = yyRaw.slice(0, 2);
    return yy ? `${mm}/${yy}` : `${mm}${cleaned.endsWith('/') ? '/' : ''}`;
  }

  // If user typed only the month (1–2 digits)
  if (onlyDigits.length <= 2) {
    return onlyDigits;
  }

  // If more than 2 digits without a slash, insert slash after month
  const mm = onlyDigits.slice(0, 2);
  const rest = onlyDigits.slice(2, 4);
  return `${mm}/${rest}`;
};

/** RegExpression for card number validation */

export const cardNumberRegex =
  /^(?:4[0-9]{12}(?:[0-9]{3})?|5[1-5][0-9]{14}|2(?:2[2-9][0-9]{12}|[3-6][0-9]{13}|7[01][0-9]{12}|720[0-9]{12})|3[47][0-9]{13}|6(?:011|5[0-9]{2})[0-9]{12}|50[0-9]{14}|5[6-9][0-9]{14}|6[0-9]{15})$/;

/**
 * Validates a credit card number using the Luhn algorithm.
 * Commonly used to check if a credit card number is valid.
 *
 * @param {string} [ccNum] - The credit card number as a string.
 * @returns {boolean} True if valid according to the Luhn checksum; otherwise false.
 *
 * @example
 * luhnCheck("4539578763621486") → true
 * luhnCheck("1234567890123456") → false
 */
export const luhnCheck = (ccNum?: string): boolean => {
  if (!ccNum) return false;

  let sum = 0;
  let shouldDouble = false;

  // Process digits from right to left
  for (let i = ccNum.length - 1; i >= 0; i--) {
    let digit = parseInt(ccNum.charAt(i), 10);
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }

  return sum % 10 === 0;
};

type FieldKey = 'name' | 'number' | 'expiration' | 'cvv' | 'zipCode';

const fieldSchemas: Record<FieldKey, Yup.AnySchema> = {
  name: Yup.string().required('Card holder name is required'),

  number: Yup.string()
    .transform((value: string) => (value ? value.replace(/\s|-/g, '') : ''))
    .required('Card number is required')
    .test(
      'len',
      'Card number must be between 13 and 19 digits',
      value => Boolean(value) && /^[0-9]{13,19}$/.test(value || ''),
    )
    .test('prefix', 'Please enter a valid card number', value =>
      Boolean(value) ? new RegExp(cardNumberRegex).test(value) : false,
    )
    .test('luhn', 'Card number is invalid', value =>
      Boolean(value) ? luhnCheck(value) : false,
    ),

  expiration: Yup.string()
    .transform((value: string) => (value ? value.replace(/\s+/g, '') : ''))
    .matches(/^(0[1-9]|1[0-2])\/([0-9]{2})$/, 'Invalid expiration date (MM/YY)')
    .test('expiry-future', 'Card expired', value => {
      if (!value) return false;
      const [mm, yy] = value.split('/');
      const expMonth = parseInt(mm, 10);
      const expYear = 2000 + parseInt(yy, 10);
      const now = new Date();
      const lastDayOfMonth = new Date(expYear, expMonth, 0, 23, 59, 59);
      return lastDayOfMonth >= now;
    })
    .required('Expiration date is required'),

  cvv: Yup.string()
    .matches(/^[0-9]{3,4}$/, 'Invalid CVV')
    .required('CVV is required'),

  // Example of easily adding a new field:
  zipCode: Yup.string()
    .matches(/^[0-9]{5}$/, 'Invalid ZIP code')
    .required('ZIP code is required'),
};

export const createValidationSchema = (fields: Record<string, boolean>) => {
  const schema: Record<string, Yup.AnySchema> = {};

  Object.entries(fields).forEach(([key, isEnabled]) => {
    if (isEnabled && key in fieldSchemas) {
      schema[key] = fieldSchemas[key as FieldKey];
    }
  });

  return Yup.object().shape(schema);
};
