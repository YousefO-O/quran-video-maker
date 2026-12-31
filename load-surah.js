import { surahData } from "./surah-data.js";
import { convertNumberToArabic } from "./converters/number-converter.js";
import { getSettings } from "./settings.js";
const ayahEndUnicode = "۝";

let loadedSurahIndex = -1;

export function loadSurah(surahIndex, option) {
  if (option === "switch display") {
    surahIndex = loadedSurahIndex;
  } else loadedSurahIndex = surahIndex;
  console.log(loadedSurahIndex);
  const displayMarkers = getSettings().displayMarkers;
  const ayatDiv = document.querySelector("#ayat");
  if (surahIndex === -1) {
    ayatDiv.replaceChildren("");
    return;
  }
  ayatDiv.replaceChildren("");
  console.log(displayMarkers);
  const ayat = displayMarkers
    ? surahData.surahAyat[surahIndex]
    : surahData.surahAyatEmlaey[surahIndex];
  console.log(ayat);
  ayat.forEach((ayah) => {
    const element = document.createElement("p");
    const ayahNumber = convertNumberToArabic(
      displayMarkers
        ? surahData.surahAyat[surahIndex].indexOf(ayah) + 1
        : surahData.surahAyatEmlaey[surahIndex].indexOf(ayah) + 1,
    );
    element.textContent = displayMarkers
      ? `${ayah.slice(0, ayah.length - 2)} ${ayahEndUnicode}${ayahNumber}`
      : `${ayah} ${ayahEndUnicode}${ayahNumber}`;
    ayatDiv.appendChild(element);
  });
}
