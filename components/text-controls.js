const textControlsDiv = document.querySelector("#text-controls");
import createTitleClip from "../createTitleClip.js";
import { addTitleClip } from "../video-xml-controller.js";
const addedTextDiv = document.querySelector("#added-text-container");
const addTitleClipButton = document.querySelector("#add-title-clip");
const quranFont = "KFGQPC HAFS Uthmanic Script";
addTitleClipButton.addEventListener("click", async () => {
  const useQuranFont = document.querySelector(
    "#use-quran-font-checkbox",
  ).checked;
  const font = useQuranFont ? quranFont : "Noto Kufi Arabic";
  const fontSize = useQuranFont ? "80" : "65";
  const selectedText = document.getSelection().toString();
  const titleClip = await createTitleClip(selectedText, font, fontSize);
  const titleClipContainer = document.createElement("article");
  titleClipContainer.classList.add("title-clip-container");
  const contentDisplay = document.createElement("p");
  contentDisplay.textContent = selectedText;
  titleClipContainer.appendChild(contentDisplay);
  addedTextDiv.appendChild(titleClipContainer);
  addTitleClip(titleClip);
});
