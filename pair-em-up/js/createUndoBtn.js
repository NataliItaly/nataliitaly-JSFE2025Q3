import createElement from "./createElement.js";
import { GAME, RULES } from "./variables.js";
import saveCurrentGame from "./saveCurrentGame.js";
import resetToNullPrevState from "./resetToNullPrevState.js";
import renderGame from "./renderGame.js";

export default function createUndoBtn() {
  const btn = createElement('button', 'tools__btn', 'Undo Step ', [{id: 'undo-btn'}]);
  btn.disabled = true;

  btn.addEventListener('click', function() {
    if (!GAME.isPlaying) {
      document.querySelectorAll('.grid__cell').forEach(cell => cell.classList.add('grid__cell--disabled'));
    }
    GAME.isUndoing = true;

    const prevState = Object.entries(GAME.state).find(el => el[1] !== null);
    if (!prevState) return;
    console.log('prev digits', GAME.state[prevState[0]].prevStep)
    const prevDigitsArr = GAME.state[prevState[0]].prevStep;
    GAME.digitsArr = prevDigitsArr;

    // reset for add numbers
    if (prevState[0] === 'added') {
      GAME.stage--;
      GAME.wasAdded--;
      GAME.rowsNumber /= 2;
      document.getElementById('added-count').textContent = RULES.maxAddNumbers - GAME.wasAdded;
    }
    if (prevState[0] === 'shuffled') {
      GAME.wasShuffled--;
      document.getElementById('shuffle-count').textContent = RULES.maxShuffle - GAME.wasShuffled;
    }
    if (prevState[0] === 'erased') {
      GAME.wasErased--;
      document.getElementById('erase-count').textContent = RULES.maxEraserCount - GAME.wasErased;
    }

    renderGame();
    GAME.isUndoing = false;
    resetToNullPrevState();
    console.log('now', GAME.digitsArr)
    saveCurrentGame();

  });
  return btn;
}