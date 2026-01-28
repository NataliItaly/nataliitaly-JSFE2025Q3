import './style.css';
import { header } from './script/components/header';
import { garage } from './script/components/garage';
import {winnersPage} from './script/components/winnersPage';
import { setWinnersTableHandler } from './script/handlers/setWinnersTableHandler';

const app = document.querySelector<HTMLDivElement>('#app');
const headerEl = header();
app?.append(headerEl);
const garageEl = await garage();
if (garageEl) {
  app?.append(garageEl);
}
const winnersEl = winnersPage();
if (winnersEl) {
  app?.append(winnersEl);
  setWinnersTableHandler();
}


