import { GAME, RULES } from "./variables.js";
import createElement from "./createElement.js";
import countAvailableMoves from "./countAvailableMoves.js";

export default function createHintBtn() {
  const btn = createElement('button', 'tools__btn', 'Show available pairs ', [{id: 'available-pairs'}]);
  const btnSpan = createElement('span', 'tools__btn-span', `${RULES.maxHints - GAME.wasHint}`, [{id: 'hint-count'}]);
  btn.append(btnSpan);
  btn.disabled = true;

  btn.addEventListener('click', function() {
    GAME.wasHint++;
    document.getElementById('hint-count').textContent = RULES.maxHints - GAME.wasHint;
    const count = countAvailableMoves();
    document.querySelector('.hint').classList.add('hint--open');
    document.getElementById('hint-pairs-count').textContent = count;
    setTimeout(function() {
      document.querySelector('.hint').classList.remove('hint--open');
    }, 4000);

    if (GAME.wasHint >= RULES.maxHints) {
      setTimeout(function() {
        btn.disabled = true;
      }, 400);
    }
  });

  return btn;
}