let isAuthenticated = false;

export function setIsAuthenticated(val: boolean) {
  isAuthenticated = val;
}

export function getIsAuthenticated() {
  return isAuthenticated;
}