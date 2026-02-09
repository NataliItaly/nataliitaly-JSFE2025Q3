export function renderPage(page: HTMLElement) {
  const app = document.getElementById('app');
  if (!app) return;
  app.innerHTML = '';
  //console.log('page', page)
  app.appendChild(page);
}