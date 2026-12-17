const ayatDiv = document.querySelector("#ayat");
import { quranDoc } from "../quran-doc.js";
const surahSelect = document.querySelector("#surah-select");
const surahs = [...quranDoc.querySelector("quran").children];

surahSelect.addEventListener("change", (event) => {
  loadSurah(Number(event.target.value));
});

function loadSurah(surahIndex) {
  if (surahIndex === 0) {
    ayatDiv.replaceChildren("");
    return;
  }
  ayatDiv.replaceChildren("");
  const surah = quranDoc.querySelector(`quran > sura:nth-child(${surahIndex})`);
  const ayatXML = [...surah.children];
  ayatXML.forEach((ayah) => {
    const element = document.createElement("p");
    element.textContent = ayah.attributes.text.value;
    ayatDiv.appendChild(element);
  });
}

function loadSurahOptions() {
  surahs.forEach((surah) => {
    const surahOption = document.createElement("option");
    surahOption.textContent = surah.attributes.name.value;
    surahOption.value = Number(surah.attributes.index.value);
    surahSelect.appendChild(surahOption);
  });
}

loadSurahOptions();
