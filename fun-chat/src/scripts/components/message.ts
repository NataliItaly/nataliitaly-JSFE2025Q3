import { createElement } from "../utils/createElements";
import { createTimeString } from "../utils/createTimeString";
import { getUser } from "../states/userState";

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  text: string;
  timestamp: Date;
  isRead: boolean;
  isEdited?: boolean;
}

export function message(mes: Message): HTMLLIElement {
  const message = createElement({tag: 'li', className: 'message', id: `message-${mes.id}`, text: mes.text});
  const messageTime = createElement({tag: 'span', className: 'message__time', id: `time-${mes.id}`, text: createTimeString(mes.timestamp)});

  message.append(messageTime);

  const currentUser = getUser();
  if (currentUser && mes.senderId === currentUser.id) {
    message.classList.add('message_yours');
  }
  return message;
}