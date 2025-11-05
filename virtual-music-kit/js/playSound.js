import setPlaybackState from "./setPlaybackState.js";

export default function playSound(soundFile) {
  setPlaybackState(true);

  const audio = new Audio(soundFile);
  audio.play();

  audio.addEventListener('ended', () => {
    setPlaybackState(false); // восстановить после завершения
  });
  return audio;
}