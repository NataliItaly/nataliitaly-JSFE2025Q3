import { createElement } from "../utils/createElements";
import { user } from "./user";
import { getUsers } from "../states/usersState";
import { getUser } from "../states/userState";

export async function userList(): Promise<HTMLUListElement> {
  const userList = createElement({tag: 'ul', className: 'user-list', id: 'user-list'});

  const users = getUsers();
  const currentUser = getUser();
  users.forEach(u => {
    if (currentUser && u.id !== currentUser.id) {
      const userEl = user(u);
      userEl.classList.remove('user-item_chosen');
      userList.append(userEl);
    }
  });

  return userList;
}