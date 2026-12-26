const settingsContainer = document.querySelector("#settings-container");
const settingsToggler = document.querySelector("#settings-toggler");
settingsToggler.addEventListener("click", () => {
  settingsContainer.classList.toggle("hidden");
  settingsToggler.classList.toggle("closed");
  settingsToggler.classList.toggle("opened");
});

const fadeDurationInput = document.querySelector("#fade-duration-input");

const settings = {
  addFadeEffects: false,
  useQuranFont: false,
  fadeDuration: 0,
};

const fadeCheckBox = document.querySelector("#fade-effects-checkbox");
const fadeDurationControl = document.querySelector("#fade-duration-control");
fadeCheckBox.addEventListener("input", () => {
  settings.addFadeEffects = !settings.addFadeEffects;
  fadeDurationControl.classList.toggle("hidden");
});

fadeDurationInput.addEventListener(
  "input",
  () => (settings.fadeDuration = fadeDurationInput.value),
);

export const getSettings = () => settings;
