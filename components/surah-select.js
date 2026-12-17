import { loadSurah } from "./text-controls.js";
import { quranDoc } from "../quran-doc.js";
const surahSelect = document.querySelector("#surah-select");
surahSelect.addEventListener("change", (event) => {
  loadSurah(Number(event.target.value));
});

const surahs = [...quranDoc.querySelector("quran").children];
console.log(surahs);

function loadSurahOptions() {
  surahs.forEach((surah) => {
    const surahOption = document.createElement("option");
    surahOption.textContent = surah.attributes.name.value;
    surahOption.value = Number(surah.attributes.index.value);
    surahSelect.appendChild(surahOption);
  });
}

loadSurahOptions();
