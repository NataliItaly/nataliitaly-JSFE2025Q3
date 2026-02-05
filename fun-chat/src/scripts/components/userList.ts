import { createElement } from "../utils/createElements";
import { user } from "./user";
import { fetchActiveUsers } from "../auth/fetchActiveUsers";

export async function userList(): Promise<HTMLUListElement> {
  const userList = createElement({tag: 'ul', className: 'user-list', id: 'user-list'});

  try {
    const users = await fetchActiveUsers();
    console.log('users', users)
    users.forEach(u => {
      const userEl = user();
      userList.append(userEl);
    });
  } catch(err) {
    console.error('Failed to fetch users:', err);
    userList.textContent = 'Failed to load users';
  }

  return userList;
}