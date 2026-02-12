import { createElement } from '../utils/createElement';

export function renderGameScreen() {
  const gameScreen = createElement({
    tag: 'section',
    className: 'game',
    id: 'game-screen',
  });
  const gameContent = createElement({
    tag: 'div',
    className: 'game__content',
    id: 'game-content',
  });
  const gameTitle = createElement({
    tag: 'h1',
    className: 'game__title',
    text: 'Game',
  });

  gameContent.append(gameTitle);
  gameScreen.append(gameContent);

  return gameScreen;
}
