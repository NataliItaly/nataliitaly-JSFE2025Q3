export function displayErrorMessage(str: string, err?: unknown) {
  const errorMes = document.getElementById('error');
  if (errorMes) {
    errorMes.textContent = (err && err instanceof Error) ? `${str} ${err.message}` : str;
    errorMes.classList.add('error_visible');
    setTimeout(() => {
      errorMes.textContent = '';
      errorMes.classList.remove('error_visible');
    }, 5000);
  }
}