const settingsContainer = document.querySelector("#settings-container");
const settingsToggler = document.querySelector("#settings-toggler");
settingsToggler.addEventListener("click", () => {
  settingsContainer.classList.toggle("hidden");
  settingsToggler.classList.toggle("closed");
  settingsToggler.classList.toggle("opened");
});
