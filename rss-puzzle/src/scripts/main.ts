async function loadComponent(id: string, path: string) {
  const el = document.getElementById(id);
  if (!el) return;

  const res = await fetch(path);
  el.innerHTML = await res.text();
}

loadComponent('header-placeholder', './components/header.html');
loadComponent('footer-placeholder', './components/footer.html');