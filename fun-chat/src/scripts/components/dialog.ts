import { createElement } from "../utils/createElements";
import { type Message, message } from "./message";
import type { User } from "../states/userState";

export function dialog(user: User): HTMLElement {
  const dialog = createElement({tag: 'div', className: 'dialog', id: `dialog-${user.id}`});
  const dialogHeader = createElement({tag: 'div', className: 'dialog__header'});
  const avatar = createElement({tag: 'img', className: 'dialog__avatar', attributes: {src: '../../../public/avatar.svg', alt: `${user.login} avatar`}});
  const name = createElement({tag: 'div', className: 'dialog__name', id: 'dialog__name', text: user.login});
  const online = createElement({tag: 'div', className: 'dialog__online', text: `${user.isLogined ? 'online' : 'offline'}`});

  dialogHeader.append(avatar, name, online);

  const messagesList = createElement({tag: 'ul', className: 'dialog__messages', id: 'dialog-messages'});

  user.messages.forEach(mes => {
    console.log(mes)
    const mesEl = message(mes, user.id);
    messagesList.append(mesEl);
  });

  dialog.append(dialogHeader, messagesList);
  return dialog
}