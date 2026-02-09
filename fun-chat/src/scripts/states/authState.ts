let isAuthenticated = Boolean(localStorage.getItem('isAuthenticated')) || false;

export function setIsAuthenticated(val: boolean) {
  localStorage.setItem('isAuthenticated', JSON.stringify(val));
  isAuthenticated = val;
}

export function getIsAuthenticated() {
  return JSON.parse(localStorage.getItem('isAuthenticated') ?? 'false');
}