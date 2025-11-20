import { GAME } from "./variables.js";
import createElement from "./createElement.js";
import setTimerString from "./setTimerString.js";
import playAudio from "./playAudio.js";
import resetGameVariable from "./resetGameVariable.js";
import resetElements from "./resetElements.js";
import renderAll from "./script.js";

export default function setWinGame() {
  const games = JSON.parse(localStorage.getItem('gameHistory')) || [];
  const currentGame = {time: GAME.currentTime, win: true};
  games.push(currentGame);
  localStorage.setItem('gameHistory', JSON.stringify(games));

  const popup = createElement('div', 'popup__win', '');
  const popupContent = createElement('div', 'popup__win-content', '');
  const popupTitle = createElement('h2', 'popup__win-title', 'You are win!!!');
  const popupText = createElement('p', 'popup__win-text', `Score: `);
  const popupTextSpan = createElement('span', 'popup__win-span', `${GAME.score}`);
  popupText.append(popupTextSpan);
  const popupTime = createElement('p', 'popup__win-time', `Time: `);
  const popupTimeSpan = createElement('span', 'popup__win-span', setTimerString(GAME.currentTime));
  popupTime.append(popupTimeSpan);
  const popupSteps = createElement('p', 'popup__steps', `Steps: `);
  const popupStepsSpan = createElement('span', 'popup__win-span', GAME.moves);
  popupSteps.append(popupStepsSpan);
  popupContent.append(popupTitle, popupText, popupTime, popupSteps);
  popup.append(popupContent);
  document.body.append(popup);

  playAudio('win');
  resetGameVariable();
  resetElements();

  /* setTimeout(function() {
    popup.remove();
    renderAll()
  }, 10000) */
}