import { createElement, createButtonElement } from "./createElement.js";

export function renderStartScreen() {
  const startScreen = createElement({tag: 'section', className: 'start', id: 'start'});
  const startContent = createElement({tag: 'div', className: 'start__content', id: 'start-content'});
  const startTitle = createElement({tag: 'h1', className: 'start__title', text: 'RSS Puzzle Game'});
  const startDescription = createElement({tag: 'div', className: 'start__description', text: `Click on words, collect phrases. Words can be drag and drop. Select tooltips
    in the menu.`});


  startContent.append(startTitle, startDescription);
  startScreen.append(startContent);

  return startScreen;
}