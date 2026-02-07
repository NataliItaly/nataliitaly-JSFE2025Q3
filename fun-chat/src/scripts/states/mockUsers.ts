import type { User } from "./userState";

/**
 * interface User {
   id: string;
   login: string;
   password: string;
   isLogined: boolean;
   messages: Message[];
 }

 interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  text: string;
  timestamp: number;
  isRead: boolean;
  isEdited?: boolean;
}
 */
const id1 = crypto.randomUUID();
const id2 = crypto.randomUUID();

export const  mockUsers: User[] = [
  { id: id1, login: 'Alice', password: 'qwerty123', isLogined: true, messages: [
    {
      id: crypto.randomUUID(),
      senderId: id2,
      receiverId: id1,
      text: 'Hello',
      timestamp: new Date().getMilliseconds(),
      isRead: false,
      isEdited: false,
    },
    {
      id: crypto.randomUUID(),
      senderId: id1,
      receiverId: id2,
      text: 'Hi, how are you?',
      timestamp: new Date().getMilliseconds(),
      isRead: false,
      isEdited: false,
    }
  ] },
  { id: id2, login: 'Bob', password: 'qwerty456', isLogined: false, messages: [
    {
      id: crypto.randomUUID(),
      senderId: id1,
      receiverId: id2,
      text: 'Hi, how are you?',
      timestamp: new Date().getMilliseconds(),
      isRead: false,
      isEdited: false,
    },
    {
      id: crypto.randomUUID(),
      senderId: id2,
      receiverId: id1,
      text: 'Hello',
      timestamp: new Date().getMilliseconds(),
      isRead: false,
      isEdited: false,
    }
  ]},
];