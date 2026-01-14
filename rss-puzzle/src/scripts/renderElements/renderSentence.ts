import { createElement } from "../utils/createElement";
import { renderWordElement } from "./renderWordElement";

export interface Sentence {
  audioExample: string;
  textExample: string;
  textExampleTranslate: string;
  id: number;
  word: string;
  wordTranslate: string;
};

export function renderSentence(arr: HTMLElement[]): HTMLElement {
  const sentenceElement = createElement({tag: 'div', className: 'sentence'});
  for (const word of arr) {
    sentenceElement.append(word);
  }

  return sentenceElement;
}