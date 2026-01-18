import { createElement, createButtonElement } from "../utils/createElement";
import { renderGame } from "./renderGame";
import { renderSettingsBlock } from "./renderSettingsBlock";

export function renderStartScreen() {
  const startScreen = createElement({tag: 'section', className: 'start', id: 'start-screen'});
  const startContent = createElement({tag: 'div', className: 'start__content', id: 'start-content'});
  const startTitle = createElement({tag: 'h1', className: 'start__title', text: 'RSS Puzzle Game'});
  const startDescription = createElement({tag: 'div', className: 'start__description', text: `Click on words, collect phrases. Words can be drag and drop. Select tooltips
    in the menu.`});

  const startButton = createButtonElement({className: 'start__btn', id: 'start-btn', type: 'button', text: 'Start Game', isDisabled: false});
  startButton.addEventListener('click', function() {
    const gameScreen = document.querySelector('#game-screen') as HTMLElement | null;
    if (gameScreen) {
      gameScreen.classList.add('game_active');
    }
    startScreen.classList.remove('start_active');
  });
  startContent.append(startTitle, startDescription, startButton);
  startScreen.append(startContent);

  renderGame();

  return startScreen;
}