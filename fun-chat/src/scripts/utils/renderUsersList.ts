import { getUsers } from "../states/usersState";
import {user} from "../components/user";
import { getActiveDialog } from "../states/dialogState";

export function renderUsersList() {
  const usersContainer = document.getElementById('users-list');
  if (!usersContainer) return;
  usersContainer.innerHTML = '';

  const users = getUsers();
  users.forEach(u => {
    const userEl = user(u);
    usersContainer.appendChild(userEl);
  });
}