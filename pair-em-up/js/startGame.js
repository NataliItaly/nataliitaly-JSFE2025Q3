import { GAME } from "./variables.js";

export default function startGame(e) {
  GAME.isPlaying = true;
  e.target.textContent = 'Stop Game';
  document.getElementById('add-numbers').disabled = false;
  document.querySelectorAll('.grid__cell').forEach(cell => cell.classList.remove('grid__cell--disabled'));
}