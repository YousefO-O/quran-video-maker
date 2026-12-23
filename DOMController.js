import "./components/surah-select.js";
import "./components/text-controls.js";
import { createVideoXML } from "./xml-helpers/create-video.js";
const createVideoXMLButton = document.querySelector("#create-video-xml");
createVideoXMLButton.addEventListener("click", createVideoXML);
