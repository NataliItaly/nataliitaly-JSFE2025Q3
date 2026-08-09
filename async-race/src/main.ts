import './style.css';
import { header } from './script/components/header';
import { garage } from './script/components/garage';
import {winnersPage} from './script/components/winnersPage';
import { setWinnersTableHandler } from './script/handlers/setWinnersTableHandler';
import { footer } from './script/components/footer';
import { changeCount, getCount, changeTimeCount, getTimeCount } from './script/constants/sortSettings';
import { getWinnersState } from './script/state/winnersState';
import { updateWinnersTableHandler } from './script/handlers/updateWinnersTableHandler';

const app = document.querySelector<HTMLDivElement>('#app');

const headerEl = header();
app?.append(headerEl);
const garageEl = await garage();
if (garageEl) {
  app?.append(garageEl);
}

const winnersEl = await winnersPage();
if (winnersEl) {
  app?.append(winnersEl);
  setWinnersTableHandler();
}

const footerEl = footer();
if (footerEl) {
  app?.append(footerEl);
}

const winsSorting = document.getElementById('Wins') as HTMLElement | null;
if (winsSorting) {
  winsSorting.addEventListener('click', function() {
    changeCount();
    const count = getCount();
    console.log(getCount())
    const sortedWinners = [...getWinnersState()].sort((a, b) => {
      if (count % 2 === 0) {
        return a.wins - b.wins;
      }
      else {
        return b.wins - a.wins;
      }
    });
    updateWinnersTableHandler(sortedWinners);
  });
}


const timeSorting = document.getElementById('Best-time') as HTMLElement | null;
if (timeSorting) {
  timeSorting.addEventListener('click', function() {
    changeTimeCount();
    const count = getTimeCount();
    const sortedWinners = [...getWinnersState()].sort((a, b) => {
      if (count % 2 === 0) {
        return a.time - b.time;
      }
      else {
        return b.time - a.time;
      }
    });
    updateWinnersTableHandler(sortedWinners);
  });
}

