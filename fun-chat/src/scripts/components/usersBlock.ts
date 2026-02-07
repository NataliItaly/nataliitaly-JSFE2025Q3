import { createElement } from "../utils/createElements";
import { userList } from "./userList";
import { getActiveUsers } from "../states/activeUsersState";
import {user} from "./user";
import { getUsers } from "../states/usersState";

export async function usersBlock(): Promise<HTMLElement> {
  const usersBlock = createElement({tag: 'div', className: 'users', id: 'users'});
  const usersHeader = createElement({tag: 'div', className: 'users__header', id: 'users-header'});
  const searchInp = createElement({tag: 'input', className: 'users__input', id: 'users-search-input', attributes: {type: 'search'}});
  const searchResult = createElement({tag: 'p', className: 'users__search-result', id: 'search-result'});
  usersHeader.append(searchInp, searchResult);
  const usersInfo = createElement({tag: 'div', className: 'users__info', id: 'users-info'});

  searchInp.addEventListener('search', function() {
    const searchStr = searchInp.value.trim().toLowerCase();
    if (!searchStr) return;

    const filteredUsers = getUsers().filter(user => user.login.toLowerCase().includes(searchStr));
    if (filteredUsers.length === 0) {
      searchResult.textContent = 'Nobody is found, try again';
    } else {
      searchResult.textContent = `Found ${filteredUsers.length} users`;

      const userListEl = document.querySelector<HTMLUListElement>('#user-list');
      if (!userListEl) {
        throw new Error('User list was not found');
      }
      userListEl.innerHTML = '';
      filteredUsers.forEach(u => {
        const userEl = user(u);
        userListEl.append(userEl);
      });
    }
  });

  const userListEl = await userList();
  usersInfo.append(userListEl);
  usersBlock.append(usersHeader, usersInfo);

  return usersBlock;
}