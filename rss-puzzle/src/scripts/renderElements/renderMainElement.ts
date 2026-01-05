import { createElement } from "../utils/createElement.js";

export function renderMainElement() {
  const main = createElement({tag: 'main', className: 'main', text: ''});
  return main;
}