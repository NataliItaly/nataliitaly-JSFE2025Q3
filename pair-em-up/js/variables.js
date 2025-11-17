export const GAME = {
  isPlaying: false,
  mode: 'classic',
  stage: 1,
  maxRowsNumber: 50,
  colsNumber: 9,
  digitsArr: [],
  step: {prev: {value: null, coords: [null, null]}, current: {value: null, num: null, coords: [null, null]}},
  score: 0,
  moves: 0,
  addNumbersCount: 0,
  eraserCount: 0,
  timerId: null
}

export const RULES = {
  identicalPair: 1,
  sumToTenPair: 2,
  doubleFivePair: 3,
  maxEraserCount: 5,
  maxAddNumbers: 10,
  maxDisplayAvailableNums: 5,
  maxShuffle: 5
}