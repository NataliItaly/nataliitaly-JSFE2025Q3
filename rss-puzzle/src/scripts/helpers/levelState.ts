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