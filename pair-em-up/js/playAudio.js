export default function playAudio(file) {
  const audio = new Audio(`./assets/sounds/${file}-sound.mp3`);
  audio.play();
}