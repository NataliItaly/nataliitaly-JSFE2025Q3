import { authController } from "../auth/authController";
import { loginPage } from "../pages/loginPage";
import { mainPage } from "../pages/mainPage";
import { renderPage } from "../utils/renderPage";
import { setIsAuthenticated } from "./authState";

export interface User {
  login: string;
  isLogined: boolean;
  password: string;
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

export async function loadUserFromStorage(): Promise<User | null> {
  const saved = localStorage.getItem('currentUser');
  //console.log('storage', saved)
  if (!saved) {
    setUser(null);
    setIsAuthenticated(false);
    return null;
  }

  try {
    const savedUser: User = JSON.parse(saved);
    setUser(savedUser)
    setIsAuthenticated(savedUser.isLogined);

    if (savedUser.password) {
      await authController.login(savedUser.login, savedUser.password);
    } else {
      setIsAuthenticated(false);
    }
    return savedUser;
  } catch(err) {
    console.error('Failed to parse user from storage', err);
    localStorage.removeItem('currentUser');
    setUser(null);
    setIsAuthenticated(false);
    return null;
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