export function applyWordsBackground(sentence: HTMLElement, bg?: string): void {
  const sentenceWidth: number = 800;
  const wordElements: HTMLElement[] = Array.from(
    sentence.querySelectorAll('.sentence__word'),
  );
  const wordWidth: number = sentenceWidth / wordElements.length;
  let offsetX = 0;

  wordElements.forEach((el, i) => {
    const elem = el;
    if (elem) {
      elem.dataset.count = String(i);
      elem.style.width = `${wordWidth}px`;

      if (bg) {
        elem.style.backgroundImage = `url(${bg})`;
        elem.style.backgroundSize = `${sentenceWidth}px`;
      }
    }

    // for ::after pseudoelement
    if (bg) {
      el.style.setProperty('--bg-image', `url(.${bg})`);
      el.style.setProperty('--bg-size', `${sentenceWidth}px`);
    }
  });

  requestAnimationFrame(() => {
    wordElements.forEach((el) => {
      const elem = el;
      if (elem) {
        elem.style.backgroundPosition = `-${offsetX}px center`;
        offsetX += wordWidth;
        elem.style.setProperty('--bg-position', `-${offsetX}px center`);
      }
    });
  });
}
