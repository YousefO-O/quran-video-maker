import "./components/surah-select.js";
import "./components/text-controls.js";
import { createVideoXML } from "./video-xml-controller.js";
const createVideoXMLButton = document.querySelector("#create-video-xml");
createVideoXMLButton.addEventListener("click", createVideoXML);
