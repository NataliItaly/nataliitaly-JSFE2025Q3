import type {User} from "./userState";
import { mockUsers } from "./mockUsers";
import { notify } from './stateListeners';

const storedUsers = localStorage.getItem('users');
let users: User[] = storedUsers ? JSON.parse(storedUsers) : [...mockUsers];

export function setUsers (val: User[]) {
  users = val;
  localStorage.setItem('users', JSON.stringify(users));

  notify();
}

export function getUsers (): User[] {
  return users;
}