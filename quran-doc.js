async function loadQuranXML() {
  const response = await fetch("./quran-uthmani.xml");
  const quranXML = await response.text();
  const parser = new DOMParser();
  const quranDoc = parser.parseFromString(quranXML, "text/xml");
  return quranDoc;
}

export const quranDoc = await loadQuranXML();
