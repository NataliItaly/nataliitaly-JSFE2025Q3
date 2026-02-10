export function renderPage(page: HTMLElement) {
  const app = document.getElementById('app');
  if (!app) return;
  app.innerHTML = '';
  app.appendChild(page);
}