import './style.css';
import { garage } from './script/components/garage';


const garageEl = await garage();
if (garageEl) {
  document.querySelector<HTMLDivElement>('#app')?.append(garageEl)
}


