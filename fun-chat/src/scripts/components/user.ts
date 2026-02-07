import { createElement } from "../utils/createElements";
import { dialog } from "./dialog";
import type { User } from "../states/userState";


export function user(user: User): HTMLLIElement {
  const userEl = createElement({tag: 'li', className: 'user-item', id: user.id});
  const avatar = createElement({tag: 'img', className: 'user-item__avatar', attributes: {src: '../../../public/avatar.svg', alt: `${user.login} avatar`}});
  const userName = createElement({tag: 'p', className: 'user-item__name', text: user.login});
  const userOnline = createElement({tag: 'p', className: 'user-item__online', text: user.isLogined ? 'Online' : 'Offline'});
  const userUnreadMes = createElement({tag: 'p', className: 'user-item_unread', text: String(0) });

  userEl.append(avatar, userName, userOnline, userUnreadMes);

  userEl.addEventListener('click', function() {
    const usersInfo = document.querySelector<HTMLElement>('#users-info');
    if (!usersInfo) {
      throw new Error('Usersinfo element was not found');
    }
    const prevDialog = usersInfo.querySelector<HTMLElement>('.dialog');
    if (prevDialog) {
      prevDialog.remove();
    }
    const dialogEl = dialog(user);
    usersInfo.append(dialogEl);
  });
  return userEl;
}