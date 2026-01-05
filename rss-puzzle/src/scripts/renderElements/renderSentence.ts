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

export function renderSentence(obj: Sentence) {
  const randomWordsArr = shuffleArray(obj.textExample.split(' '));

  const sentenceElement = createElement({tag: 'div', className: 'sentence'});
  for (const word of randomWordsArr) {
    const wordElement = createElement({tag: 'span', className: 'sentence__word', text: word});
    sentenceElement.append(wordElement);
  }

  return sentenceElement;
}