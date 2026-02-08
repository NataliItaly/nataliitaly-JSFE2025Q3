import { createElement } from "../utils/createElements";
import { type Message, message } from "./message";
import { getUser, type User } from "../states/userState";
import { getUsers, setUsers } from "../states/usersState";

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

  const form = createElement({tag: 'form', className: 'dialog__form'});
  const input = createElement({tag: 'input', className: 'dialog__input'});
  const formBtn = createElement({tag: 'button', className: 'dialog__send-btn'});
  form.append(input, formBtn);

  if (user.messages.length > 0) {
    const currentUser = getUser();
    if (!currentUser) {
      throw new Error('Current user is not find');
    }
    user.messages.forEach(mes => {
      if ( (mes.receiverId === user.id && mes.senderId === currentUser.id) || (mes.senderId === user.id && mes.receiverId === currentUser.id)) {
        console.log('mes', mes)
        const mesEl = message(mes);
        messagesList.append(mesEl);
      }
    });
  } else {
    const emptyMes = createElement({tag: 'p', className: 'message_empty', text: `This is beginning of your dialog with ${user.login}`});
    messagesList.append(emptyMes)
  }

  dialog.append(dialogHeader, dialogMain, form);

  backBtn.addEventListener('click', function(e: Event) {
    const el = e.target as HTMLElement;
    const currentDialog = el.closest('.dialog');
    if (!currentDialog) return;
    currentDialog.remove();
  });

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const messageText = form.querySelector('input')?.value.trim();
    if (!messageText) return;

    const currentUser = getUser();
    if (!currentUser) return;

    const newMessage: Message = {
      id: crypto.randomUUID(),
      senderId: currentUser.id,
      receiverId: user.id,
      text: messageText,
      timestamp: new Date(),
      isRead: false,
      isEdited: false,
    }

    const users = getUsers();
    const sender = users.find(u => u.id === currentUser.id);
    const receiver = users.find(u => u.id === user.id);
    if (!sender || !receiver) return;
    sender.messages.push(newMessage);
    receiver.messages.push(newMessage);
    setUsers(users);

    messagesList.innerHTML = '';
    user.messages.forEach(mes => {
      if ( (mes.receiverId === user.id && mes.senderId === currentUser.id) || (mes.senderId === user.id && mes.receiverId === currentUser.id)) {
        const mesEl = message(mes);
        messagesList.append(mesEl);
      }
    });

    form.querySelector('input')!.value = '';
  });

  return dialog
}