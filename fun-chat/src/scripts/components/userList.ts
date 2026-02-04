import { createElement } from "../utils/createElements";
import { user } from "./user";

export function userList(): HTMLUListElement {
  const userList = createElement({tag: 'ul', className: 'user-list', id: 'user-list'});
  const userEl = user();
  userList.append(userEl);

  return userList;
}