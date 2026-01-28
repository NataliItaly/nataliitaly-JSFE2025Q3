import { getCarById } from "../state/carsState";

export function winnerPopupHandler(winner: {id: number, time: number}) {
  const winnerObj = getCarById(winner.id);
  console.log(winnerObj)
  if (!winnerObj) return;
  const winnerPopup = document.getElementById('winner-popup') as HTMLElement | null;
  if (winnerPopup) {
    winnerPopup.classList.add('winner_visible');
    const winnerName = winnerPopup.querySelector('.winner__name') as HTMLElement | null;
    if (winnerName) {
      winnerName.textContent = winnerObj.name;
    }
    const winnerId = winnerPopup.querySelector('.winner__id') as HTMLElement | null;
    if (winnerId) {
      winnerId.textContent = `ID: ${String(winner.id)}`;
    }
    const winnerTime = winnerPopup.querySelector('.winner__time') as HTMLElement | null;
    if (winnerTime && winner.time) {
      winnerTime.textContent = `Time: ${String(Math.round(winner.time) / 1000)}s`;
    }

    setTimeout(() => {
      winnerPopup?.classList.remove('winner_visible')
    }, 4000);
  }
}