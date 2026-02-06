import { createElement } from "../utils/createElements";
import type { ActiveUser } from "../states/activeUsersState";

export function user(actUser: ActiveUser) {
  const user = createElement({tag: 'li', className: 'user-item', id: 'user'});
  const avatar = createElement({tag: 'img', className: 'user-item__avatar', attributes: {src: '../../../public/avatar.svg', alt: `${actUser.login} avatar`}});
  const userName = createElement({tag: 'p', className: 'user-item__name', text: actUser.login});
  const userOnline = createElement({tag: 'p', className: 'user-item__online', text: actUser.isOnline ? 'Online' : 'Offline'});
  const userUnreadMes = createElement({tag: 'p', className: 'user-item_unread', text: String(actUser.unread) });

  user.append(avatar, userName, userOnline, userUnreadMes);
  return user;
}