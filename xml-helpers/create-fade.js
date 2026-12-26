import { secondsToFrames } from "../converters/time-converter.js";
import { framesToSeconds } from "../converters/time-converter.js";
import { formatTime } from "../converters/time-converter.js";
export function createFadeOut(frames, frameRate, clipFrames, filterNumber) {
  const start = clipFrames - frames;
  return `<filter id="filter${filterNumber}" in="${formatTime(start, frameRate)}" out="${formatTime(clipFrames, frameRate)}">
      <property name="start">1</property>
      <property name="level">1</property>
      <property name="mlt_service">brightness</property>
      <property name="kdenlive_id">fade_to_black</property>
      <property name="alpha">0=1;-1=0</property>
      <property name="kdenlive:collapsed">0</property>
     </filter>`;
}

export function createFadeIn(frames, frameRate, clipFrames, filterNumber) {
  return `<filter id="filter${filterNumber}" in="${formatTime(0, frameRate)}" out="${formatTime(frames, frameRate)}">
    <property name="start">1</property>
    <property name="level">1</property>
    <property name="mlt_service">brightness</property>
    <property name="kdenlive_id">fade_from_black</property>
    <property name="alpha">0=0;-1=1</property>
    <property name="kdenlive:collapsed">0</property>
   </filter>`;
}
