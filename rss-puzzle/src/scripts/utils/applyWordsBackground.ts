export function applyWordsBackground(sentence: HTMLElement, bg: string): void {
    const sentenceWidth: number = 800; //document.body.getBoundingClientRect().width - 60;
    console.log('sentence width', sentenceWidth)
    const wordElements: HTMLElement[] = Array.from(sentence.querySelectorAll('.sentence__word'));
    const wordWidth: number = sentenceWidth / wordElements.length;
    console.log('word width', wordWidth)
    let offsetX = 0;

    wordElements.forEach((el, i, arr) => {
      el.style.width = `${wordWidth}px`;
      el.style.zIndex = String(arr.length - 1 - i);
      el.style.backgroundImage = `url(${bg})`;
      el.style.backgroundSize = `${sentenceWidth}px`;

      // for ::after
      el.style.setProperty('--bg-image', `url(.${bg})`);
      el.style.setProperty('--bg-size', `${sentenceWidth}px`);
    });

    requestAnimationFrame(() => {
      wordElements.forEach(el => {
        el.style.backgroundPosition = `-${offsetX}px center`;
        offsetX += wordWidth;
        el.style.setProperty('--bg-position', `-${offsetX}px center`);
      });
    });
}

    // GET http://127.0.0.1:5500/nataliitaly-JSFE2025Q3/rss-puzzle/dist/css/assets/images/puzzle-images/1.jpg 404 (Not Found)

    /**
     * wordElements.forEach((el, i, arr) => {
  wordElements.forEach((el, i, arr) => {
  el.style.setProperty('--bg-image', `url(${bg})`);
  el.style.setProperty('--bg-size', `${sentenceWidth}px`);
});
ts
Copia codice
requestAnimationFrame(() => {
  wordElements.forEach(el => {
    el.style.setProperty('--bg-position', `-${offsetX}px 0`);
    offsetX += wordWidth;
  });
});
});
ts
Copia codice
requestAnimationFrame(() => {
  wordElements.forEach(el => {
    el.style.setProperty('--bg-position', `-${offsetX}px 0`);
    offsetX += wordWidth;
  });
});
     */
