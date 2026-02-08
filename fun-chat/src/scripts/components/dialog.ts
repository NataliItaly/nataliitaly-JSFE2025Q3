import { createElement } from "../utils/createElements";
import { type Message, message } from "./message";
import type { User } from "../states/userState";

export function dialog(user: User): HTMLElement {
  const dialog = createElement({tag: 'div', className: 'dialog', id: `dialog-${user.id}`});
  const dialogHeader = createElement({tag: 'div', className: 'dialog__header'});
  const avatar = createElement({tag: 'img', className: 'dialog__avatar', attributes: {src: '../../../public/avatar.svg', alt: `${user.login} avatar`}});
  const name = createElement({tag: 'div', className: 'dialog__name', id: 'dialog__name', text: user.login});
  const online = createElement({tag: 'div', className: 'dialog__online', text: `${user.isLogined ? 'online' : 'offline'}`});
  const backBtn = createElement({tag: 'button', className: 'dialog__back-btn', text: '\u2190'});

  dialogHeader.append(backBtn, online, name, avatar);

  const dialogMain = createElement({tag: 'div', className: 'dialog__main'});
  const messagesList = createElement({tag: 'ul', className: 'dialog__messages', id: 'dialog-messages'});
  dialogMain.append(messagesList);

  user.messages.forEach(mes => {
    console.log(mes)
    const mesEl = message(mes, user.id);
    messagesList.append(mesEl);
  });

  dialog.append(dialogHeader, dialogMain);

  backBtn.addEventListener('click', function(e: Event) {
    const el = e.target as HTMLElement;
    const currentDialog = el.closest('.dialog');
    if (!currentDialog) return;
    currentDialog.remove();
  });
  return dialog
}