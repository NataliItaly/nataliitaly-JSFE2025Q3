let gameContent: HTMLElement | null = null;

export function initGameRoot() {
  gameContent = document.getElementById('game-content');
  if (!gameContent) {
    throw new Error('game-content not found');
  }
}

export function getGameContent(): HTMLElement {
  if (!gameContent) {
    throw new Error('game-content not initialized');
  }
  return gameContent;
}