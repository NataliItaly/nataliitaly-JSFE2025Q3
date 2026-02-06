import { createElement } from "../utils/createElements";

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  text: string;
  timestamp: number;
  isRead: boolean;
  isEdited?: boolean;
}

export function message(mes: Message, id: string): HTMLLIElement {
  const message = createElement({tag: 'li', className: 'message', id: `message-${mes.id}`, text: mes.text});
  if (mes.senderId === id) {
    message.classList.add('message_yours');
  }
  return message;
}