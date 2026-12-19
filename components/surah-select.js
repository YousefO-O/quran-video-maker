const ayatDiv = document.querySelector("#ayat");
import { surahData } from "../surah-data.js";
import { convertNumberToArabic } from "../number-converter.js";
const surahSelect = document.querySelector("#surah-select");
const surahNames = surahData.surahNames;

surahSelect.addEventListener("change", (event) => {
  loadSurah(Number(event.target.value));
});

function loadSurah(surahIndex) {
  if (surahIndex === -1) {
    ayatDiv.replaceChildren("");
    return;
  }
  ayatDiv.replaceChildren("");
  const ayat = surahData.surahAyat[surahIndex];
  ayat.forEach((ayah) => {
    console.log(ayah);
    const element = document.createElement("p");
    const ayahNumber = convertNumberToArabic(
      surahData.surahAyat[surahIndex].indexOf(ayah) + 1,
    );
    console.log(ayahNumber);
    element.textContent = `${ayah.slice(0, ayah.length - 2)} ${ayahNumber}`;
    ayatDiv.appendChild(element);
  });
}

function loadSurahOptions() {
  surahNames.arabic.forEach((surah, index) => {
    const surahOption = document.createElement("option");
    surahOption.textContent = surah;
    surahOption.value = index;
    surahSelect.appendChild(surahOption);
  });
}

loadSurahOptions();
