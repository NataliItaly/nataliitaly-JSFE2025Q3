import createElement from "./createElement.js";
import resetGame from "./resetGame.js";
import setTimer from "./setTimer.js";
import setTimerString from "./setTimerString.js";
import { GAME, RULES } from "./variables.js";

export default function finishGame(e) {
  // popup with question to save game or not
  const popup = createElement('div', 'popup', '');
  const popupContent = createElement('div', 'popup__content', '');
  const popupText = createElement('div', 'popup__text', 'Would you like to save current game?');
  const popupClose = createElement('button', 'popup__close', 'x');
  const popupBtns = createElement('p', 'popup__btns', '');
  const popupBtnYes = createElement('button', 'button', 'Yes', [{id: 'yes-btn'}]);
  const popupBtnNo = createElement('button', 'button', 'No', [{id: 'no-btn'}]);
  popupBtns.append(popupBtnYes, popupBtnNo);
  popupContent.append(popupClose, popupText, popupBtns);
  popup.append(popupContent);
  document.body.append(popup);

  clearInterval(GAME.timerId);
  GAME.isPlaying = false;

  // 1- replay game after pause;
  popupClose.addEventListener('click', function(e) {
    e.target.closest('.popup').remove();
    GAME.timerId = setTimer();
    GAME.isPlaying = true;
    return;
  });

  // 2- no save game - finish the game and reset UI
  popupBtnNo.addEventListener('click', function(e) {
    e.target.closest('.popup').remove();

    resetGame();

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
    document.querySelector('.timer__span').textContent = setTimerString(GAME.currentTime);
    document.getElementById('game-btn').textContent = 'Start Game';
    document.getElementById('added-count').textContent = RULES.maxAddNumbers;
    document.getElementById('shuffle-count').textContent = RULES.maxShuffle;
    document.getElementById('erase-count').textContent = RULES.maxEraserCount;


  });

  // 3- save the game
  popupBtnYes.addEventListener('click', function(e) {
    const newGame = {game: GAME, id: new Date()};

    localStorage.setItem('SavedGAME', JSON.stringify(newGame));

    const continueBtn = createElement('button', 'continue-btn', 'Continue Game', [{id: 'continue-game'}]);
    document.querySelector('.toolbar').append(continueBtn);
    e.target.closest('.popup').remove();
  });
}