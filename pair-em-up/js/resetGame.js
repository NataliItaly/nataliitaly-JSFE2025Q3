import { GAME } from "./variables.js";

export default function resetGame() {
  GAME.isPlaying = false;
  GAME.mode = 'classic';
  GAME.stage = 1;
  GAME.digitsArr = [],
  GAME.step = {prev: {value: null, coords: [null, null]}, current: {value: null, num: null, coords: [null, null]}};
  GAME.score = 0;
  GAME.moves = 0;
  GAME.addNumbersCount = 0;
  GAME.eraserCount = 0;
  GAME.timerId = null;
}

