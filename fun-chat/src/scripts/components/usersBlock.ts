import { createElement } from "../utils/createElements";
import { userList } from "./userList";

export function usersBlock(): HTMLElement {
  const usersBlock = createElement({tag: 'div', className: 'users__block', id: 'users-block'});
  const searchInp = createElement({tag: 'input', className: 'users__input', id: 'users-search-input', attributes: {type: 'search'}});
  const userListEl = userList();
  usersBlock.append(searchInp, userListEl);

  return usersBlock;
}