import { addTitleClip } from "../video-xml-controller.js";
import { createVideoXML } from "../xml-helpers/create-video.js";
import { saveChangesToFile } from "../video-xml-controller.js";

const addedTextDiv = document.querySelector("#added-text-container");
const addTitleClipButton = document.querySelector("#add-title-clip");
const quranFont = "KFGQPC HAFS Uthmanic Script";

addTitleClipButton.addEventListener("click", async () => {
  const selectedText = document.getSelection().toString();
  if (selectedText.length === 0) return;
  const useQuranFont = document.querySelector(
    "#use-quran-font-checkbox",
  ).checked;
  const font = useQuranFont ? quranFont : "Noto Kufi Arabic";
  const fontSize = useQuranFont ? "80" : "65";
  const titleClip = { text: selectedText, font, fontSize };
  const titleClipContainer = document.createElement("article");
  titleClipContainer.classList.add("title-clip-container");
  const contentDisplay = document.createElement("p");
  contentDisplay.textContent = selectedText;
  titleClipContainer.appendChild(contentDisplay);
  addedTextDiv.appendChild(titleClipContainer);
  addTitleClip(titleClip);
});

const createVideoXMLButton = document.querySelector("#create-video-xml");
const saveFileChangesButton = document.querySelector("#save-file-changes");

createVideoXMLButton.addEventListener("click", createVideoXML);
saveFileChangesButton.addEventListener("click", () => {
  saveChangesToFile();
});
