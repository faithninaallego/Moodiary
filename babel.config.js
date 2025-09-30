module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      // 👇 Add this line for Reanimated (must be LAST in the array)
      'react-native-reanimated/plugin',
    ],
  };
};
