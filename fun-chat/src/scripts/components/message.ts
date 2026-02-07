import { createElement } from "../utils/createElements";
import { createTimeString } from "../utils/createTimeString";

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  text: string;
  timestamp: Date;
  isRead: boolean;
  isEdited?: boolean;
}

export function message(mes: Message, id: string): HTMLLIElement {
  const message = createElement({tag: 'li', className: 'message', id: `message-${mes.id}`, text: mes.text});
  const messageTime = createElement({tag: 'span', className: 'message__time', id: `time-${mes.id}`, text: createTimeString(mes.timestamp)});

  message.append(messageTime);
  if (mes.senderId === id) {
    message.classList.add('message_yours');
  }
  return message;
}