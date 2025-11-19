import { GAME, RULES } from "./variables.js";
import resetGameStep from "./resetGameStep.js";
import playAudio from "./playAudio.js";
import setWinGame from "./setWinGame.js";
import resetToNullPrevState from "./resetToNullPrevState.js";

export default function updateSuccessStep(el1, el2) {
  // delete all previous states
  resetToNullPrevState();
  const prevState = structuredClone(GAME.digitsArr);
  GAME.state.deleted = {prevStep: prevState};

  resetGameStep();

  GAME.digitsArr[el1.dataset.num] = ''
  GAME.digitsArr[el2.dataset.num] = '';

  el1.classList.add('pair');
  el2.classList.add('pair');

  setTimeout(function() {
    playAudio('pair');
    el1.classList.remove('pair');
    el2.classList.remove('pair');
    el1.classList.remove('grid__cell--active');
    el2.classList.remove('grid__cell--active');
    el1.textContent = '';
    el2.textContent = '';
  }, 400);

  el1.dataset.value = '';
  el2.dataset.value = '';

  const scoreElement = document.getElementById('score');

  setTimeout(function() {
    scoreElement.textContent = GAME.score;
    scoreElement.classList.add('result__current--active');
    setTimeout(function() {
      scoreElement.classList.remove('result__current--active');
      playAudio('score');

      if (GAME.score >= RULES.maxScore) {
        setWinGame();
      }
    }, 400)

  }, 1000);
}