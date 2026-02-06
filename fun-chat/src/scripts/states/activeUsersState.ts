export interface ActiveUser {
  login: string;
  isOnline: boolean;
  unread: number;
}

let activeUsers: ActiveUser[] = [];

export function getActiveUsers(): ActiveUser[] {
  return activeUsers;
}

export function setActiveUsers(users: ActiveUser[]): void {
  activeUsers = users;
}