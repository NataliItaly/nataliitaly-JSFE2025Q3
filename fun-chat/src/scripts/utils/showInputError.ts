export function showInputError() {
  const nameInp = document.querySelector<HTMLInputElement>('#login-name');
  const passwordInp = document.querySelector<HTMLInputElement>('#login-password');

  if (!nameInp || !passwordInp) {
    throw new Error('Inputs info was not found');
  }
  if (nameInp.value.trim().length < 3) {
    const nameErrorMessage = document.querySelector<HTMLElement>('#name-error');
    if (!nameErrorMessage) {
      throw new Error('Error message element info was not found');
    }
    nameErrorMessage.textContent = 'Name must be at least 3 symbols';
  }
  if (passwordInp.value.trim().length < 8) {
    const passwordErrorMessage = document.querySelector<HTMLElement>('#password-error');
    if (!passwordErrorMessage) {
      throw new Error('Error message element info was not found');
    }
    passwordErrorMessage.textContent = 'Password must be at least 8 symbols';
  }
}