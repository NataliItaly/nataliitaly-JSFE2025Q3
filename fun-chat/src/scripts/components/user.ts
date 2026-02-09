import { createElement } from "../utils/createElements";
import type { User } from "../states/userState";
import { getActiveDialog, setActiveDialog } from "../states/dialogState";


export function user(user: User): HTMLLIElement {
  const userEl = createElement({tag: 'li', className: 'user-item', id: user.id});
  const currentActiveDialog = getActiveDialog();
  if (currentActiveDialog === user.id) {
    userEl.classList.add('user-item_choosen');
  } else {
    userEl.classList.remove('user-item_choosen');
  }
  const avatar = createElement({tag: 'img', className: 'user-item__avatar', attributes: {src: '../../../public/avatar.svg', alt: `${user.login} avatar`}});
  const userName = createElement({tag: 'p', className: 'user-item__name', text: user.login});
  const userOnline = createElement({tag: 'p', className: 'user-item__online', text: user.isLogined ? 'Online' : 'Offline'});
  const userUnreadMes = createElement({tag: 'p', className: 'user-item_unread', text: String(0) });

  userEl.append(avatar, userName, userOnline, userUnreadMes);

  userEl.addEventListener('click', function() {
    setActiveDialog(userEl.id);
    const dialogList = document.querySelectorAll<HTMLElement>('.dialog__content');
    const usersList = document.querySelectorAll<HTMLElement>('.user-item');
    usersList.forEach(u => u.classList.remove('user-item_choosen'));
    userEl.classList.add('user-item_choosen')
    dialogList.forEach(dialogEl => {
      dialogEl.style.zIndex = '0';
      if (dialogEl.id === `dialog-${user.id}`) {
        dialogEl.style.zIndex = '100';
      }
    })
  });
  return userEl;
}