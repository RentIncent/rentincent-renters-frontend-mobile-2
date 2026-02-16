module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      [
        'module-resolver',
        {
          root: ['./src'],
          extensions: ['.ios.js', '.android.js', '.js', '.ts', '.tsx', '.json'],
          alias: {
            '@': './src',
            '@components': './src/components',
            '@features': './src/features',
            '@api': './src/api',
            '@hooks': './src/hooks',
            '@stores': './src/stores',
            '@utils': './src/utils',
            '@config': './src/config',
            '@navigation': './src/navigation',
          },
        },
      ],
    ],
  };
};
