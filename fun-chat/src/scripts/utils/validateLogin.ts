export function validateLogin(login: string, password: string): string | null {
  if (login.length < 3) {
    return 'Login must be at least 3 characters';
  }

  if (login === password) {
    return 'Login and password must be different';
  }

  return null;
}

export function validatePassword(password: string): string | null {
  if (password.length < 8) {
    return 'Password must be at least 8 characters';
  }

  if (!/\d/.test(password)) {
    return 'Password must contain a number';
  }

  return null;
}
