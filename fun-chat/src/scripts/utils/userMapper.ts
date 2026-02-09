import type { AuthUser } from "../auth/wsTypes";
import type { User } from "../states/userState";
import { getUsers } from "../states/usersState";

export function authUserToUser(authUser: AuthUser): User {
  return {
    id: authUser.login,
    login: authUser.login,
    password: authUser.password,
    isLogined: authUser.isLogined,
    messages: [],
  };
}
