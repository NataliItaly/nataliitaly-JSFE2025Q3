import { createElement } from "./createElement.js";

export function renderMainElement() {
  const main = createElement({tag: 'main', className: 'main', text: ''});
  return main;
}