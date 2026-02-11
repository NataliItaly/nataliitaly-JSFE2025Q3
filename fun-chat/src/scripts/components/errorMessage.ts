import { createElement } from "../utils/createElements";

export function errorMessage() {
  const errorMes = createElement({tag: 'div', className: 'error', id: 'error'});
  return errorMes;
}