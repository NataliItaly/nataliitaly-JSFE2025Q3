import { createElement } from "../utils/createElements";
import { type Message, message } from "./message";
import { getUser, type User } from "../states/userState";
import { getUsers, setUsers } from "../states/usersState";
import { getDialogState, setDialogState, getActiveDialog } from "../states/dialogState";
import avatarIcon from '../../assets/avatar.svg';


export function dialog(user: User): HTMLElement {
  //console.log('user from dialog', user)
  const dialogEl = createElement({tag: 'div', className: 'dialog__content', id: `dialog-${user.id}`});
  const currentActiveDialog = getActiveDialog();
  if (currentActiveDialog === dialogEl.id.slice(7)) dialogEl.classList.add('dialog__content_active');
  else dialogEl.classList.remove('dialog__content_active');

  const dialogHeader = createElement({tag: 'div', className: 'dialog__header'});
  const avatar = createElement({tag: 'img', className: 'dialog__avatar', attributes: {src: avatarIcon, alt: `${user.login} avatar`}});
  const name = createElement({tag: 'div', className: 'dialog__name', id: 'dialog__name', text: user.login});
  const online = createElement({tag: 'div', className: 'dialog__online', text: `${user.isLogined ? 'online' : 'offline'}`});
  const backBtn = createElement({tag: 'button', className: 'dialog__back-btn', text: '\u2190'});

  dialogHeader.append(backBtn, online, name, avatar);

  const dialogMain = createElement({tag: 'div', className: 'dialog__main'});
  const messagesList = createElement({tag: 'ul', className: 'dialog__messages', id: 'dialog-messages'});
  dialogMain.append(messagesList);

  const form = createElement({tag: 'form', className: 'dialog__form'});
  const input = createElement({tag: 'input', className: 'dialog__input', id: 'dialog-input'});
  const formBtn = createElement({tag: 'button', className: 'dialog__send-btn'});
  form.append(input, formBtn);
  input.focus();

  const raw = localStorage.getItem('currentUser');
  if (!raw) {
    throw new Error('Current user is not find');
  }
  const currentUser = JSON.parse(raw);
  const messagesWithCurrentUser = user.messages.filter(mes => (mes.receiverId === user.id && mes.senderId === currentUser.id) || (mes.senderId === user.id && mes.receiverId === currentUser.id))
  if (messagesWithCurrentUser.length > 0) {
    messagesWithCurrentUser.forEach(mes => {
      const mesEl = message(mes);
      messagesList.append(mesEl);
    });
  } else {
    const emptyMes = createElement({tag: 'p', className: 'message_empty', text: `This is beginning of your dialog with ${user.login}`});
    messagesList.append(emptyMes)
  }

  dialogEl.append(dialogHeader, dialogMain, form);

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
    console.log('current user from dialog submit', currentUser)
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
    console.log('current', currentUser)
    console.log('users', users)

    const sender = users.find(u => u.id === currentUser.id);
    const receiver = users.find(u => u.id === user.id);
    console.log('sender before', sender)
    console.log('receiver before', receiver)
    if (!sender || !receiver) return;
    sender.messages.push(newMessage);
    receiver.messages.push(newMessage);
    localStorage.setItem('users', JSON.stringify(users));
    setUsers(users);
    console.log('sender after', sender)
    console.log('receiver after', receiver)
    setDialogState({isDialog: true, currentUser: sender, opponentUser: receiver})

    form.querySelector('input')!.value = '';
  });

  requestAnimationFrame(() => input.focus());

  return dialogEl
}
