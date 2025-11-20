import createElement from "./createElement.js";

export default function createHintElement() {
  const hint = createElement('div', 'hint', ' available pairs');
  const hintSpan = createElement('span', 'hint__span', '0', [ {id: 'hint-pairs-count'}]);
  hint.prepend(hintSpan);
  return hint;
}