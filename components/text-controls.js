const textControlsDiv = document.querySelector("#text-controls");
const ayatDiv = document.querySelector("#ayat");
import { quranDoc } from "../quran-doc.js";

export function loadSurah(surahIndex) {
  if (surahIndex === 0) {
    ayatDiv.replaceChildren("");
    return;
  }
  console.log(quranDoc);
  ayatDiv.replaceChildren("");
  const surah = quranDoc.querySelector(`quran > sura:nth-child(${surahIndex})`);
  const ayatXML = [...surah.children];
  ayatXML.forEach((ayah) => {
    const element = document.createElement("p");
    element.textContent = ayah.attributes.text.value;
    ayatDiv.appendChild(element);
  });
}
