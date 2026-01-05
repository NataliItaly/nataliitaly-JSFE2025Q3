import { renderSentence } from "./renderSentence.js";
import { createButtonElement, createElement } from "../utils/createElement.js";
import { Sentence } from "./renderSentence.js";
import { shuffleArray } from "../utils/shuffleArray.js";

export async function renderGame() {
  const response = await fetch('./assets/data/wordCollectionLevel1.json');
  const data = await response.json();

  let isGuess = false;
  const round = data.rounds[0];
  if (!round) return;

  const currentData: Sentence = round.words[0];
  if (!currentData) return;

  const randomWordsArr = shuffleArray(currentData.textExample.split(' '));

  const sourceBlock = createElement({tag: 'div', className: 'game__source'});
  sourceBlock.append(renderSentence(randomWordsArr));

  const resultBlock = createElement({tag: 'div', className: 'game__result'});
  const buttonsBlock = createElement({tag: 'div', className: 'game__buttons'});
  const checkBtn = createButtonElement({className: 'game__check-btn', id: 'check-btn', type: 'button', text: 'Check'});
  const autoCompleteBtn = createButtonElement({className: 'game__autocomplete-btn', id: 'autocomplete-btn', type: 'button', text: 'Autocomplete'});
  buttonsBlock.append(checkBtn, autoCompleteBtn);

  const gameContent = document.getElementById('game-content') as HTMLElement | null;
  if (gameContent) {
    gameContent.append(sourceBlock, resultBlock, buttonsBlock);
  }

  const correctSentence = currentData.textExample;
  const resultWords: string[] = [];
  const returnedWords: HTMLElement[] = [];
  const totalWords = currentData.textExample.split(' ').length;


  sourceBlock.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;

    if (!target.classList.contains('sentence__word')) return;

    resultBlock.append(target);
    target.classList.add('sentence__word_selected');

    resultWords.push(target.textContent);

    updateCheckButton();
  });

  resultBlock.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;

    if (!target.classList.contains('sentence__word')) return;

    target.classList.remove('sentence__word_selected', 'sentence__word_correct',
        'sentence__word_noncorrect');

    returnedWords.push(target);

    if (resultWords.includes(target.textContent)) {
      const indexOfTarget = resultWords.indexOf(target.textContent);
      resultWords.splice(indexOfTarget, 1);

      updateCheckButton();
    }

    const sentence = sourceBlock.querySelector('.sentence') as HTMLElement | null;
    if (sentence) {
      sentence.append(...returnedWords);
    }


    returnedWords.length = 0;
  });

  checkBtn.addEventListener('click', function() {
    if (isGuess) {
      console.log('Go to next round');
        return;
      }
    const correctedArr: string[] = correctSentence.split(' ');
    const resultElementsArr: HTMLElement[] = Array.from(resultBlock.querySelectorAll('.sentence__word_selected'));
    resultElementsArr.forEach(el => {
      el.classList.remove(
        'sentence__word_correct',
        'sentence__word_noncorrect'
      );
    });

    for (let i = 0; i < resultWords.length; i++) {
      if (resultWords[i] === correctedArr[i]) {
        resultElementsArr[i]?.classList.add('sentence__word_correct');
      } else {
        resultElementsArr[i]?.classList.add('sentence__word_noncorrect');
      }
    }

    if (resultElementsArr.every((el: HTMLElement) => el.classList.contains('sentence__word_correct'))) {
      checkBtn.textContent = 'Continue';
      checkBtn.classList.add('game__check-btn_guess');
      isGuess = true;
      resultWords.length = 0;
    }

  });

  autoCompleteBtn.addEventListener('click', function() {
    resultBlock.innerHTML = '';
    sourceBlock.innerHTML = '';
    resultWords.length = 0;

    const autocompletedSentence = renderSentence(correctSentence.split(' '));
    resultBlock.append(autocompletedSentence);
    const autocompletedWords = autocompletedSentence.querySelectorAll('.sentence__word');
    autocompletedWords.forEach(word => word.classList.add('sentence__word_correct'));

    isGuess = true;
    checkBtn.textContent = 'Continue';
    checkBtn.classList.add('game__check-btn_guess');
    autoCompleteBtn.classList.add('game__autocomplete-btn_hidden');
    checkBtn.classList.add('game__check-btn_visible', 'game__check-btn_guess')
  });

  function updateCheckButton() {
    if (resultWords.length === totalWords) {
      checkBtn.classList.add('game__check-btn_visible');
    } else {
      checkBtn.classList.remove('game__check-btn_visible');
    }
  }

}

