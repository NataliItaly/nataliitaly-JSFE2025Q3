import createElement from "./createElement.js";
import { GAME } from "./variables.js";
import setClassicMode from "./setClassicMode.js";

export default function addNumbersBtn() {
  const btn = createElement('button', 'grid__add-numbers', 'Add Numbers', [{id: 'add-numbers'}]);
  btn.disabled = true;
  btn.addEventListener('click', function() {
    GAME.stage++;

    if (GAME.mode === 'classic') {
      setClassicMode();
    }
    if (GAME.mode === 'random') {

    }
    if (GAME.mode === 'chaotic') {

    }
  });

  return btn;
}