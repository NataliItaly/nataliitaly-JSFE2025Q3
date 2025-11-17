import { GAME } from "./variables.js";
import resetGameStep from "./resetGameStep.js";
import playAudio from "./playAudio.js";

export default function updateFailStep(el1, el2) {
  resetGameStep();

  el1.classList.remove('grid__cell--active');
  el2.classList.remove('grid__cell--active');

  playAudio('fail');
}