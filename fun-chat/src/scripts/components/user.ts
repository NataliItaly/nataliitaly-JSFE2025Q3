import { createElement } from "../utils/createElements";

export function user() {
  const user = createElement({tag: 'li', className: 'user-item', id: 'user'});

  return user;
}