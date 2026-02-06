import type {User} from "./userState";
import { mockUsers } from "./mockUsers";

let users: User[] = [...mockUsers];

export function setUsers (val: User[]) {
  users = val;
  localStorage.setItem('users', JSON.stringify(users));
}

export function getUsers (): User[] {
  return users;
}