export interface RoundResultWords {
  round: number;
  words: string[];
}

export const gameResult: RoundResultWords[] = [];

export function setGameRound(round: number) {
  const newRound: RoundResultWords = {round: round, words: []};
  gameResult.push(newRound);
}

export function getGameRound() {
  const lastRound = gameResult[gameResult.length - 1]?.round;
  return lastRound || 0;
}