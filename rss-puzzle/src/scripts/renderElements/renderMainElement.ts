import { createElement } from "../utils/createElement";

export function renderMainElement() {
  const main = createElement({tag: 'main', className: 'main', id: 'main'});
  return main;
}