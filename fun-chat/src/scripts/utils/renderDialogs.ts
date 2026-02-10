import { getUsers } from "../states/usersState";
import { getActiveDialog } from "../states/dialogState";
import { dialog } from "../components/dialog";

export function renderDialogs() {
  const dialogsContainer = document.getElementById('dialogs');
  if (!dialogsContainer) return;
  dialogsContainer.innerHTML = '';

  const users = getUsers();
  const activeId = getActiveDialog();

  users.forEach(u => {
    const dialogEl = dialog(u);
    if (u.id === activeId) {
      dialogEl.classList.add('dialog__content_active');
    }
    dialogsContainer.appendChild(dialogEl);
  });
}