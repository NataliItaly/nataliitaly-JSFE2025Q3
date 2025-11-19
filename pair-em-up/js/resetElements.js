import { GAME, RULES } from "./variables.js";

export default function resetElements() {
  const cells = document.querySelectorAll('.grid__cell');
  cells.forEach(cell => cell.classList.add('grid__cell--disabled'));

  const toolsPanelBtns = document.getElementById('tools-panel').querySelectorAll('button');
  toolsPanelBtns.forEach(btn => btn.disabled = true);

  const modeBtns = document.querySelectorAll('.toolbar__mode-btn');
  modeBtns.forEach(btn => {
    btn.disabled = false;
    btn.title = "You cannot change mode after starting the game";
  });

  document.getElementById('score').textContent = GAME.score;
  document.querySelector('.timer__span').textContent = '00:00';
  document.getElementById('steps').textContent = GAME.moves;
  document.getElementById('game-btn').textContent = 'Start Game';
  document.getElementById('added-count').textContent = RULES.maxAddNumbers;
  document.getElementById('shuffle-count').textContent = RULES.maxShuffle;
  document.getElementById('erase-count').textContent = RULES.maxEraserCount;
}