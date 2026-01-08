import { createElement } from "../utils/createElement.js";
import { onDragStart, onDragEnd } from "../helpers/dragHandlers.js";

export function renderWordElement(word: string): HTMLElement {
  const wordElement = createElement({tag: 'div', className: 'sentence__word', text: word});
  const wordInner = createElement({tag: 'span', className: 'sentence__word-inner', text: word});
  wordElement.append(wordInner);

  wordElement.draggable = true;
  wordElement.addEventListener('dragstart', onDragStart);
  wordElement.addEventListener('dragend', onDragEnd);

  return wordElement;
}