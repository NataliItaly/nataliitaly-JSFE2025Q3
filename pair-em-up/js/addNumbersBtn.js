import createElement from "./createElement.js";
import { GAME, RULES } from "./variables.js";
import resetToNullPrevState from "./resetToNullPrevState.js";
import renderGame from "./renderGame.js";
import setFailGame from "./setFailGame.js";
import saveCurrentGame from "./saveCurrentGame.js";

export default function addNumbersBtn() {
  const btn = createElement('button', 'tools__btn', 'Add Numbers ', [{id: 'add-numbers'}]);
  const btnSpan = createElement('span', 'tools__btn-span', `${RULES.maxAddNumbers - GAME.wasAdded}`, [{id: 'added-count'}]);
  btn.append(btnSpan);
  btn.disabled = true;

  btn.addEventListener('click', function() {
    GAME.stage++;
    GAME.wasAdded++;
    GAME.rowsNumber *= 2;

    // delete all previous states
    resetToNullPrevState();
    // save now state
    const prevState = structuredClone(GAME.digitsArr);
    GAME.state.added = {prevStep: prevState};

    btnSpan.textContent = `${RULES.maxAddNumbers - GAME.wasAdded}`;
    if (GAME.rowsNumber >= RULES.maxRowsNumber) {
      setFailGame();
      return;
    }

    renderGame();

    if (GAME.wasAdded >= RULES.maxAddNumbers) {
      setTimeout(function() {
        btn.disabled = true;
      }, 400);
    }

    saveCurrentGame();
  });

  return btn;
}