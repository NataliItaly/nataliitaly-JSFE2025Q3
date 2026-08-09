export function moveToAbout() {
    const aboutEl = document.getElementById('about');
    if (!aboutEl) return;
    aboutEl.classList.add('about_visible');
  }