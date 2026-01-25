import './style.css';
import { header } from './script/components/header';
import { garage } from './script/components/garage';
import {winners} from './script/components/winners';

const app = document.querySelector<HTMLDivElement>('#app');
const headerEl = header();
app?.append(headerEl);
const garageEl = await garage();
if (garageEl) {
  app?.append(garageEl)
}
const winnersEl = winners();
if (winnersEl) {
  app?.append(winnersEl)
}


