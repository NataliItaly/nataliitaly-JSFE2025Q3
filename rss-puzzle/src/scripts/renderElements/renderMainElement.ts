import { createElement } from "../utils/createElement.js";

export function renderMainElement() {
  const main = createElement({tag: 'main', className: 'main', id: 'main'});
  return main;
}