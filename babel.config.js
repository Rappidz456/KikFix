module.exports = {
  presets: ['module:@react-native/babel-preset', 'nativewind/babel'],
  plugins: [
    [
      'module-resolver',
      {
        alias: {
          '@': './src',
          '@/components': './src/components',
          '@/screens': './src/screens',
          '@/design-system': './src/design-system',
          '@/types': './src/types',
          '@/constants': './src/constants',
          '@/utils': './src/utils',
        },
      },
    ],
  ],
};
