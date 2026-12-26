import { getSettings } from "../settings.js";
import { setSetting } from "../settings.js";
import { resetSettings } from "../settings.js";

const settingsContainer = document.querySelector("#settings-container");
const settingsToggler = document.querySelector("#settings-toggler");
settingsToggler.addEventListener("click", () => {
  settingsContainer.classList.toggle("hidden");
  settingsToggler.classList.toggle("closed");
  settingsToggler.classList.toggle("opened");
});

const fadeDurationInput = document.querySelector("#fade-duration-input");

const fadeCheckBox = document.querySelector("#fade-effects-checkbox");
const fadeDurationControl = document.querySelector("#fade-duration-control");
fadeCheckBox.addEventListener("input", () => {
  setSetting("addFadeEffects", !getSettings().addFadeEffects);
  fadeDurationControl.classList.toggle("hidden");
});

fadeDurationInput.addEventListener("input", () =>
  setSetting("fadeDuration", fadeDurationInput.value),
);

const useQuranFontCheckbox = document.querySelector("#use-quran-font-checkbox");
useQuranFontCheckbox.addEventListener("click", () => {
  const newFont = useQuranFontCheckbox.checked ? "quranFont" : "defaultFont";
  setSetting("font", newFont);
});

function resetValues() {
  resetSettings();
  const settings = getSettings();
  fadeDurationControl.classList.add("hidden");
  fadeCheckBox.checked = settings.addFadeEffects;
  fadeDurationInput.value = settings.fadeDuration;
  useQuranFontCheckbox.checked = settings.font.name === "quranFont";
}

resetValues();

const resetSettingsButton = document.querySelector("#reset-settings-button");
resetSettingsButton.addEventListener("click", resetValues);
