export interface RoundResultWords {
  round: number;
  words: string[];
  isComplete: boolean;
  isWin: boolean;
}

export const gameResult: RoundResultWords[] = [];

// set new round
export function setNewGameRound(): void {
  const prevGameRoundCount = getGameRoundCount();
  const newRoundCount = prevGameRoundCount ? prevGameRoundCount + 1 : 1;
  const newRound: RoundResultWords = {round: newRoundCount, words: [], isComplete: false, isWin: false};
  gameResult.push(newRound);
}

// get number of current round
export function getGameRoundCount(): number {
  return gameResult.length;
}

export function getCurrentGameRound(): RoundResultWords {
  const currentRound = getGameRoundCount();
  const round = gameResult[currentRound - 1];

  if (!round) {
    throw new Error('Current round is not initialized');
  }

  return round;
}

// add new word to current game
export function setGameWord(word: string): void {
  const current = getGameRoundCount();
  gameResult[current - 1]?.words.push(word);
}

// delete word from current round words
export function deleteGameWord(word: string): void {
  const current = getGameRoundCount();
  const wordIndex: number | undefined = gameResult[current - 1]?.words.indexOf(word);
  if (wordIndex) {
    gameResult[current - 1]?.words.splice(wordIndex, 1)
  }
}

// get all game results
export function getGameResult(): RoundResultWords[] {
  return gameResult;
}

export function getRoundComplete(): boolean {
  const currentRound = getCurrentGameRound();
  return currentRound.isComplete;
}

export function setRoundComplete(): void {
  const currentRound = getCurrentGameRound();
  currentRound.isComplete = true;
}

export function setRoundWin(val: boolean): void {
  const currentRound = getCurrentGameRound();
  currentRound.isWin = val;
}

// get words from current game
export function getCurrentRoundWords(): string[] {
  const currentRound = getGameRoundCount();
  return gameResult[currentRound - 1]?.words ?? [];
}