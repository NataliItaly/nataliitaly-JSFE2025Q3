import { renderSentence } from "./renderSentence.js";
import { createButtonElement, createElement } from "../utils/createElement.js";
import { Sentence } from "./renderSentence.js";
import { shuffleArray } from "../utils/shuffleArray.js";
import { setIsGuess, onDragStart, onDragEnd } from "../helpers/dragHandlers.js";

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

  const hintsBlock = createElement({tag: 'div', className: 'game__hint'});
  const hintToggle = createButtonElement({className: 'button_tool game__hint-toggle', id: 'hint-toggle', type: 'button', text: '✔'});
  hintToggle.title = 'Toggle Hint';
  const hintBtn = createButtonElement({className: 'game__hint-btn', id: 'hint-btn', type: 'button', text: 'Get a Hint', isDisabled: true});
  const hintText = createElement({tag: 'p', className: 'game__hint-text', text: currentData.textExampleTranslate});
  hintsBlock.append(hintText, hintBtn, hintToggle);

  // audio
  const audio = new Audio(`assets/${currentData.audioExample}`);
  audio.preload = 'auto';

  let isAudioAllowed = false;
  const audioBlock = createElement({tag: 'div', className: 'game__audio-block'});
  const audioToggle = createButtonElement({className: 'button_tool game__audio-toggle', id: 'audio-toggle', type: 'button', text: '♪'});
  audioToggle.title = 'Toggle Audio';
  const audioBtn = createButtonElement({className: 'button_tool game__audio-btn', id: 'audio-btn', type: 'button', text: '🔈'});
  const audioBtnClass = isAudioAllowed ? '' : 'game__audio-btn_hidden';
  audioBtn.classList.add(audioBtnClass);
  audioBlock.append(audioToggle, audioBtn);

  audioToggle.addEventListener('click', function() {
    if (!isAudioAllowed) {
      audioBtn.classList.remove('game__audio-btn_hidden');
      audioToggle.textContent = '⊘';
    } else {
      audioBtn.classList.add('game__audio-btn_hidden');
      audioToggle.textContent = '♪';
    }
    isAudioAllowed = !isAudioAllowed;
  });

  audioBtn.addEventListener('click', function() {
    if (!isAudioAllowed) return;

    if (audio.paused) {
      audio.currentTime = 0;
      audio.play();
      audioBtn.textContent = '🔇';
      audioBtn.classList.add('game__audio-btn_active')
    } else {
      audio.pause();
      audioBtn.textContent = '🔈';
      audioBtn.classList.remove('game__audio-btn_active')
    }
  });

  audio.addEventListener('ended', () => {
    audioBtn.textContent = '🔈';
    audioBtn.classList.remove('game__audio-btn_active');
  });

  const gameContent = document.getElementById('game-content') as HTMLElement | null;
  if (gameContent) {
    gameContent.append(audioBlock, hintsBlock, sourceBlock, resultBlock, buttonsBlock);
  }

  // ♪ / ⊘

  let isHintAllowed = false;
  hintToggle.addEventListener('click', function() {
    isHintAllowed = !isHintAllowed;
    isHint = false;
    hintText.classList.remove('game__hint-text_visible');
    hintBtn.disabled = !isHintAllowed;
    hintBtn.textContent = isHintAllowed ? 'Get a Hint' : 'Hide';
    hintToggle.textContent = isHintAllowed ? '⊘' : '✔';
  });

  let isHint = false;
  hintBtn.addEventListener('click', function() {
    if (isHintAllowed) {
      hintText.classList.toggle('game__hint-text_visible');
      hintBtn.textContent = isHint ? 'Get a Hint' : 'Hide';
      isHint = !isHint;
    }
  });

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

    if (!target.classList.contains('sentence__word') || isGuess) return;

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
      Array.from(resultBlock.children).forEach(child => {
        resultWords.push((child as HTMLElement).textContent || '');
      });

      updateCheckButton();
    }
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

    // check if the sentence is correct
    if (resultElementsArr.every((el: HTMLElement) => el.classList.contains('sentence__word_correct'))) {
      isGuess = true;
      setIsGuess(true);
      checkBtn.textContent = 'Continue';
      checkBtn.classList.add('game__check-btn_guess');
      isGuess = true;
      resultWords.length = 0;

      isAudioAllowed = true;
      audioBtn.classList.remove('game__audio-btn_hidden');
      audioToggle.textContent = '⊘';

      isHintAllowed = true;
      isHint = true;
      hintText.classList.add('game__hint-text_visible');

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

    isAudioAllowed = true;
    audioBtn.classList.remove('game__audio-btn_hidden');
    audioToggle.textContent = '⊘';

    isHintAllowed = true;
    isHint = true;
    hintText.classList.add('game__hint-text_visible');

    const autocompletedSentence = renderSentence(correctSentence.split(' '));
    resultBlock.append(autocompletedSentence);

    const autocompletedWords: HTMLElement[] = Array.from(autocompletedSentence.querySelectorAll('.sentence__word'));
    autocompletedWords.forEach((word: HTMLElement) => {
      word.removeEventListener('dragstart', onDragStart);
      word.removeEventListener('dragend', onDragEnd);
      word.draggable = false;
      word.classList.add('sentence__word_guess')
    });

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
        resultWords.push(word.textContent || '');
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

