export default function setTimer() {
  let count = 0;
  const timerSpan = document.querySelector('.timer__span');
  const intervalId = setInterval(function() {
    count++;
    timerSpan.textContent = `${String(Math.floor(count / 60)).padStart(2, '0')}:${String(count % 60).padStart(2, '0')}`;
  }, 1000);
  return intervalId;
}