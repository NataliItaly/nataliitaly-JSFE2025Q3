import { renderSentence } from "./renderSentence.js";
import { createElement } from "../utils/createElement.js";
import { Sentence } from "./renderSentence.js";

export async function renderGame() {
  const response = await fetch('./assets/data/wordCollectionLevel1.json');
  const data = await response.json();

  const round = data.rounds[0];
  if (!round) return;

  const currentData: Sentence = round.words[0];
  if (!currentData) return;

  const sourceBlock = createElement({tag: 'div', className: 'game__source'});
  sourceBlock.append(renderSentence(currentData));
  sourceBlock.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;

    if (!target.classList.contains('sentence__word')) return;

    resultBlock.append(target);
  });

  const resultBlock = createElement({tag: 'div', className: 'game__result'});

  const gameContent = document.getElementById('game-content') as HTMLElement | null;
  if (gameContent) {
    gameContent.append(sourceBlock, resultBlock);
  }
}