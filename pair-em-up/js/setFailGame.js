import { GAME } from "./variables.js";
import createElement from "./createElement.js";
import setTimerString from "./setTimerString.js";
import playAudio from "./playAudio.js";
import resetGameVariable from "./resetGameVariable.js";
import resetElements from "./resetElements.js";
import saveCurrentGame from "./saveCurrentGame.js";
import renderAll from "./script.js";


export default function setFailGame() {
  const games = JSON.parse(localStorage.getItem('gameHistory')) || [];
  const currentGame = {time: GAME.currentTime, win: false};
  games.push(currentGame);
  localStorage.setItem('gameHistory', JSON.stringify(games));

  const popup = createElement('div', 'popup__fail', '');
  const popupContent = createElement('div', 'popup__fail-content', '');
  const popupTitle = createElement('h2', 'popup__win-title', 'Game Over!!!');
  const popupText = createElement('p', 'popup__win-text', `Score: `);
  const popupTextSpan = createElement('span', 'popup__win-span', `${GAME.score}`);
  popupText.append(popupTextSpan);
  const popupTime = createElement('p', 'popup__win-time', `Time: `);
  const popupTimeSpan = createElement('span', 'popup__win-span', setTimerString(GAME.currentTime));
  popupTime.append(popupTimeSpan);
  popupContent.append(popupTitle, popupText, popupTime);
  popup.append(popupContent);
  document.body.append(popup);

  playAudio('game-over');
  resetGameVariable();
  resetElements();
  saveCurrentGame();

  setTimeout(function() {
    popup.remove();
    renderAll()
  }, 10000)
}