export function showInputError() {
  const nameInp = document.getElementById('login-name') as HTMLInputElement | null;
  const passwordInp = document.getElementById('login-password') as HTMLInputElement | null;

  if (nameInp && passwordInp) {
    if (nameInp.value.trim().length < 3) {
      const nameErrorMessage = document.getElementById('name-error') as HTMLElement | null;
      if (nameErrorMessage) {
        nameErrorMessage.textContent = 'Name must be at least 3 symbols';
      }
    }
    if (passwordInp.value.trim().length < 8) {
      const passwordErrorMessage = document.getElementById('password-error') as HTMLElement | null;
      if (passwordErrorMessage) {
        passwordErrorMessage.textContent = 'Password must be at least 8 symbols';
      }
    }
  }

}