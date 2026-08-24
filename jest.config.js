module.exports = {
  preset: 'react-native',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
    '\\.svg$': '<rootDir>/__mocks__/svgMock.js',
  },
  transformIgnorePatterns: [
    'node_modules/(?!(react-native|@react-native|@react-navigation|react-native-.*|@react-native-community|@react-native-async-storage|nativewind|@reduxjs/toolkit|immer|reselect)/)',
  ],
  testPathIgnorePatterns: ['/node_modules/', '/android/', '/ios/'],
  collectCoverageFrom: [
    'src/domain/booking/steps.ts',
    'src/domain/booking/status.ts',
    'src/utils/format_status.ts',
    'src/utils/ratingFormula.ts',
    'src/utils/cardsFormat.ts',
    'src/utils/deepLink.ts',
    'src/screens/Auth/SignIn/validation.ts',
    '!**/*.d.ts',
  ],
  coverageThreshold: {
    global: {
      statements: 55,
      branches: 40,
      functions: 50,
      lines: 55,
    },
  },
};
