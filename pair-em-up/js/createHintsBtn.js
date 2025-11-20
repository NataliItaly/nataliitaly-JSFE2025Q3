import { GAME, RULES } from "./variables.js";
import createElement from "./createElement.js";

export default function createHintBtn() {
  const btn = createElement('button', 'tools__btn', 'Show available pairs ', [{id: 'available-pairs'}]);
  const btnSpan = createElement('span', 'tools__btn-span', `${RULES.maxHints - GAME.wasHint}`, [{id: 'hint-count'}]);
  btn.append(btnSpan);
  btn.disabled = true;

  btn.addEventListener('click', function() {});

  return btn;
}