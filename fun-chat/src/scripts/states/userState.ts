export interface User {
  name: string;
  password: string;
  isAuth: boolean;
}

let user: User = {
  name:'',
  password: '',
  isAuth: false
};

export function getUser() {
  return user;
}

export function setUser(val: User) {
  user = val;
}