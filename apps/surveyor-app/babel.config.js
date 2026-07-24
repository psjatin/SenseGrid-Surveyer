module.exports = function babelConfig(api) {
  api.cache(true);
  return {
    presets: ["babel-preset-expo"],
    plugins: [
      // Must stay last. Reanimated's worklet transform rewrites function
      // bodies and expects to run after every other plugin.
      "react-native-reanimated/plugin",
    ],
  };
};
