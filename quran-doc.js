async function loadQuranXML() {
  const response = await fetch("./hafsData_v2-0.xml");
  const quranXML = await response.text();
  const parser = new DOMParser();
  const quranDoc = parser.parseFromString(quranXML, "text/xml");
  return quranDoc;
}

export const quranDoc = await loadQuranXML();