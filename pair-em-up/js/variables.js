export const GAME = {
  isPlaying: false,
  rowsNumber: 3,
  mode: 'classic',
  stage: 1,
  digitsArr: [],
  step: {prev: {value: null, coords: [null, null]}, current: {value: null, num: null, coords: [null, null]}},
  score: 0,
  moves: 0,
  timerId: null,
  currentTime: 0,
  wasShuffled: 0,
  addNumbersCount: 0,
  wasAdded: 0,
  eraserCount: 0,
  wasErased: 0,
  isErasing: false,
  isUndoing: false,
  wasHint: 0,
  state: {shuffled: null, added: null, deleted: null, erased: null},
  pointsList: []
}

export const RULES = {
  colsNumber: 9,
  identicalPair: 1,
  sumToTenPair: 2,
  doubleFivePair: 3,
  maxRowsNumber: 50,
  maxEraserCount: 5,
  maxAddNumbers: 10,
  maxDisplayAvailableNums: 5,
  maxShuffle: 5,
  maxScore: 100,
  maxHints: 5
}