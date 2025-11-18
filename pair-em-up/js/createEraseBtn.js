import { GAME, RULES } from "./variables.js";
import createElement from "./createElement.js";

export default function createEraseBtn() {
  const btn = createElement('button', 'grid__erase-btn', 'Erase Number', [{id: 'erase-number'}]);
  btn.disabled = true;

  btn.addEventListener('click', function() {
    if (GAME.wasErased >= RULES.maxEraserCount) {
      btn.disabled = true;
      return;
    }
    GAME.isErasing = true;
  });

  return btn
}