const titleClips = [];

export const getTitleClipsLength = () => titleClips.length;
export const getTitleClips = () => titleClips;

export function addTitleClip(titleClipObject) {
  titleClips.push(titleClipObject);
}
