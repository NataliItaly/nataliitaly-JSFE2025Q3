import { GAME } from "./variables.js";
import setTimer from "./setTimer.js";

export default function startGame(e) {
  GAME.isPlaying = true;
  GAME.timerId = setTimer();

  const modeBtns = document.querySelectorAll('.toolbar__mode-btn');
  modeBtns.forEach(btn => {
    btn.disabled = true;
    btn.title = "You cannot change mode after starting the game";
  });

  const toolsPanelBtns = document.querySelectorAll('.tools__btn');
  console.log(toolsPanelBtns)
  toolsPanelBtns.forEach(btn => btn.disabled = false);

  e.target.textContent = 'Stop Game';
  document.querySelectorAll('.grid__cell').forEach(cell => cell.classList.remove('grid__cell--disabled'));
}