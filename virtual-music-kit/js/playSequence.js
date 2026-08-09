import playSound from "./playSound.js";
import setPlaybackState from "./setPlaybackState.js";

export async function playSequence(sequence) {
  setPlaybackState(true);

  for (const soundObj of sequence) {
    const audio = playSound(`./assets/audio/${soundObj.path}.mp3`);
    await new Promise(resolve => audio.addEventListener('ended', resolve));
  }

  setPlaybackState(false);
}
