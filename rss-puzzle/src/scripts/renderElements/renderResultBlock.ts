import { createElement } from "../utils/createElement";
import { setIsGuess, getIsGuess } from "../helpers/dragHandlers";
//import { syncResultWords } from "../utils/syncResultWord";
import { updateCheckButton } from "../helpers/updateCheckButton";
import { setGameWord } from "../helpers/gameResultState";

export function renderResultBlock(totalWords: number): HTMLElement {
  const resultBlock = createElement({tag: 'div', className: 'game__result'});
  for (let i = 0; i < 10; i++) {
    const resultRow = createElement({tag: 'div', id: String(i), className: 'game__result-row'});
    resultBlock.append(resultRow)
  }

  resultBlock.addEventListener('dragover', (event) => {
    const block = event.target as HTMLElement;
    if (block.classList.contains('game__result-row')) {
      event.preventDefault(); // to be abble to drop
      if (getIsGuess()) return;
        block.classList.add('drag-over');
    }
  });

  resultBlock.addEventListener('dragleave', (event) => {
    const block = event.target as HTMLElement;
    if (block.classList.contains('game__result-row')) {
      block.classList.remove('drag-over');
    }
  });

  resultBlock.addEventListener('drop', (event) => {
    const block = event.target as HTMLElement;
    if (block.classList.contains('game__result-row')) {
      event.preventDefault();
      block.classList.remove('drag-over');

      const wordText = event.dataTransfer?.getData('text/plain');
      if (!wordText) return;

      // find element by text
      const draggedEl = document.querySelector(`.sentence__word.dragging`) as HTMLElement;
      if (!draggedEl) return;

      block.appendChild(draggedEl);
      setGameWord(draggedEl.textContent);

      // update state
      updateCheckButton(totalWords);
    }
  });

  resultBlock.addEventListener('dragover', (event) => event.preventDefault());

 /*  resultBlock.addEventListener('drop', (event) => {
    event.preventDefault();

    const draggedEl = document.querySelector('.dragging') as HTMLElement;
    if (!draggedEl || getIsGuess()) return;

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

      updateCheckButton(totalWords);
    }
  }); */

  return resultBlock;
}