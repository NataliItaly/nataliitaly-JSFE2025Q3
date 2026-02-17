import { isSoundOff } from "./createSettings.js";

export default function playAudio(file) {
  if (isSoundOff) return;

  const audio = new Audio(`./assets/sounds/${file}-sound.mp3`);
  audio.play();
}