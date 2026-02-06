import { createElement } from "../utils/createElements";
import { user } from "./user";
import { type ActiveUser, mockUsers, fetchActiveUsers } from "../auth/fetchActiveUsers";

export async function userList(): Promise<HTMLUListElement> {
  const userList = createElement({tag: 'ul', className: 'user-list', id: 'user-list'});

  try {
    const users: ActiveUser[] = await fetchActiveUsers();
    const finalUsers = [...mockUsers, ...users]
    console.log('users', users)
    finalUsers.forEach(u => {
      const userEl = user(u);
      userList.append(userEl);
    });
  } catch(err) {
    console.error('Failed to fetch users:', err);
    userList.textContent = 'Failed to load users';
  }

  return userList;
}