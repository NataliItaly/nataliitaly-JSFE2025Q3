import { GAME } from "./variables.js";
import setTimerString from "./setTimerString.js";

export default function setTimer() {
  let count = GAME.currentTime;
  const timerSpan = document.querySelector('.timer__span');
  const intervalId = setInterval(function() {
    GAME.currentTime++;

    timerSpan.textContent = setTimerString(GAME.currentTime);
  }, 1000);
  return intervalId;
}