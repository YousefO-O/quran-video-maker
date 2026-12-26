import { addTitleClip } from "../video-xml-controller.js";
import { createVideoXML } from "../xml-helpers/create-video.js";
import { saveChangesToFile } from "../video-xml-controller.js";
import { getSettings } from "../settings.js";

const addedTextDiv = document.querySelector("#added-text-container");
const addTitleClipButton = document.querySelector("#add-title-clip");

addTitleClipButton.addEventListener("click", async () => {
  const selectedText = document.getSelection().toString();
  if (selectedText.length === 0) return;
  const settings = getSettings();
  const font = settings.font;
  const titleClip = {
    text: selectedText,
    font: font.name,
    fontSize: font.size,
  };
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
