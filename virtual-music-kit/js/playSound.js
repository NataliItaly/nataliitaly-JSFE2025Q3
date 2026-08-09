import setPlaybackState from "./setPlaybackState.js";

export default function playSound(soundFile) {
  const audio = new Audio(soundFile);
  audio.play();
  return audio;
}