const options = {
  1: "new video",
  2: "existing video",
};

import { createFadeOut, createFadeIn } from "./create-fade.js";
import { getSettings } from "../components/settings.js";
import { timeFormatToFrames } from "../converters/time-converter.js";

export default function createEnries(titleClips, videoState, filterNumber) {
  let entries;
  const settings = getSettings();
  const addFadeEffects = settings.addFadeEffects;
  const frames = timeFormatToFrames("00:00:04.967", 30);
  entries = titleClips.map((clip, index) => {
    if (options[videoState] === options[1]) {
      let fadeCount = 0;
      return `<entry in="00:00:00.000" out="00:00:04.967" producer="producer${index + 1}">${
        addFadeEffects
          ? createFadeIn(settings.fadeDuration, 30, frames, ++fadeCount) +
            createFadeOut(settings.fadeDuration, 30, frames, ++fadeCount)
          : ""
      }</entry>`;
    } else
      return `<entry in="00:00:00.000" out="00:00:04.967" producer="producer${clip.id.split("er")[1]}">${
        addFadeEffects
          ? createFadeIn(settings.fadeDuration, 30, frames, ++filterNumber) +
            createFadeOut(settings.fadeDuration, 30, frames, ++filterNumber)
          : ""
      }</entry>`;
  });
  return entries;
}
