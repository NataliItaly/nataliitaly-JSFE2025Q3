import { createElement } from "../utils/createElements";
import { user } from "./user";
import { fetchActiveUsers } from "../auth/fetchActiveUsers";
import { type ActiveUser, getActiveUsers, setActiveUsers } from "../states/activeUsersState";
import { getUsers } from "../states/usersState";
import { getUser } from "../states/userState";

export async function userList(): Promise<HTMLUListElement> {
  const userList = createElement({tag: 'ul', className: 'user-list', id: 'user-list'});

  const users = getUsers();
  const currentUser = getUser();
  users.forEach(u => {
    if (currentUser && u.id !== currentUser.id) {
      const userEl = user(u);
      userEl.classList.remove('user-item_choosen');
      userList.append(userEl);
    }
  });

  return userList;
}