export function syncResultWords() {
    resultWords.length = 0;
    Array.from(resultBlock.querySelectorAll('.sentence__word'))
      .forEach(word => {
        resultWords[currentRound]?.words.push(word.textContent || '');
    });
  }