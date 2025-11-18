import createElement from "./createElement.js";
import { GAME, RULES } from "./variables.js";
import setClassicMode from "./setClassicMode.js";
import setRandomMode from "./setRandomMode.js";
import setChaoticMode from "./setChaoticMode.js";

export default function addNumbersBtn() {
  const btn = createElement('button', 'grid__add-numbers', 'Add Numbers', [{id: 'add-numbers'}]);
  btn.disabled = true;

  btn.addEventListener('click', function() {
    if (GAME.wasAdded >= RULES.maxAddNumbers) {
      btn.disabled = true;
      return;
    }
    GAME.stage++;
    console.log(GAME.digitsArr)

    if (GAME.mode === 'classic') {
      setClassicMode();
    }
    if (GAME.mode === 'random') {
      setRandomMode();
    }
    if (GAME.mode === 'chaotic') {
      setChaoticMode();
    }
    console.log(GAME.digitsArr)
  });

  return btn;
}