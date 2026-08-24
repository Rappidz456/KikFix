import { fontScale } from '../utils/screenSize';
import { TextStyle } from 'react-native';

// Typography variants based on the exact design specifications you provided
export const typography = {
  h1: {
    fontSize: fontScale(24),
    lineHeight: 34,
    fontWeight: '700' as TextStyle['fontWeight'],
  },
  h2: {
    fontSize: fontScale(22),
    lineHeight: 32,
    fontWeight: '700' as TextStyle['fontWeight'],
  },
  h3: {
    fontSize: fontScale(20),
    lineHeight: 30,
    fontWeight: '700' as TextStyle['fontWeight'],
  },
  h4: {
    fontSize: fontScale(18),
    lineHeight: 28,
    fontWeight: '700' as TextStyle['fontWeight'],
  },
  h5: {
    fontSize: fontScale(16),
    lineHeight: 26,
    fontWeight: '700' as TextStyle['fontWeight'],
  },
  h6: {
    fontSize: fontScale(14),
    lineHeight: 24,
    fontWeight: '700' as TextStyle['fontWeight'],
  },
  body: {
    fontSize: fontScale(16),
    lineHeight: 26,
    fontWeight: '400' as TextStyle['fontWeight'],
  },
  bodySmall: {
    fontSize: fontScale(14),
    lineHeight: 24,
    fontWeight: '400' as TextStyle['fontWeight'],
  },
  bodyXs: {
    fontSize: fontScale(12),
    lineHeight: 22,
    fontWeight: '400' as TextStyle['fontWeight'],
  },
  link: {
    fontSize: fontScale(12),
    lineHeight: 22,
    fontWeight: '600' as TextStyle['fontWeight'],
  },
} as const;

// Tailwind classes for typography - Based on your exact specifications
export const typographyClasses = {
  h1: 'text-2xl font-bold font-poppins-bold text-black capitalize leading-loose',
  h2: 'text-xl font-bold font-poppins-bold text-black capitalize leading-loose',
  h3: 'text-xl font-bold font-poppins-bold text-black capitalize leading-loose',
  h4: 'text-lg font-bold font-poppins-bold text-black capitalize leading-7',
  h5: 'text-base font-bold font-poppins-bold text-black capitalize leading-relaxed',
  h6: 'text-sm font-bold font-poppins-bold text-black capitalize leading-normal',
  body: 'text-base font-normal font-poppins text-black capitalize leading-relaxed',
  bodySmall:
    'text-sm font-normal font-poppins text-black capitalize leading-normal',
  bodyXs: 'text-xs font-normal font-poppins text-black capitalize leading-snug',
  link: 'text-xs font-semibold font-poppins-semibold text-black capitalize leading-snug',
} as const;

// Typography variant types
export type TypographyVariant = keyof typeof typography;
export type TypographyClass = keyof typeof typographyClasses;
