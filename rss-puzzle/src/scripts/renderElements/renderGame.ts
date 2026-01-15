import { renderSentence } from "./renderSentence";
import { createButtonElement, createElement } from "../utils/createElement";
import { Sentence } from "./renderSentence";
import { applyWordsBackground } from "../utils/applyWordsBackground";
import { shuffleArray } from "../utils/shuffleArray";
import { setIsGuess, onDragStart, onDragEnd, enableDrag } from "../helpers/dragHandlers";
import { renderAudioBlock } from "./renderAudioBlock";
import { setAudioAllowed } from "../helpers/audioState";
import { renderHintsBlock } from "./renderHintsBlock";
import { setHint, setHintAllowed } from "../helpers/hintsState";
import { renderWordElement } from "./renderWordElement";
import { renderResultBlock } from "./renderResultBlock";
import { words } from "lodash";

interface RoundResultWords {
  round: number;
  words: string[];
}

export async function renderGame() {
  const response = await fetch('./assets/data/wordCollectionLevel1.json');
  const data = await response.json();

  let isGuess = false;
  const game = data.rounds;
  let currentRound = 0;
  const round = game[currentRound];
  if (!round) return;

  const currentData: Sentence = round.words[0];
  if (!currentData) return;

  /* let img = 'hint-bg.jpg';
  let bg = `./assets/images/puzzle-images/${img}`; */

  const orderedArr = currentData.textExample.split(' ');
  // correct words array with puzzle bg, conserve and not put in DOM
  const originalWordElements: HTMLElement[] = orderedArr.map((word, i, arr) => {
    const wordEl = renderWordElement(word);
    wordEl.dataset.count = String(i);
    if (i === arr.length - 1) {
      wordEl.dataset.position = 'last';
    }
    wordEl.style.zIndex = String((arr.length - 1 - Number(wordEl.dataset.count)) * 10);
    return wordEl;
  });
  console.log(originalWordElements);

  // shuffled sentence for show to user
  const shuffledWordElements = shuffleArray(originalWordElements.map(el => el.cloneNode(true) as HTMLElement));
  shuffledWordElements.forEach(enableDrag);
  const randomWordsSentence = renderSentence(shuffledWordElements);
  console.log('randomWordsSentence', randomWordsSentence)

  const sourceBlock = createElement({tag: 'div', className: 'game__source'});
  sourceBlock.append(randomWordsSentence);

  const resultBlock = renderResultBlock();
  const buttonsBlock = createElement({tag: 'div', className: 'game__buttons'});
  const checkBtn = createButtonElement({className: 'game__check-btn', id: 'check-btn', type: 'button', text: 'Check'});
  const autoCompleteBtn = createButtonElement({className: 'game__autocomplete-btn', id: 'autocomplete-btn', type: 'button', text: 'Autocomplete'});
  buttonsBlock.append(checkBtn, autoCompleteBtn);

  const hintsBlock = renderHintsBlock(currentData.textExampleTranslate);
  const audioBlock = renderAudioBlock(currentData.audioExample);

  const gameContent = document.getElementById('game-content') as HTMLElement | null;
  if (gameContent) {
    gameContent.append(audioBlock, hintsBlock, sourceBlock, resultBlock, buttonsBlock);
  }

  // apply background for word elements after they appeared in DOM
  applyWordsBackground(randomWordsSentence);

  const correctSentence = currentData.textExample;
  const resultWords: RoundResultWords[] = [];
  const returnedWords: HTMLElement[] = [];
  const totalWords = currentData.textExample.split(' ').length;


  sourceBlock.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;
    const wordElement = target.closest('.sentence__word') as HTMLElement | null;

    if (!wordElement) return;

    const resultRows = document.querySelectorAll('.game__result-row');
    resultRows.forEach(row => {
      const element = row as HTMLElement;
      if (Number(element.id) === currentRound) {
        element.append(wordElement);
      }
    });

    wordElement.classList.add('sentence__word_selected');

    if (resultWords[currentRound]) {
      resultWords[currentRound].words.push(wordElement.textContent);
    } else {
      const current: RoundResultWords = {round: currentRound, words: []}
      current.words.push(wordElement.textContent);
      resultWords.push(current);
    }

    updateCheckButton();
  });

  resultBlock.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;
    const wordElement = target.closest('.sentence__word') as HTMLElement | null;
    if (!wordElement || isGuess) return;

    wordElement.classList.remove('sentence__word_selected', 'sentence__word_correct',
        'sentence__word_noncorrect');

    returnedWords.push(target);

    if (resultWords[currentRound]?.words.includes(wordElement.textContent)) {
      const indexOfTarget = resultWords[currentRound]?.words.indexOf(wordElement.textContent);
      resultWords.splice(indexOfTarget, 1);

      updateCheckButton();
    }

    const sentence = sourceBlock.querySelector('.sentence') as HTMLElement | null;
    if (sentence) {
      sentence.append(...returnedWords);
    }
    returnedWords.length = 0;
  });

  [sourceBlock, resultBlock].forEach(block => {
    block.addEventListener('dragover', (event) => {
      event.preventDefault(); // to be abble to drop
      if (isGuess) return;
      block.classList.add('drag-over');
    });

    block.addEventListener('dragleave', () => {
      block.classList.remove('drag-over');
    });

    block.addEventListener('drop', (event) => {
      event.preventDefault();
      block.classList.remove('drag-over');

      const wordText = event.dataTransfer?.getData('text/plain');
      if (!wordText) return;

      // find element by text
      const draggedEl = document.querySelector(`.sentence__word.dragging`) as HTMLElement;
      if (!draggedEl) return;

      block.appendChild(draggedEl);

      // update state
      syncResultWords();
      updateCheckButton();
    });
  });

  resultBlock.addEventListener('dragover', (event) => event.preventDefault());

  resultBlock.addEventListener('drop', (event) => {
    event.preventDefault();

    const draggedEl = document.querySelector('.dragging') as HTMLElement;
    if (!draggedEl || isGuess) return;

    const target = event.target as HTMLElement;
    if (target.classList.contains('sentence__word') && target !== draggedEl) {
      resultBlock.insertBefore(draggedEl, target);

      // Upodate resultWords order
      resultWords.length = 0;

      const currentRow = Array.from(resultBlock.children)[currentRound] as HTMLElement;
      if (resultWords[currentRound]) {
        Array.from(currentRow.children).forEach(child => {
          if (resultWords[currentRound]) {
            resultWords[currentRound].words.push((child as HTMLElement).textContent || '');
          }
        });
      }

      updateCheckButton();
    }
  });


  checkBtn.addEventListener('click', function() {
    if (isGuess) {
      console.log('Go to next round');
      return;
    }
    const correctedArr: string[] = correctSentence.split(' ');
    console.log('correct', correctedArr)
    console.log('result', resultWords)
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

    // check if the sentence is correct
    if (resultElementsArr.every((el: HTMLElement) => el.classList.contains('sentence__word_correct'))) {
      isGuess = true;
      setIsGuess(true);
      checkBtn.textContent = 'Continue';
      checkBtn.classList.add('game__check-btn_guess');
      isGuess = true;
      resultWords.length = 0;

      setAudioAllowed(true);
      const audioBtn = document.getElementById('audio-btn') as HTMLButtonElement | null;
      if (audioBtn) {
        audioBtn.classList.remove('game__audio-btn_hidden');
      }
      const audioToggle = document.getElementById('audio-toggle') as HTMLButtonElement | null;
      if (audioToggle) {
        audioToggle.textContent = '⊘';
      }

      setHintAllowed(true);
      setHint(true);
      const hintText = document.getElementById('hint-text') as HTMLButtonElement | null;
      if (hintText) {
        hintText.classList.add('game__hint-text_visible');
      }
      const hintBtn = document.getElementById('hint-btn') as HTMLButtonElement | null;
      if (hintBtn) {
        hintBtn.textContent = 'Hide a Hint';
        hintBtn.disabled = false;
      }

      resultElementsArr.forEach(el => {
        el.removeEventListener('dragstart', onDragStart);
        el.removeEventListener('dragend', onDragEnd);
        el.draggable = false;
        el.classList.add('sentence__word_guess');
      });
    }
  });

  autoCompleteBtn.addEventListener('click', function() {
    resultBlock.innerHTML = '';
    sourceBlock.innerHTML = '';
    resultWords.length = 0;

    setAudioAllowed(true);
    const audioBtn = document.getElementById('audio-btn') as HTMLButtonElement | null;
    if (audioBtn) {
      audioBtn.classList.remove('game__audio-btn_hidden');
    }
    const audioToggle = document.getElementById('audio-toggle') as HTMLButtonElement | null;
    if (audioToggle) {
      audioToggle.textContent = '⊘';
    }

    setHintAllowed(true);
    setHint(true);
    const hintText = document.getElementById('hint-text') as HTMLButtonElement | null;
    if (hintText) {
      hintText.classList.add('game__hint-text_visible');
    }
    const hintBtn = document.getElementById('hint-btn') as HTMLButtonElement | null;
    if (hintBtn) {
      hintBtn.textContent = 'Hide a Hint';
      hintBtn.disabled = false;
    }

    const autocompleteWordElements = originalWordElements.map(el => el.cloneNode(true) as HTMLElement);
    const autocompleteSentence = renderSentence(autocompleteWordElements);
    resultBlock.append(autocompleteSentence);

    autocompleteWordElements.forEach((word: HTMLElement) => {
      word.removeEventListener('dragstart', onDragStart);
      word.removeEventListener('dragend', onDragEnd);
      word.draggable = false;
      word.classList.add('sentence__word_guess')
    });
    applyWordsBackground(autocompleteSentence);


    isGuess = true;
    setIsGuess(true);
    checkBtn.textContent = 'Continue';
    checkBtn.classList.add('game__check-btn_visible', 'game__check-btn_guess')
    autoCompleteBtn.classList.add('game__autocomplete-btn_hidden');
  });

  function updateCheckButton() {
    if (resultWords.length === totalWords) {
      checkBtn.classList.add('game__check-btn_visible');
      autoCompleteBtn.classList.add('game__autocomplete-btn_hidden');
    } else {
      checkBtn.classList.remove('game__check-btn_visible');
    }
  }

  function syncResultWords() {
    resultWords.length = 0;
    Array.from(resultBlock.querySelectorAll('.sentence__word'))
      .forEach(word => {
        resultWords[currentRound]?.words.push(word.textContent || '');
    });
  }

  function snapWord(wordEl: HTMLElement, targetEl: HTMLElement) {
    const targetRect = targetEl.getBoundingClientRect();
    wordEl.style.position = 'absolute';
    wordEl.style.left = `${targetRect.left}px`;
    wordEl.style.top = `${targetRect.top}px`;
    wordEl.classList.add('snap');
  }
}

