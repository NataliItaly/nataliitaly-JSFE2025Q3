import { createButtonElement, createElement } from "../utils/createElement";
import { setGameWord, setRoundWin, getGameRoundCount, getCurrentRoundWords, gameResult } from "../helpers/gameResultState";
import { completeRoundHandler } from "../helpers/completeRoundHandler";
import { renderSentence } from "./renderSentence";
import { applyWordsBackground } from "../utils/applyWordsBackground";
import { onDragStart, onDragEnd } from "../helpers/dragHandlers";
import { getCurrentLevel, getCurrentRound, setCurrentLevel, setCurrentRound, getCurrentSentence, setCurrentSentence, addNewSentence, getGameState } from "../helpers/levelState";
import { renderGame } from "./renderGame";

export function renderButtonsBlock(correctWords: string[], originalWordElements: HTMLElement[], roundsCount: number): HTMLElement {
  const buttonsBlock = createElement({tag: 'div', className: 'game__buttons'});
  const checkBtn = createButtonElement({className: 'game__check-btn', id: 'check-btn', type: 'button', text: 'Check'});
  checkBtn.addEventListener('click', function() {
    const currentRound = getGameRoundCount();
    const currentResultSentence  = document.querySelector(`[id="${currentRound - 1}"]`) as HTMLElement | null;
    //console.log(currentResultSentence)
    if (currentResultSentence) {
      const resultElementsArr: HTMLElement[] = Array.from(currentResultSentence.querySelectorAll('.sentence__word_selected'));
      //console.log('resultElementsArr', resultElementsArr)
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
        completeRoundHandler();

         // update UI
      const currentRound: number = getGameRoundCount() - 1;
      const currentResultSentence  = document.querySelector(`[id="${currentRound}"]`) as HTMLElement | null;
      if (currentResultSentence) {
        currentResultSentence.innerHTML = '';
        const autocompleteWordElements = originalWordElements.map(el => el.cloneNode(true) as HTMLElement);
        const autocompleteSentence = renderSentence(autocompleteWordElements);
        currentResultSentence.append(autocompleteSentence);
      }
        resultElementsArr.forEach(el => {
          el.removeEventListener('dragstart', onDragStart);
          el.removeEventListener('dragend', onDragEnd);
          el.draggable = false;
          el.classList.add('sentence__word_guess');
        });

        addNewSentence(true, correctWords.join(' '));
        console.log(getGameState());
      }
    }
  });

  const autoCompleteBtn = createButtonElement({className: 'game__autocomplete-btn', id: 'autocomplete-btn', type: 'button', text: 'Autocomplete'});
  autoCompleteBtn.addEventListener('click', function() {
    addNewSentence(false, correctWords.join(' '));

      // update current round game state
      correctWords.forEach(word => setGameWord(word));

      setRoundWin(false);

      completeRoundHandler();

      // update UI
      const currentRound: number = getGameRoundCount() - 1;
      const currentResultSentence  = document.querySelector(`[id="${currentRound}"]`) as HTMLElement | null;
      if (currentResultSentence) {
        currentResultSentence.innerHTML = '';
        const autocompleteWordElements = originalWordElements.map(el => el.cloneNode(true) as HTMLElement);
        const autocompleteSentence = renderSentence(autocompleteWordElements);
        //autocompleteWordElements.forEach(el => currentResultSentence.append(el))
        currentResultSentence.append(autocompleteSentence);

        autocompleteWordElements.forEach((word: HTMLElement) => {
          word.removeEventListener('dragstart', onDragStart);
          word.removeEventListener('dragend', onDragEnd);
          word.draggable = false;
          word.classList.add('sentence__word_guess');
        });
        applyWordsBackground(autocompleteSentence);
      }
      console.log(getGameState())

      //updateCheckButton(correctWords);
    });

  const continueBtn = createButtonElement({className: 'game__continue-btn', id: 'continue-btn', type: 'button', text: 'Continue'});
  continueBtn.addEventListener('click', async function() {
    const nextSentence = getCurrentSentence() + 1;

    if (nextSentence <= 10) {
      setCurrentSentence(nextSentence);
    }

    await renderGame();
  });

  const nextRoundBtn = createButtonElement({className: 'game__next-round-btn', id: 'next-round-btn', type: 'button', text: 'Next Round'});
  nextRoundBtn.addEventListener('clic', async function() {
    const nextRound = getCurrentRound() + 1;
    setCurrentRound(nextRound);
    setCurrentSentence(0);

    await renderGame();
  });

  buttonsBlock.append(checkBtn, autoCompleteBtn, continueBtn);

  return buttonsBlock;
}