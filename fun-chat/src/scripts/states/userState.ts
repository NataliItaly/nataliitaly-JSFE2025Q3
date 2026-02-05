import { loginPage } from "../pages/loginPage";
import { mainPage } from "../pages/mainPage";
import { renderPage } from "../utils/renderPage";
import { setIsAuthenticated } from "./authState";

export interface User {
  login: string;
  isLogined: boolean;
}

let user: User | null = null;

export function getUser() {
  return user;
}

export function setUser(val: User | null) {
  user = val;
  if (val) {
    localStorage.setItem('currentUser', JSON.stringify(val));
  } else {
    localStorage.removeItem('currentUser');
  }
}

export function loadUserFromStorage(): void {
  const saved = localStorage.getItem('currentUser');
  console.log('storage', saved)
  if (!saved) {
    setUser(null);
    setIsAuthenticated(false);
    return;
  }
  try {
    const savedUser: User = JSON.parse(saved);
    setUser(savedUser)
    setIsAuthenticated(savedUser.isLogined);
  } catch(err) {
    console.error('Failed to parse user from storage', err);
    localStorage.removeItem('currentUser');
    setUser(null);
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