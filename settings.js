const defaultSettings = {
  addFadeEffects: false,
  fadeDuration: 0,
  useQuranFont: false,
};

const settings = Object.assign({}, defaultSettings);

export const setSetting = (setting, value) => (settings[setting] = value);
export const getSettings = () => settings;
