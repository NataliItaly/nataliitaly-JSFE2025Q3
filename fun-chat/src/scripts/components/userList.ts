import { createElement } from "../utils/createElements";
import { user } from "./user";
import { fetchActiveUsers } from "../auth/fetchActiveUsers";
import { type ActiveUser, getActiveUsers, setActiveUsers } from "../states/activeUsersState";
import { getUsers } from "../states/usersState";

export async function userList(): Promise<HTMLUListElement> {
  const userList = createElement({tag: 'ul', className: 'user-list', id: 'user-list'});

  const users = getUsers();
  users.forEach(u => {
    const userEl = user(u);
    userList.append(userEl);
  });

  /* try {
    const users: ActiveUser[] = await fetchActiveUsers();
    const finalUsers = [...mockUsers, ...users]
    setActiveUsers(finalUsers);
    console.log('final users', finalUsers)
    finalUsers.forEach(u => {
      const userEl = user(u);
      userList.append(userEl);
    });
  } catch(err) {
    console.error('Failed to fetch users:', err);
    userList.textContent = 'Failed to load users';
  } */

  return userList;
}