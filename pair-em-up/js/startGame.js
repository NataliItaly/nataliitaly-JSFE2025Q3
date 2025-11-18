import { GAME } from "./variables.js";
import setTimer from "./setTimer.js";
import saveCurrentGame from "./saveCurrentGame.js";


export default function startGame(e) {
  GAME.isPlaying = true;
  GAME.timerId = setTimer();
  saveCurrentGame();

  const modeBtns = document.querySelectorAll('.toolbar__mode-btn');
  modeBtns.forEach(btn => {
    btn.disabled = true;
    btn.title = "You cannot change mode after starting the game";
  });

  const toolsPanelBtns = document.querySelectorAll('.tools__btn');
  toolsPanelBtns.forEach(btn => btn.disabled = false);

  e.target.textContent = 'Stop Game';
  document.querySelectorAll('.grid__cell').forEach(cell => cell.classList.remove('grid__cell--disabled'));
}