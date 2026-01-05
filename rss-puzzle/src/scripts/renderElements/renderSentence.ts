import {shuffleArray} from "../utils/shuffleArray.js";
import { createElement } from "../utils/createElement.js";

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
    sentenceElement.append(wordElement);
  }

  return sentenceElement;
}