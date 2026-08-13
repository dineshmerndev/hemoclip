const { getDefaultConfig } = require('expo/metro-config');

const defaultConfig = getDefaultConfig(__dirname);

// Add 'tflite' to assetExts so Metro bundler registers assets/anemia_model.tflite
if (!defaultConfig.resolver.assetExts.includes('tflite')) {
  defaultConfig.resolver.assetExts.push('tflite');
}

module.exports = defaultConfig;
