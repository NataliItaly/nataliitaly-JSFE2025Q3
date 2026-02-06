import { createElement } from "../utils/createElements";
import { type Message, message } from "./message";
import type { User } from "../states/userState";

export function dialog(user: User): HTMLElement {
  const dialog = createElement({tag: 'div', className: 'dialog', id: `dialog-${user.id}`});
  const name = createElement({tag: 'div', className: 'dialog__name', id: 'dialog__name', text: user.login});
  const messagesList = createElement({tag: 'ul', className: 'dialog__messages', id: 'dialog-messages'});

  user.messages.forEach(mes => {
    const mesEl = message(mes, user.id);
    messagesList.append(mesEl);
  });

  dialog.append(name, messagesList);
  return dialog
}