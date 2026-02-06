import { createElement } from "../utils/createElements";
import { userList } from "./userList";
import { getActiveUsers } from "../states/activeUsersState";
import {user} from "./user";

export async function usersBlock(): Promise<HTMLElement> {
  const usersBlock = createElement({tag: 'div', className: 'users', id: 'users-block'});
  const usersHeader = createElement({tag: 'div', className: 'users__header', id: 'users-header'});
  const searchInp = createElement({tag: 'input', className: 'users__input', id: 'users-search-input', attributes: {type: 'search'}});
  const searchResult = createElement({tag: 'p', className: 'users__search-result', id: 'search-result'});
  usersHeader.append(searchInp, searchResult);

  searchInp.addEventListener('search', function() {
    const searchStr = searchInp.value.trim().toLowerCase();
    if (!searchStr) return;

    const filteredUsers = getActiveUsers().filter(user => user.login.toLowerCase().includes(searchStr));
    if (filteredUsers.length === 0) {
      searchResult.textContent = 'Nobody is found, try again';
    } else {
      searchResult.textContent = `Found ${filteredUsers.length} users`;

      const userListEl = document.getElementById('user-list') as HTMLUListElement | null;
      if (userListEl) {
        userListEl.innerHTML = '';
        filteredUsers.forEach(u => {
          const userEl = user(u);
          userListEl.append(userEl);
        });
      }
    }
  });

  const userListEl = await userList();
  usersBlock.append(usersHeader, userListEl);

  return usersBlock;
}