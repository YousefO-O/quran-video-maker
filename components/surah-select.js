import { surahData } from "../surah-data.js";
import { loadSurah } from "../load-surah.js";
const surahSelect = document.querySelector("#surah-select");
const surahNames = surahData.surahNames;

surahSelect.addEventListener("change", (event) => {
  loadSurah(Number(event.target.value));
});

function loadSurahOptions() {
  surahNames.arabic.forEach((surah, index) => {
    const surahOption = document.createElement("option");
    surahOption.textContent = surah;
    surahOption.value = index;
    surahSelect.appendChild(surahOption);
  });
}

loadSurahOptions();
