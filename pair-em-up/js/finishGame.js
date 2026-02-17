import createElement from "./createElement.js";
import resetGameVariable from "./resetGameVariable.js";
import setTimer from "./setTimer.js";
import setTimerString from "./setTimerString.js";
import { GAME, RULES } from "./variables.js";
import resetElements from "./resetElements.js";
import saveCurrentGame from "./saveCurrentGame.js";
import startGame from "./startGame.js";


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
  saveCurrentGame();

  // 1- replay game after pause;
  popupClose.addEventListener('click', function(e) {
    e.target.closest('.popup').remove();
    GAME.timerId = setTimer();
    GAME.isPlaying = true;
    saveCurrentGame();
  });

  // 2- no save game - finish the game and reset UI
  popupBtnNo.addEventListener('click', function(e) {
    e.target.closest('.popup').remove();

    resetGameVariable();
    resetElements()
  });

  // 3- save the game
  popupBtnYes.addEventListener('click', function(e) {
    const savedGame = structuredClone(GAME);

    localStorage.setItem('SavedGAME', JSON.stringify(savedGame));

    const continueBtn = createElement('button', 'continue-btn', 'Continue Game', [{id: 'continue-game'}]);
    document.querySelector('.toolbar').append(continueBtn);
    continueBtn.addEventListener('click', function() {
      startGame(); // start with savedGame
    });
    e.target.closest('.popup').remove();
  });
}