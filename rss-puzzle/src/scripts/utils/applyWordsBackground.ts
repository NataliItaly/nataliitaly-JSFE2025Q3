export function applyWordsBackground(sentence: HTMLElement, bg?: string): void {
    const sentenceWidth: number = 800; //document.body.getBoundingClientRect().width - 60;
    console.log('sentence width', sentenceWidth)
    const wordElements: HTMLElement[] = Array.from(sentence.querySelectorAll('.sentence__word'));
    const wordWidth: number = sentenceWidth / wordElements.length;
    console.log('word width', wordWidth)
    let offsetX = 0;

    wordElements.forEach((el, i, arr) => {
      el.dataset.count = String(i);
      el.style.width = `${wordWidth}px`;

      if (bg) {
        el.style.backgroundImage = `url(${bg})`;
        el.style.backgroundSize = `${sentenceWidth}px`;
      }

      // for ::after
      if (bg) {
        el.style.setProperty('--bg-image', `url(.${bg})`);
        el.style.setProperty('--bg-size', `${sentenceWidth}px`);
      }
    });

    requestAnimationFrame(() => {
      wordElements.forEach(el => {
        el.style.backgroundPosition = `-${offsetX}px center`;
        offsetX += wordWidth;
        el.style.setProperty('--bg-position', `-${offsetX}px center`);
      });
    });
}
