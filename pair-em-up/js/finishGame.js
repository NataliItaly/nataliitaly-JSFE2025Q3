import createElement from "./createElement.js";
import setTimer from "./setTimer.js";
import { GAME } from "./variables.js";

export default function finishGame(e) {
  GAME.isPlaying = false;

  clearInterval(GAME.timerId);

  e.target.textContent = 'Start Game';
  document.getElementById('add-numbers').disabled = true;
  document.querySelectorAll('.grid__cell').forEach(cell => cell.classList.add('grid__cell--disabled'));

  const popup = createElement('div', 'popup', '');
  const popupContent = createElement('div', 'popup__content', '');
  const popupText = createElement('div', 'popup__text', 'Would you like to save current game?');
  const popupBtns = createElement('p', 'popup__btns', '');
  const popupBtnYes = createElement('button', 'button', 'Yes', [{id: 'yes-btn'}]);
  const popupBtnNo = createElement('button', 'button', 'No', [{id: 'no-btn'}]);
  popupBtns.append(popupBtnYes, popupBtnNo);
  popupContent.append(popupText, popupBtns);
  popup.append(popupContent);
  document.body.append(popup);

  popupBtnNo.addEventListener('click', function(e) {
    e.target.closest('.popup').remove();
  });

  popupBtnYes.addEventListener('click', function(e) {
    const newGame = {game: GAME, id: new Date()};

    localStorage.setItem('SavedGAME', JSON.stringify(newGame));

    const continueBtn = createElement('button', 'continue-btn', 'Continue Game', [{id: 'continue-game'}]);
    document.querySelector('.toolbar').append(continueBtn);
    e.target.closest('.popup').remove();
  });
}