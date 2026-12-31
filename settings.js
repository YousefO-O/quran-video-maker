const fonts = {
  defaultFont: {
    name: "Noto Kufi Arabic",
    size: "65",
  },
  quranFont: {
    name: "KFGQPC HAFS Uthmanic Script",
    size: "80",
  },
};

const defaultSettings = {
  displayMarkers: true,
  addFadeEffects: false,
  fadeDuration: 5,
  font: fonts["defaultFont"],
};

const settings = Object.assign({}, defaultSettings);

export const setSetting = (setting, value) => {
  if (setting === "font") settings.font = fonts[value];
  else settings[setting] = value;
};

export const getSettings = () => settings;
export const resetSettings = () => Object.assign(settings, defaultSettings);
