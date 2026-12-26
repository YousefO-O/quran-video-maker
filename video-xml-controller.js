import createTitleClip from "./xml-helpers/create-title-clip.js";
import createEntries from "./xml-helpers/create-entries.js";
const titleClips = [];

export const getTitleClips = () => titleClips;

export function addTitleClip(titleClipObject) {
  titleClips.push(titleClipObject);
}

export async function saveChangesToFile() {
  if (titleClips.length === 0) return;
  const [fileHandle] = await window.showOpenFilePicker();
  const file = await fileHandle.getFile();
  let producersAmount = 0;
  const reader = new FileReader();
  reader.readAsText(file);
  reader.addEventListener("loadend", async () => {
    const parser = new DOMParser();
    const xml = parser.parseFromString(reader.result, "text/xml");
    const profile = xml.querySelector("profile");
    [...xml.querySelectorAll("producer")].forEach(() => producersAmount++);
    const mlt = xml.querySelector("mlt");
    const clipsXML = await Promise.all(
      titleClips.map(async (clip) => {
        producersAmount++;
        const clipXML = await createTitleClip(
          clip.text,
          clip.font,
          clip.fontSize,
          producersAmount,
          {
            width: profile.getAttribute("width"),
            height: profile.getAttribute("height"),
          },
        );
        return [...parser.parseFromString(clipXML, "text/xml").children][0];
      }),
    );
    const playlist = xml.querySelector("#playlist4");
    const mainBin = xml.querySelector("#main_bin");
    clipsXML.forEach((clip) => {
      mlt.insertBefore(clip, xml.querySelector("#playlist0"));
    });
    const filterNumber = [...xml.querySelectorAll("filter")].length;
    const entries = createEntries(clipsXML, 2, filterNumber);
    entries.forEach((entry) => {
      entry = [...parser.parseFromString(entry, "text/xml").children][0];
      playlist.appendChild(entry.cloneNode(true));
      mainBin.appendChild(entry.cloneNode(true));
    });
    const xmlSerializer = new XMLSerializer();
    const xmlArr = xmlSerializer.serializeToString(xml).split("");
    xmlArr[xmlArr.indexOf(">")] = ">\n";
    const xmlString = xmlArr.join("");
    writeFile(fileHandle, { type: "write", position: 0, data: xmlString });
  });
}

async function writeFile(fileHandle, contents) {
  const writable = await fileHandle.createWritable();

  await writable.write(contents);

  await writable.close();
}
