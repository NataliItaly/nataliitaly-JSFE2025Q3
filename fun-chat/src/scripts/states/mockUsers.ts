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
  timestamp: Date;
  isRead: boolean;
  isEdited?: boolean;
}
 */
const id1 = crypto.randomUUID();
const id2 = crypto.randomUUID();
const id3 = crypto.randomUUID();
const id4 = crypto.randomUUID();
const id5 = crypto.randomUUID();


export const  mockUsers: User[] = [
  { id: id1, login: 'Alice', password: 'qwerty123', isLogined: true, messages: [
    {
      id: crypto.randomUUID(),
      senderId: id2,
      receiverId: id1,
      text: 'Hello',
      timestamp: new Date(2026, 1, 7, 19, 5),
      isRead: false,
      isEdited: false,
    },
    {
      id: crypto.randomUUID(),
      senderId: id1,
      receiverId: id2,
      text: 'Hi, how are you?',
      timestamp: new Date(2026, 1, 7, 19, 22),
      isRead: false,
      isEdited: false,
    },
    {
      id: crypto.randomUUID(),
      senderId: id2,
      receiverId: id1,
      text: 'I am fine. What are you doing?',
      timestamp: new Date(2026, 1, 7, 19, 27),
      isRead: false,
      isEdited: false,
    },
    {
      id: crypto.randomUUID(),
      senderId: id1,
      receiverId: id2,
      text: 'I am not fine. I am making Fun chat task.',
      timestamp: new Date(2026, 1, 7, 19, 32),
      isRead: false,
      isEdited: false,
    }
  ] },
  { id: id2, login: 'Bob', password: 'qwerty456', isLogined: false, messages: [
     {
      id: crypto.randomUUID(),
      senderId: id2,
      receiverId: id1,
      text: 'Hello',
      timestamp: new Date(2026, 1, 7, 19, 5),
      isRead: false,
      isEdited: false,
    },
    {
      id: crypto.randomUUID(),
      senderId: id1,
      receiverId: id2,
      text: 'Hi, how are you?',
      timestamp: new Date(2026, 1, 7, 19, 22),
      isRead: false,
      isEdited: false,
    },
    {
      id: crypto.randomUUID(),
      senderId: id2,
      receiverId: id1,
      text: 'I am fine. What are you doing?',
      timestamp: new Date(2026, 1, 7, 19, 27),
      isRead: false,
      isEdited: false,
    },
    {
      id: crypto.randomUUID(),
      senderId: id1,
      receiverId: id2,
      text: 'I am not fine. I am making Fun chat task.',
      timestamp: new Date(2026, 1, 7, 19, 32),
      isRead: false,
      isEdited: false,
    }
  ]},
  /* {
    id: id3, login: 'Alice', password: 'qwerty123', isLogined: true, messages: []
  }, {
    id: id4, login: 'Alice', password: 'qwerty123', isLogined: true, messages: []
  },
  {
    id: id5, login: 'Alice', password: 'qwerty123', isLogined: true, messages: []
  } */
];