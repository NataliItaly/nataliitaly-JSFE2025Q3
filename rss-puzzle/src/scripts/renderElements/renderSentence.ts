import { createElement } from "../utils/createElement.js";
import { renderWordElement } from "./renderWordElement.js";

export interface Sentence {
  audioExample: string;
  textExample: string;
  textExampleTranslate: string;
  id: number;
  word: string;
  wordTranslate: string;
};

export function renderSentence(arr: (string | Node)[]): HTMLElement {
  const sentenceElement = createElement({tag: 'div', className: 'sentence'});
  for (const word of arr) {
    if (typeof word === 'string') {
      const wordElement = renderWordElement(word);
      sentenceElement.append(wordElement);
    }
    sentenceElement.append(word);

  }

  return sentenceElement;
}