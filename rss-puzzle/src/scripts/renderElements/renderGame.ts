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
import { renderButtonsBlock } from "./renderButtonsBlock";
import { RoundResultWords, getGameRoundCount, setNewGameRound, getCurrentRoundWords, setGameWord, deleteGameWord, setRoundComplete, setRoundWin } from "../helpers/gameResultState";
import { updateCheckButton } from "../helpers/updateCheckButton";

export async function renderGame() {
  const response = await fetch('./assets/data/wordCollectionLevel1.json');
  const data = await response.json();
  const game = data.rounds;

  let isGuess = false;

  // set new game round
  setNewGameRound();
  const currentDataIndex = getGameRoundCount() ? getGameRoundCount() - 1 : 0;
  // current round from data
  const currentRound = game[currentDataIndex];
  if (!currentRound) return;

  let currentQuestionIndex = 0;
  const currentData: Sentence = currentRound.words[currentQuestionIndex];
  if (!currentData) return;

  const correctSentence = currentData.textExample;

  // the words that was moved to resultBlock
  const returnedWords: HTMLElement[] = [];
  const correctWords: string[] = currentData.textExample.split(' ');
  const totalWords: number = correctWords.length;

  const orderedArr = currentData.textExample.split(' ');
  // correct words array with puzzle bg, conserve and not put in DOM
  const originalWordElements: HTMLElement[] = orderedArr.map((word, i, arr) => {
    const wordEl = renderWordElement(word);
    wordEl.dataset.count = String(i);
    if (i === 0) {
      wordEl.dataset.position = 'first';
    }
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

  const resultBlock = renderResultBlock(totalWords);
  const buttonsBlock = renderButtonsBlock();
  const hintsBlock = renderHintsBlock(currentData.textExampleTranslate);
  const audioBlock = renderAudioBlock(currentData.audioExample);

  const gameContent = document.getElementById('game-content') as HTMLElement | null;
  if (gameContent) {
    gameContent.append(audioBlock, hintsBlock, sourceBlock, resultBlock, buttonsBlock);
  }

  // apply background for word elements after they appeared in DOM
  applyWordsBackground(randomWordsSentence);

  sourceBlock.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;
    const wordElement = target.closest('.sentence__word') as HTMLElement | null;

    if (!wordElement) return;

    const resultRows = document.querySelectorAll('.game__result-row');
    resultRows.forEach(row => {
      const element = row as HTMLElement;
      if (Number(element.id) === currentDataIndex) {
        element.append(wordElement);
      }
    });

    wordElement.classList.add('sentence__word_selected');

    setGameWord(wordElement.textContent);
    updateCheckButton(totalWords);
  });

  resultBlock.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;
    const wordElement = target.closest('.sentence__word') as HTMLElement | null;
    if (!wordElement || isGuess) return;

    wordElement.classList.remove('sentence__word_selected', 'sentence__word_correct',
        'sentence__word_noncorrect');

    returnedWords.push(target);
    deleteGameWord(target.textContent);

    updateCheckButton(totalWords);

    const sentence = sourceBlock.querySelector('.sentence') as HTMLElement | null;
    if (sentence) {
      sentence.append(...returnedWords);
    }
    returnedWords.length = 0;
  });

  sourceBlock.addEventListener('dragover', (event) => {
    event.preventDefault(); // to be abble to drop
    if (isGuess) return;
    sourceBlock.classList.add('drag-over');
  });

  sourceBlock.addEventListener('dragleave', () => {
    sourceBlock.classList.remove('drag-over');
  });

  sourceBlock.addEventListener('drop', (event) => {
    event.preventDefault();
    sourceBlock.classList.remove('drag-over');

    const wordText = event.dataTransfer?.getData('text/plain');
    if (!wordText) return;

    // find element by text
    const draggedEl = document.querySelector(`.sentence__word.dragging`) as HTMLElement;
    if (!draggedEl) return;

    sourceBlock.appendChild(draggedEl);

    // update state
    updateCheckButton(totalWords);
  });


  const checkBtn = document.getElementById('check-btn') as HTMLButtonElement |  null;
  if (checkBtn) {
    checkBtn.addEventListener('click', function() {
      if (isGuess) {
        console.log('Go to next round');
        return;
      }

      const currentResultSentence  = resultBlock.querySelector(`[id="${currentRound}"]`) as HTMLElement | null;
      if (currentResultSentence) {
        const resultElementsArr: HTMLElement[] = Array.from(currentResultSentence.querySelectorAll('.sentence__word_selected'));
        resultElementsArr.forEach(el => {
          el.classList.remove(
            'sentence__word_correct',
            'sentence__word_noncorrect'
          );
        });

        const resultWords = getCurrentRoundWords();
        for (let i = 0; i < resultWords.length; i++) {
          if (resultWords[i] === correctWords[i]) {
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
      }
    });
  }

  const autoCompleteBtn = document.getElementById('autocomplete-btn') as HTMLButtonElement | null;
  if (autoCompleteBtn) {
    autoCompleteBtn.addEventListener('click', function() {
      // update current round game state
      correctWords.forEach(word => setGameWord(word));
      setRoundComplete();
      setRoundWin(false);

      // update UI
      sourceBlock.innerHTML = '';
      const currentRound: number = getGameRoundCount() - 1;
      const currentResultSentence  = resultBlock.querySelector(`[id="${currentRound}"]`) as HTMLElement | null;
      if (currentResultSentence) {
        currentResultSentence.innerHTML = '';
        const autocompleteWordElements = originalWordElements.map(el => el.cloneNode(true) as HTMLElement);
        const autocompleteSentence = renderSentence(autocompleteWordElements);
        currentResultSentence.append(autocompleteSentence);

        autocompleteWordElements.forEach((word: HTMLElement) => {
          word.removeEventListener('dragstart', onDragStart);
          word.removeEventListener('dragend', onDragEnd);
          word.draggable = false;
          word.classList.add('sentence__word_guess')
        });
        applyWordsBackground(autocompleteSentence);
      }

      // allow all hints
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

      // set isGuess state to true
      isGuess = true;
      setIsGuess(true);

      // set button text to continue
      updateCheckButton(totalWords);
    });
  }
}

