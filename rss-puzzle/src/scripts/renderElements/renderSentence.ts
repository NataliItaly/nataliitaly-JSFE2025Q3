import { createElement } from "../utils/createElement.js";
import { onDragStart, onDragEnd } from "../helpers/dragHandlers.js";

export interface Sentence {
  audioExample: string;
  textExample: string;
  textExampleTranslate: string;
  id: number;
  word: string;
  wordTranslate: string;
};

export function renderSentence(arr: string[]): HTMLElement {
  const sentenceElement = createElement({tag: 'div', className: 'sentence'});
  for (const word of arr) {
    const wordElement = createElement({tag: 'span', className: 'sentence__word', text: word});
    wordElement.draggable = true;
    sentenceElement.append(wordElement);

    wordElement.addEventListener('dragstart', onDragStart);

    wordElement.addEventListener('dragend', onDragEnd);
  }

  return sentenceElement;
}