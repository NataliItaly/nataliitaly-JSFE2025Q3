let isGuess = false;

export function setIsGuess(value: boolean) {
  isGuess = value;
}

export function getIsGuess(): boolean {
  return isGuess;
}

export function onDragStart(event: DragEvent) {
  if (isGuess) {
    event.preventDefault();
    return;
  }
  const target = event.currentTarget as HTMLElement;
  const dataTrans = event.dataTransfer;
  if (dataTrans) {
    dataTrans.setData('text/plain', target.textContent);
    dataTrans.effectAllowed = 'move';
  }
  target.classList.add('dragging');
}

export function onDragEnd(event: DragEvent) {
  if (isGuess) return;

  const target = event.currentTarget as HTMLElement;
  target.classList.remove('dragging');
  target.classList.add('sentence__word_selected');
}

export function enableDrag(word: HTMLElement) {
  const elem = word;
  if (elem) {
    elem.draggable = true;
    elem.addEventListener('dragstart', onDragStart);
    elem.addEventListener('dragend', onDragEnd);
  }
}
