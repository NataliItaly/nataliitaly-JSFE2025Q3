import { createElement } from "../utils/createElement";
import { renderWordElement } from "./renderWordElement";
import { getIsGuess } from "../helpers/dragHandlers";
import { updateCheckButton } from "../helpers/updateCheckButton";
import { getCurrentGameRound,  getCurrentRoundWords, getGameRoundCount, getRoundComplete, setGameWord, deleteGameWord } from "../helpers/gameResultState";
import { getGameState, getCurrentSentence } from "../helpers/levelState";

export function renderResultBlock(correctWords: string[]): HTMLElement {
  const resultBlock = createElement({tag: 'div', className: 'game__result'});
  const { sentences } = getGameState();
  const activeIndex = getCurrentSentence();

  for (let i = 0; i < 10; i++) {
    const resultRow = createElement({tag: 'div', id: String(i), className: 'game__result-row'});
    const sentenceData = sentences[i];
    if (sentenceData?.sentence) {
      sentenceData.sentence.split(' ').forEach(word => {
        const wordEl = renderWordElement(word);
        wordEl.classList.add('sentence__word_guess');

        if (sentenceData.guess) {
          wordEl.draggable = false;
          wordEl.classList.add('sentence__word_guess');
        }
        resultRow.append(wordEl)
      });
    }

    if (i !== activeIndex) {
      resultRow.classList.add('locked');
    }

    resultBlock.append(resultRow)
  }

  resultBlock.addEventListener('dragover', (event) => {
    const row = event.target as HTMLElement;
    if (row.classList.contains('game__result-row')) {
      if (getIsGuess()) return;
      if (!row || row.id !== String(activeIndex)) return;
      event.preventDefault(); // to be abble to drop
      row.classList.add('drag-over');
    }
  });

  resultBlock.addEventListener('dragleave', (event) => {
    const row = event.target as HTMLElement;
    if (row.classList.contains('game__result-row')) {
      row.classList.remove('drag-over');
    }
  });

  resultBlock.addEventListener('drop', (event) => {
    event.preventDefault();
    const row = event.target as HTMLElement;
    if (!row || row.id !== String(activeIndex)) return;
    if (row.classList.contains('game__result-row')) {
      row.classList.remove('drag-over');

      // find element by text
      const draggedEl = document.querySelector(`.sentence__word.dragging`) as HTMLElement;
      if (!draggedEl) return;

      row.appendChild(draggedEl);
      setGameWord(draggedEl.textContent);

      // update buttons state
      updateCheckButton(correctWords);
    }
  });


  resultBlock.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;
    const wordElement = target.closest('.sentence__word') as HTMLElement | null;
    if (!wordElement) return;
    const currentIndex: number = getGameRoundCount() - 1;
    if (target.closest(`[id="${currentIndex}"]`)) {
      const isCompleteRound = getRoundComplete()
      if (!wordElement || isCompleteRound) return;

      // the words that was moved to resultBlock
      const returnedWords: HTMLElement[] = [];

      wordElement.classList.remove('sentence__word_selected', 'sentence__word_correct',
        'sentence__word_noncorrect');

        returnedWords.push(target);
        deleteGameWord(target.textContent);

        updateCheckButton(correctWords);

        const sentence = document.getElementById('source-sentence') as HTMLElement | null;
        if (sentence) {
          sentence.append(...returnedWords);
        }
        returnedWords.length = 0;
      }
  });

  return resultBlock;
}
