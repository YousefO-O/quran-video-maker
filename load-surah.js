import { surahData } from "../surah-data.js";
import { convertNumberToArabic } from "./number-converter.js";

const ayahEndUnicode = "۝";

export function loadSurah(surahIndex) {
  const ayatDiv = document.querySelector("#ayat");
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
    element.textContent = `${ayah.slice(0, ayah.length - 2)} ${ayahEndUnicode}${ayahNumber}`;
    ayatDiv.appendChild(element);
  });
}
