const textControlsDiv = document.querySelector("#text-controls");
import createTitleClip from "../createTitleClip.js";
import { addTitleClip } from "../video-xml-controller.js";
import { quranDoc } from "../quran-doc.js";
const addedTextDiv = document.querySelector("#added-text-container");
const addTitleClipButton = document.querySelector("#add-title-clip");
addTitleClipButton.addEventListener("click", async () => {
  const selectedText = document.getSelection();
  if (!selectedText.anchorNode) return;
  const titleClip = await createTitleClip(
    selectedText.anchorNode.textContent,
    "Noto Sans",
    "32",
  );
  const titleClipContainer = document.createElement("article");
  titleClipContainer.classList.add("title-clip-container");
  const contentDisplay = document.createElement("p");
  contentDisplay.textContent = selectedText;
  titleClipContainer.appendChild(contentDisplay);
  addedTextDiv.appendChild(titleClipContainer);
  addTitleClip(titleClip);
});
