import "./components/surah-select.js";
import "./components/text-controls.js";
import { saveChangesToFile } from "./video-xml-controller.js";
import { createVideoXML } from "./xml-helpers/create-video.js";
const createVideoXMLButton = document.querySelector("#create-video-xml");
const saveFileChangesButton = document.querySelector("#save-file-changes");

createVideoXMLButton.addEventListener("click", createVideoXML);
saveFileChangesButton.addEventListener("click", () => {
  saveChangesToFile();
});
