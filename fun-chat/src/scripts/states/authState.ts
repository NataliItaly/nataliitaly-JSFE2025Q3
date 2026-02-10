let isAuthenticated: boolean =  JSON.parse(localStorage.getItem('isAuthenticated') ?? 'false');

export function setIsAuthenticated(val: boolean) {
  isAuthenticated = val;
  localStorage.setItem('isAuthenticated', JSON.stringify(val));
}

export function getIsAuthenticated() {
  return isAuthenticated;
}