import { GAME } from "./variables.js";
import saveCurrentGame from "./saveCurrentGame.js";
import renderGame from "./renderGame.js";


export default function resetGameVariable() {
  clearInterval(GAME.timerId);

  GAME.isPlaying = false;
  GAME.mode = 'classic';
  GAME.stage = 1;
  GAME.digitsArr = [];
  GAME.step = {prev: {value: null, coords: [null, null]}, current: {value: null, num: null, coords: [null, null]}};
  GAME.score = 0;
  GAME.moves = 0;
  GAME.timerId = null;
  GAME.currentTime = 0;
  GAME.rowsNumber = 3;
  GAME.wasShuffled = 0;
  GAME.addNumbersCount = 0;
  GAME.wasAdded = 0;
  GAME.eraserCount = 0;
  GAME.wasErased = 0;
  GAME.wasHint = 0;
  GAME.isErasing = false;
  GAME.isUndoing = false;
  GAME.state = {shuffled: null, added: null, deleted: null, erased: null}

renderGame();

  saveCurrentGame();
}

