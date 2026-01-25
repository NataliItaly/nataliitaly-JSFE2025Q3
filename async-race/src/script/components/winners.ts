import { createElement } from "../utils/createElement";

export function winners() {
  const winners = createElement({tag: 'div', className: 'winners', id: 'winners'});
  const winnersTitle = createElement({tag: 'h1', className: 'winners__title', id: 'winners-title', text: 'Winners'});
  winners.append(winnersTitle);

  return winners;
}