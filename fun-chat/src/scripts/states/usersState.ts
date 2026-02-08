import type {User} from "./userState";
import { mockUsers } from "./mockUsers";
import { notify } from './stateListeners';

let users: User[] = [...mockUsers];

export function setUsers (val: User[]) {
  users = val;
  localStorage.setItem('users', JSON.stringify(users));
  console.log('users after setting', users)

  notify();
}

export function getUsers (): User[] {
  return users;
}