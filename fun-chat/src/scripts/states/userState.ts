export interface User {
  name: string;
  password: string;
  isAuth: boolean;
}

/**
 * {id: '0cbfeb2b-78a7-4d8d-a577-a8b8d2e180db', type: 'USER_LOGIN', payload: {…}}
id: "0cbfeb2b-78a7-4d8d-a577-a8b8d2e180db"
payload: user:
{login: 'aa@lkl.com', isLogined: true}
[[Prototype]]
:
Object
type
:
"USER_LOGIN"
 */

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