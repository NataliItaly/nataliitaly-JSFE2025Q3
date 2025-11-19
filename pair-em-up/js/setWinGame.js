import { GAME } from "./variables.js";
import createElement from "./createElement.js";
import setTimerString from "./setTimerString.js";
import playAudio from "./playAudio.js";
import resetGameVariable from "./resetGameVariable.js";
import resetElements from "./resetElements.js";

export default function setWinGame() {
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
  const popupStepsSpan = createElement('span', 'popup__steps-span', GAME.step);
  popupTime.append(popupStepsSpan);
  popupContent.append(popupTitle, popupText, popupTime, popupSteps);
  popup.append(popupContent);
  document.body.append(popup);

  playAudio('win');
  resetGameVariable();
  resetElements();

  setTimeout(function() {
    popup.remove();
  }, 10000)
}