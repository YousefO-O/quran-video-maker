export const secondsToFrames = (seconds, frameRate) => seconds * frameRate;
export const framesToSeconds = (frames, frameRate) => frames / frameRate;
const formatNumber = (number) =>
  number.toString().length > 1 ? number.toString() : `0${number}`;
const minutesToSeconds = (minutes) => minutes * 60;
const hoursToSeconds = (hours) => hours * 3600;
const milisecondsToSeconds = (miliseconds) => miliseconds / 1000;
// This should format frames into hh:mm:ss.ms format
export function formatTime(
  frames = 0,
  frameRate,
  seconds = 0,
  minutes = 0,
  hours = 0,
) {
  if (frames >= frameRate) {
    return formatTime(
      frames - frameRate,
      frameRate,
      seconds + 1,
      minutes,
      hours,
    );
  }

  if (seconds >= 60) {
    return formatTime(frames, frameRate, seconds - 60, minutes + 1, hours);
  }
  if (minutes >= 60) {
    return formatTime(frames, frameRate, seconds, minutes - 60, hours + 1);
  }

  return (
    `${formatNumber(hours)}:` +
    `${formatNumber(minutes)}:` +
    `${formatNumber(seconds)}` +
    `.${Math.round(framesToSeconds(frames, frameRate) * 1000)}`
  );
}

export function timeFormatToFrames(timeFormat, frameRate) {
  timeFormat = timeFormat.split(":");
  const hours = Number(timeFormat[0]);
  const minutes = Number(timeFormat[1]);
  const seconds = Number(timeFormat[2].split(".")[0]);
  const miliseconds = Number(timeFormat[2].split(".")[1]);
  const frames = Number(timeFormat[3]);
  return (
    secondsToFrames(hoursToSeconds(hours), frameRate) +
    secondsToFrames(minutesToSeconds(minutes), frameRate) +
    secondsToFrames(seconds, frameRate) +
    secondsToFrames(milisecondsToSeconds(miliseconds), frameRate)
  );
}
