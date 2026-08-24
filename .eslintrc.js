module.exports = {
  root: true,
  extends: '@react-native',
  ignorePatterns: [
    'jest.setup.js',
    'coverage/',
    'android/',
    'ios/',
    'scripts/',
    '__tests__/',
    '__mocks__/',
  ],
  overrides: [
    {
      files: ['**/*.d.ts'],
      rules: {
        '@typescript-eslint/no-unused-vars': 'off',
      },
    },
    {
      // Legacy UI surface — domain/hooks/utils stay strict.
      files: [
        'src/screens/**/*.{ts,tsx}',
        'src/components/**/*.{ts,tsx}',
        'src/json/**/*.{ts,tsx}',
        'src/navigation/**/*.{ts,tsx}',
        'src/context/**/*.{ts,tsx}',
        'src/i18n/**/*.{ts,tsx}',
        'src/services/**/*.{ts,tsx}',
        'src/redux/**/*.{ts,tsx}',
      ],
      rules: {
        '@typescript-eslint/no-unused-vars': 'off',
        '@typescript-eslint/no-shadow': 'off',
        'react-hooks/exhaustive-deps': 'off',
        'react-hooks/rules-of-hooks': 'off',
        'react/self-closing-comp': 'off',
        'react-native/no-inline-styles': 'off',
        'no-extra-boolean-cast': 'off',
        'react/no-unstable-nested-components': 'off',
        radix: 'off',
        'no-catch-shadow': 'off',
        'no-useless-escape': 'off',
      },
    },
  ],
  rules: {
    '@typescript-eslint/no-unused-vars': [
      'error',
      {
        argsIgnorePattern: '^_',
        varsIgnorePattern: '^_',
        caughtErrorsIgnorePattern: '^_',
      },
    ],
    'react-hooks/exhaustive-deps': 'off',
    'react-native/no-inline-styles': 'off',
    'react/no-unstable-nested-components': 'off',
    'no-extra-boolean-cast': 'off',
    'no-catch-shadow': 'off',
    'no-useless-escape': 'off',
    radix: 'off',
    'no-console': 'off',
  },
};
