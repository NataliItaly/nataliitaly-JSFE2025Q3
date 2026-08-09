import { createElement } from '../utils/createElement';
import { onDragStart, onDragEnd } from '../helpers/dragHandlers';

export function renderWordElement(word: string): HTMLElement {
  const wordElement = createElement({
    tag: 'div',
    className: 'sentence__word',
    text: word,
  });
  const wordInner = createElement({
    tag: 'span',
    className: 'sentence__word-inner',
  });
  wordElement.append(wordInner);

  wordElement.draggable = true;
  wordElement.addEventListener('dragstart', onDragStart);
  wordElement.addEventListener('dragend', onDragEnd);

  return wordElement;
}
