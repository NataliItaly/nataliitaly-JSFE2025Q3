import { renderSentence } from "./renderSentence.js";
import { createButtonElement, createElement } from "../utils/createElement.js";
import { Sentence } from "./renderSentence.js";

export async function renderGame() {
  const response = await fetch('./assets/data/wordCollectionLevel1.json');
  const data = await response.json();

  let isGuess = false;
  const round = data.rounds[0];
  if (!round) return;

  const currentData: Sentence = round.words[0];
  if (!currentData) return;

  const sourceBlock = createElement({tag: 'div', className: 'game__source'});
  sourceBlock.append(renderSentence(currentData));
  const resultBlock = createElement({tag: 'div', className: 'game__result'});
  const continueBtn = createButtonElement({className: 'game__continue-btn', id: 'continue-btn', type: 'button', text: 'Continue →;', isDisabled: true});

  const gameContent = document.getElementById('game-content') as HTMLElement | null;
  if (gameContent) {
    gameContent.append(sourceBlock, resultBlock, continueBtn);
  }

  const correctSentence = currentData.textExample;
  const resultWords: string[] = [];
  const returnedWords: HTMLElement[] = [];

  sourceBlock.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;

    if (!target.classList.contains('sentence__word')) return;

    resultBlock.append(target);
    target.classList.add('sentence__word_selected');

    resultWords.push(target.textContent);

    console.log(resultWords)
    console.log('res', resultWords.join(' '));
    console.log('correct', correctSentence)
    // check for correct sentence
    if (resultWords.join(' ') === correctSentence) {
      isGuess = true;

      const continueBtn = document.getElementById('continue-btn') as HTMLButtonElement | null;
      if (continueBtn) {
        continueBtn.disabled = false;
      }
      console.log('Correct');
    }
  });

  resultBlock.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;

    if (!target.classList.contains('sentence__word')) return;

    target.classList.remove('sentence__word_selected');
    returnedWords.push(target);

    if (resultWords.includes(target.textContent)) {
      const indexOfTarget = resultWords.indexOf(target.textContent);
      resultWords.splice(indexOfTarget, 1);
    }

    const sentence = sourceBlock.querySelector('.sentence') as HTMLElement | null;
    if (sentence) {
      sentence.append(...returnedWords);
    }


    returnedWords.length = 0;
  });

  continueBtn.addEventListener('click', function() {
    console.log('continue')
  });

}