import { createElement } from "../utils/createElements";
import type { User } from "../states/userState";
import { getActiveDialog, setActiveDialog } from "../states/dialogState";
import { notify } from "../states/stateListeners";


export function user(user: User): HTMLLIElement {
  const userEl = createElement({tag: 'li', className: 'user-item', id: user.id});
  const currentActiveDialog = getActiveDialog();
  if (currentActiveDialog === user.id) {
    userEl.classList.add('user-item_chosen');
  }

  const avatar = createElement({tag: 'img', className: 'user-item__avatar', attributes: {src: '../../../public/avatar.svg', alt: `${user.login} avatar`}});
  const userName = createElement({tag: 'p', className: 'user-item__name', text: user.login});
  const userOnline = createElement({tag: 'p', className: 'user-item__online', text: user.isLogined ? 'Online' : 'Offline'});
  const userUnreadMes = createElement({tag: 'p', className: 'user-item_unread', text: String(0) });

  userEl.append(avatar, userName, userOnline, userUnreadMes);

  userEl.addEventListener('click', function() {
    setActiveDialog(userEl.id);
    /* const usersList = document.querySelectorAll<HTMLElement>('.user-item');
    usersList.forEach(u => u.classList.remove('user-item_chosen'));
    userEl.classList.add('user-item_chosen'); */
    const dialogList = document.querySelectorAll<HTMLElement>('.dialog__content');
    const usersList = document.querySelectorAll<HTMLElement>('.user-item');
    usersList.forEach(u => u.classList.remove('user-item_chosen'));
    userEl.classList.add('user-item_chosen')
    dialogList.forEach(dialogEl => {
      dialogEl.classList.remove('dialog__content_active');
      if (dialogEl.id === `dialog-${user.id}`) {
        dialogEl.classList.add('dialog__content_active');
      }
    })
   //notify()
  });
  return userEl;
}