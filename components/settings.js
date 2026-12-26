import { getSettings } from "../settings.js";
import { setSetting } from "../settings.js";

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
