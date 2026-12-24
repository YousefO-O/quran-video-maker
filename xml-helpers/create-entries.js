const options = {
  1: "new video",
  2: "existing video",
};

export default function createEnries(titleClips, videoState) {
  const entries = titleClips.map((clip, index) => {
    if (options[videoState] === options[1])
      return `<entry in="00:00:00.000" out="00:00:04.967" producer="producer${index + 1}"></entry>`;
    else
      return `<entry in="00:00:00.000" out="00:00:04.967" producer="producer${clip.id.split("er")[1]}"></entry>`;
  });
  return entries;
}
