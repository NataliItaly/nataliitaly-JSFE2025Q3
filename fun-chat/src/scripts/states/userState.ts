import { setIsAuthenticated } from "./authState";

export interface User {
  login: string;
  isLogined: boolean;
}

let user: User = {
  login:'',
  isLogined: false
};

export function getUser() {
  return user;
}

export function setUser(val: User) {
  user = val;
  localStorage.setItem('currentUser', JSON.stringify(user));
}

export function loadUserFromStorage() {
  const saved = localStorage.getItem('currentUser');
  console.log('storage', saved)
  if (!saved) {
    setIsAuthenticated(false);
    return;
  }
  try {
    const savedUser: User = JSON.parse(saved);
    setIsAuthenticated(savedUser.isLogined);
    console.log(savedUser)
    setUser(savedUser)
  } catch(err) {
    console.error('failed to parse user from storage');
    setIsAuthenticated(false);
  }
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