import createElement from "./createElement.js";
import { GAME, RULES } from "./variables.js";
import setClassicMode from "./setClassicMode.js";
import setRandomMode from "./setRandomMode.js";
import setChaoticMode from "./setChaoticMode.js";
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
    btnSpan.textContent = `${RULES.maxAddNumbers - GAME.wasAdded}`;
    if (GAME.rowsNumber >= RULES.maxRowsNumber) {
      setFailGame();
      return;
    }

    if (GAME.mode === 'classic') {
      setClassicMode();
    }
    if (GAME.mode === 'random') {
      setRandomMode();
    }
    if (GAME.mode === 'chaotic') {
      setChaoticMode();
    }

    if (GAME.wasAdded >= RULES.maxAddNumbers) {
      setTimeout(function() {
        btn.disabled = true;
      }, 400);
    }

    saveCurrentGame();
  });

  return btn;
}