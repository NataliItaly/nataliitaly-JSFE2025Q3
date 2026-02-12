interface GameState {
  level: number;
  round: number;
  sentences: {guess: boolean, sentence: string}[];
}

let currentLevel = 1;

export function setCurrentLevel(val: number): void {
  console.log('from state', val)

  currentLevel = val;
}

export function getCurrentLevel(): number {
  return currentLevel;
}

let currentRound = 1;

export function setCurrentRound(val: number): void {
  currentRound = val;
}

export function getCurrentRound(): number {
  return currentRound;
}

let currentSentence = 0;

export function setCurrentSentence(val: number): void {
  currentSentence = val;
}

export function getCurrentSentence(): number {
  return currentSentence;
}

let gameState: GameState = {level: getCurrentLevel(), round: getCurrentRound(), sentences: []};

export function addNewSentence(guess: boolean, str: string) {
  gameState.sentences.push({guess, sentence: str})
}

export function getGameState() {
  return gameState;
}