export interface RoundResultWords {
  round: number;
  words: string[];
}

export const gameResult: RoundResultWords[] = [];

export function setNewGameRound(round: number): void {
  const newRound: RoundResultWords = {round: round, words: []};
  gameResult.push(newRound);
}

export function getGameRoundCount(): number {
  const currentRound = gameResult[gameResult.length - 1]?.round;
  return currentRound || 1;
}

export function setGameWord(word: string): void {
  const current = getGameRoundCount();
  gameResult[current - 1]?.words.push(word);
}

export function getGameResult(): RoundResultWords[] {
  return gameResult;
}

export function getCurrentRoundWords() {
  const currentRound = getGameRoundCount();
  return getGameResult()[currentRound - 1] ? gameResult[currentRound] : [];
}